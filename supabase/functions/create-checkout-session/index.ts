import { corsHeaders } from "@shared/cors.ts";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { userId, email, priceAmount, currency, subscriptionType } =
      await req.json();

    console.log("Creating PayPal checkout session for:", {
      userId,
      email,
      priceAmount,
    });

    // PayPal API configuration
    const PAYPAL_CLIENT_ID = Deno.env.get("PAYPAL_CLIENT_ID");
    const PAYPAL_CLIENT_SECRET = Deno.env.get("PAYPAL_CLIENT_SECRET");
    const PAYPAL_ENVIRONMENT = Deno.env.get("PAYPAL_ENVIRONMENT") || "sandbox";
    const PAYPAL_BASE_URL =
      PAYPAL_ENVIRONMENT === "production"
        ? "https://api-m.paypal.com"
        : "https://api-m.sandbox.paypal.com";

    console.log("PayPal configuration:", {
      environment: PAYPAL_ENVIRONMENT,
      baseUrl: PAYPAL_BASE_URL,
      hasClientId: !!PAYPAL_CLIENT_ID,
      hasClientSecret: !!PAYPAL_CLIENT_SECRET,
    });

    if (!PAYPAL_CLIENT_ID || !PAYPAL_CLIENT_SECRET) {
      console.error("Missing PayPal credentials");
      throw new Error(
        "PayPal payment system is not configured. Please contact support.",
      );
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
      console.error("PayPal authentication failed:", authData);
      throw new Error(
        `PayPal authentication failed: ${authData.error_description || "Invalid credentials"}`,
      );
    }

    console.log("PayPal authentication successful");

    const accessToken = authData.access_token;

    // Create PayPal order
    const orderData = {
      intent: "CAPTURE",
      purchase_units: [
        {
          reference_id: userId,
          amount: {
            currency_code: currency,
            value: priceAmount.toFixed(2),
          },
          description: "DATAWRLD LABS Premium Subscription",
          custom_id: `${userId}_${subscriptionType}`,
        },
      ],
      application_context: {
        return_url: `${req.headers.get("origin") || "https://ac547ef9-eb5b-463c-9c2f-361a7c3b48a8.tempo.build"}/pricing?success=true`,
        cancel_url: `${req.headers.get("origin") || "https://ac547ef9-eb5b-463c-9c2f-361a7c3b48a8.tempo.build"}/pricing?cancelled=true`,
        brand_name: "DATAWRLD LABS",
        user_action: "PAY_NOW",
      },
    };

    const orderResponse = await fetch(`${PAYPAL_BASE_URL}/v2/checkout/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(orderData),
    });

    const orderResult = await orderResponse.json();

    if (!orderResponse.ok) {
      console.error("PayPal order creation failed:", orderResult);
      throw new Error(
        `PayPal order creation failed: ${orderResult.message || orderResult.details?.[0]?.description || "Unknown error"}`,
      );
    }

    console.log("PayPal order created successfully:", {
      id: orderResult.id,
      status: orderResult.status,
      linksCount: orderResult.links?.length || 0,
    });

    // Find the approval URL
    const approvalUrl = orderResult.links?.find(
      (link: any) => link.rel === "approve",
    )?.href;

    if (!approvalUrl) {
      throw new Error("No approval URL found in PayPal response");
    }

    return new Response(
      JSON.stringify({
        success: true,
        orderId: orderResult.id,
        approvalUrl: approvalUrl,
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  } catch (error) {
    console.error("Error in PayPal checkout session:", error);
    return new Response(
      JSON.stringify({
        success: false,
        error: "Failed to create PayPal checkout session",
        details: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      },
    );
  }
});
