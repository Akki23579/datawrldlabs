import { corsHeaders } from "@shared/cors.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders, status: 200 });
  }

  try {
    const { orderId, payerId, userId } = await req.json();

    console.log("Verifying PayPal payment:", { orderId, payerId, userId });

    // PayPal API configuration
    const PAYPAL_CLIENT_ID = Deno.env.get("PAYPAL_CLIENT_ID");
    const PAYPAL_CLIENT_SECRET = Deno.env.get("PAYPAL_CLIENT_SECRET");
    const PAYPAL_BASE_URL =
      Deno.env.get("PAYPAL_ENVIRONMENT") === "production"
        ? "https://api-m.paypal.com"
        : "https://api-m.sandbox.paypal.com";

    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
      throw new Error("PayPal credentials not configured");
    }

    // Get PayPal access token
    const authResponse = await fetch(`${PAYPAL_BASE_URL}/v1/oauth2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${btoa(`${PAYPAL_CLIENT_ID}:${PAYPAL_CLIENT_SECRET}`)}`,
      },
      body: "grant_type=client_credentials",
    });

    const authData = await authResponse.json();

    if (!authResponse.ok) {
      console.error(
        "PayPal authentication failed during verification:",
        authData,
      );
      throw new Error(
        `PayPal authentication failed: ${authData.error_description || "Invalid credentials"}`,
      );
    }

    console.log("PayPal authentication successful for verification");

    const accessToken = authData.access_token;

    // Capture the PayPal order
    const captureResponse = await fetch(
      `${PAYPAL_BASE_URL}/v2/checkout/orders/${orderId}/capture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    const captureResult = await captureResponse.json();

    if (!captureResponse.ok) {
      console.error("PayPal capture failed:", captureResult);
      throw new Error(
        `PayPal capture failed: ${captureResult.message || captureResult.details?.[0]?.description || "Payment capture failed"}`,
      );
    }

    console.log("PayPal payment captured successfully:", {
      id: captureResult.id,
      status: captureResult.status,
      amount:
        captureResult.purchase_units?.[0]?.payments?.captures?.[0]?.amount,
    });

    // Check if payment was successful
    const paymentStatus = captureResult.status;
    const captureDetails =
      captureResult.purchase_units?.[0]?.payments?.captures?.[0];

    if (paymentStatus !== "COMPLETED" || !captureDetails) {
      throw new Error(`Payment not completed. Status: ${paymentStatus}`);
    }

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Create or update user subscription
    const subscriptionData = {
      user_id: userId,
      subscription_type: "premium",
      status: "active",
      stripe_session_id: orderId, // Using orderId as session reference
      current_period_start: new Date().toISOString(),
      current_period_end: new Date(
        Date.now() + 365 * 24 * 60 * 60 * 1000,
      ).toISOString(), // 1 year from now
      price_id: "paypal_premium_5usd",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data: subscriptionResult, error: subscriptionError } =
      await supabase
        .from("user_subscriptions")
        .upsert(subscriptionData, { onConflict: "user_id" })
        .select();

    if (subscriptionError) {
      console.error("Error creating subscription:", subscriptionError);
      throw new Error(
        `Failed to create subscription: ${subscriptionError.message}`,
      );
    }

    console.log("Subscription created/updated:", subscriptionResult);

    return new Response(
      JSON.stringify({
        success: true,
        hasPremium: true,
        paymentId: captureDetails.id,
        orderId: orderId,
        message: "Payment verified and premium access granted!",
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error in PayPal payment verification:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Failed to verify PayPal payment",
        details: error.message,
        hasPremium: false,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
