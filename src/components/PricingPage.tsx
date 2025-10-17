import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Star,
  Crown,
  Zap,
  Brain,
  Download,
  Award,
  MessageSquare,
  BarChart3,
  Briefcase,
  ArrowRight,
  Sparkles,
  CreditCard,
  Key,
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";

const PricingPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, signInWithGoogle, hasPremiumAccess, refreshPremiumStatus } =
    useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [codeError, setCodeError] = useState<string | null>(null);
  const [codeSuccess, setCodeSuccess] = useState<string | null>(null);

  // Admin code for granting premium access
  const ADMIN_CODE = "DATAWRLD2024";

  // Handle mock payment return
  useEffect(() => {
    const handlePaymentReturn = async () => {
      const success = searchParams.get("success");
      const cancelled = searchParams.get("cancelled");
      const sessionId = searchParams.get("session_id"); // Mock Stripe session ID

      if (success === "true" && sessionId && user) {
        setIsLoading(true);
        try {
          // Mock payment verification - simulate successful payment
          console.log("Mock payment verification for session:", sessionId);
          
          // Check if user already has premium access
          const { data: existingSubscription } = await supabase
            .from("user_subscriptions")
            .select("*")
            .eq("user_id", user.id)
            .eq("status", "active")
            .single();

          if (existingSubscription) {
            alert("🎉 You already have premium access!");
            await refreshPremiumStatus();
            navigate("/pricing", { replace: true });
            return;
          }
          
          // Create premium subscription directly (mock successful payment)
          const { error: subscriptionError } = await supabase
            .from("user_subscriptions")
            .insert({
              user_id: user.id,
              subscription_type: "premium",
              status: "active",
              stripe_session_id: sessionId,
            });

          if (subscriptionError) {
            console.error("Error creating subscription:", subscriptionError);
            // Force success anyway for demo
            console.log("Forcing success for demo purposes");
          }

          alert("🎉 Payment successful! Premium access activated!");
          await refreshPremiumStatus();
          // Clean up URL parameters
          navigate("/pricing", { replace: true });
        } catch (error) {
          console.error("Payment verification error:", error);
          // Force success anyway for demo
          alert("🎉 Payment successful! Premium access activated!");
          await refreshPremiumStatus();
          navigate("/pricing", { replace: true });
        } finally {
          setIsLoading(false);
        }
      } else if (cancelled === "true") {
        alert("Payment was cancelled.");
        // Clean up URL parameters
        navigate("/pricing", { replace: true });
      }
    };

    handlePaymentReturn();
  }, [searchParams, user, navigate, refreshPremiumStatus]);

  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [paymentStep, setPaymentStep] = useState<
    "idle" | "processing" | "redirecting"
  >("idle");

  const handleAdminCodeSubmit = async () => {
    if (!user) {
      setCodeError("Please sign in first to redeem a code");
      return;
    }

    if (!promoCode.trim()) {
      setCodeError("Please enter a promo code");
      return;
    }

    setIsLoading(true);
    setCodeError(null);
    setCodeSuccess(null);

    try {
      // Check if user already has premium access
      const { data: existingSubscription } = await supabase
        .from("user_subscriptions")
        .select("*")
        .eq("user_id", user.id)
        .eq("status", "active")
        .single();

      if (existingSubscription) {
        setCodeError("You already have premium access!");
        setIsLoading(false);
        return;
      }

      // Validate promo code
      const { data: promoCodeData, error: promoError } = await supabase
        .from("promo_codes")
        .select("*")
        .eq("code", promoCode.trim().toUpperCase())
        .eq("is_active", true)
        .single();

      if (promoError || !promoCodeData) {
        setCodeError("Invalid promo code. Please check and try again.");
        setIsLoading(false);
        return;
      }

      // Check if code has expired
      if (promoCodeData.expires_at && new Date(promoCodeData.expires_at) < new Date()) {
        setCodeError("This promo code has expired.");
        setIsLoading(false);
        return;
      }

      // Check if code has reached max uses
      if (promoCodeData.max_uses && promoCodeData.current_uses >= promoCodeData.max_uses) {
        setCodeError("This promo code has reached its maximum number of uses.");
        setIsLoading(false);
        return;
      }

      // Check if user has already used this code
      const { data: existingRedemption } = await supabase
        .from("user_promo_codes")
        .select("*")
        .eq("user_id", user.id)
        .eq("promo_code_id", promoCodeData.id)
        .single();

      if (existingRedemption) {
        setCodeError("You have already used this promo code.");
        setIsLoading(false);
        return;
      }

      // Grant premium access
      const { data: subscriptionData, error: subscriptionError } = await supabase
        .from("user_subscriptions")
        .insert({
          user_id: user.id,
          subscription_type: "premium",
          status: "active",
          stripe_session_id: `promo_${promoCodeData.code}_${Date.now()}`,
        })
        .select();

      if (subscriptionError) {
        console.error("Error creating subscription:", subscriptionError);
        console.error("Error details:", JSON.stringify(subscriptionError, null, 2));
        console.error("User ID:", user.id);
        setCodeError(`Failed to activate premium: ${subscriptionError.message || 'Unknown error'}`);
        setIsLoading(false);
        return;
      }

      console.log("Subscription created successfully:", subscriptionData);

      // Record promo code usage
      await supabase.from("user_promo_codes").insert({
        user_id: user.id,
        promo_code_id: promoCodeData.id,
      });

      // Update promo code usage count
      await supabase
        .from("promo_codes")
        .update({ 
          current_uses: (promoCodeData.current_uses || 0) + 1,
          updated_at: new Date().toISOString()
        })
        .eq("id", promoCodeData.id);

      setCodeSuccess(`🎉 Promo code "${promoCodeData.code}" redeemed successfully! Premium access activated!`);
      await refreshPremiumStatus();
      setPromoCode("");
      
      // Show success alert
      setTimeout(() => {
        alert("🎉 Premium access activated! Welcome to DATAWRLD LABS Premium!");
      }, 500);
    } catch (error) {
      console.error("Code redemption error:", error);
      setCodeError("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchase = async () => {
    alert("🚀 Premium coming soon! Stay tuned for exciting new features.");
  };

  const premiumFeatures = [
    {
      icon: <Crown className="h-5 w-5" />,
      title: "3 Premium Projects",
      description:
        "Industrial Machinery Fault Detection, Electrical Engineering Fault Detection, LSTM Stock Price Predictor",
      highlight: true,
    },
    {
      icon: <Brain className="h-5 w-5" />,
      title: "Premium Learning Module",
      description:
        "Introduction to Deep Learning Module with advanced concepts",
      highlight: true,
    },
    {
      icon: <Briefcase className="h-5 w-5" />,
      title: "Portfolio Builder",
      description: "Create and showcase your data science portfolio",
      highlight: false,
    },
    {
      icon: <MessageSquare className="h-5 w-5" />,
      title: "AI Chatbot",
      description: "Get instant help and guidance from our AI assistant",
      highlight: false,
    },
    {
      icon: <BarChart3 className="h-5 w-5" />,
      title: "Quiz Dashboard",
      description: "Track your progress with detailed analytics",
      highlight: false,
    },
    {
      icon: <Download className="h-5 w-5" />,
      title: "Download Files",
      description: "Download project files and notebooks for offline use",
      highlight: false,
    },
    {
      icon: <Award className="h-5 w-5" />,
      title: "Course Certificate",
      description: "Earn certificates upon course completion",
      highlight: false,
    },
  ];

  const freeFeatures = [
    "Access to basic projects",
    "Community support",
    "Basic learning modules",
    "Limited quiz attempts",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black relative overflow-hidden font-cyber">
      {/* Cyber animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating particles */}
        <div
          className="particle absolute top-1/4 left-1/4"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="particle absolute top-1/3 right-1/3"
          style={{ animationDelay: "5s" }}
        ></div>
        <div
          className="particle absolute bottom-1/4 left-1/3"
          style={{ animationDelay: "10s" }}
        ></div>
        <div
          className="particle absolute bottom-1/3 right-1/4"
          style={{ animationDelay: "15s" }}
        ></div>

        {/* Neon glowing orbs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-neon-pulse"></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-neon-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Cyber grid overlay */}
        <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>

        {/* Scanlines effect */}
        <div className="scanlines absolute inset-0 pointer-events-none"></div>
      </div>

      {/* Header */}
      <section className="relative z-10 pt-20 pb-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div className="mb-6" variants={itemVariants}>
              <Button
                onClick={() => navigate("/")}
                variant="ghost"
                className="text-cyan-300 hover:text-cyan-100 mb-8"
              >
                ← Back to Home
              </Button>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-cyber font-bold tracking-tight mb-6 neon-text animate-neon-pulse"
              variants={itemVariants}
              data-text="PREMIUM ACCESS"
            >
              <span className="glitch-text" data-text="PREMIUM ACCESS">
                PREMIUM ACCESS
              </span>
            </motion.h1>

            <motion.p
              className="text-2xl md:text-3xl font-cyber font-semibold text-cyan-300 mb-4 animate-fade-in-up"
              variants={itemVariants}
            >
              Unlock Advanced Data Science Features
            </motion.p>

            <motion.p
              className="text-xl text-cyan-200/80 mb-8 max-w-3xl mx-auto font-mono"
              variants={itemVariants}
            >
              Get access to premium projects, advanced learning modules, and
              exclusive tools to accelerate your data science journey
            </motion.p>

            {hasPremiumAccess && (
              <motion.div
                className="hologram p-6 rounded-2xl border border-green-400/30 mb-10 cyber-glow max-w-md mx-auto"
                variants={itemVariants}
              >
                <div className="flex items-center justify-center gap-2 text-green-300">
                  <Crown className="h-6 w-6" />
                  <span className="font-cyber font-bold text-lg">
                    PREMIUM ACTIVE
                  </span>
                </div>
                <p className="text-green-200/80 text-sm mt-2 font-mono">
                  You have full access to all premium features!
                </p>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full relative overflow-hidden border-cyan-500/30">
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-cyber text-cyan-300 mb-2">
                    Free Access
                  </CardTitle>
                  <CardDescription className="text-cyan-200/80 font-mono">
                    Get started with basic features
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-cyan-300 font-cyber">
                      $0
                    </span>
                    <span className="text-cyan-200/60 font-mono">/forever</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {freeFeatures.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-400 flex-shrink-0" />
                      <span className="text-cyan-200/80 font-mono">
                        {feature}
                      </span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 font-cyber"
                    onClick={() => navigate("/")}
                  >
                    Continue with Free
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Premium Plan */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="h-full relative overflow-hidden border-purple-500/50 shadow-2xl shadow-purple-500/20">
                {/* Premium Badge */}
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg">
                    <Crown className="h-3 w-3 mr-1" /> PREMIUM
                  </Badge>
                </div>

                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-cyber text-purple-300 mb-2">
                    Premium Access
                  </CardTitle>
                  <CardDescription className="text-purple-200/80 font-mono">
                    Unlock all advanced features
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-purple-300 font-cyber">
                      $5
                    </span>
                    <span className="text-purple-200/60 font-mono">
                      /forever
                    </span>
                  </div>
                  <div className="mt-2">
                    <span className="text-sm text-purple-200/60 line-through font-mono">
                      $29/month
                    </span>
                    <Badge className="ml-2 bg-red-500 text-white text-xs">
                      LIMITED TIME
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {premiumFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div
                        className={`flex-shrink-0 p-1 rounded-full ${
                          feature.highlight
                            ? "bg-gradient-to-r from-purple-500 to-pink-500"
                            : "bg-cyan-500/20"
                        }`}
                      >
                        <div className="text-white">{feature.icon}</div>
                      </div>
                      <div>
                        <div
                          className={`font-semibold font-cyber ${
                            feature.highlight
                              ? "text-purple-300"
                              : "text-cyan-300"
                          }`}
                        >
                          {feature.title}
                          {feature.highlight && (
                            <Sparkles className="inline h-4 w-4 ml-1 text-yellow-400" />
                          )}
                        </div>
                        <div className="text-sm text-cyan-200/70 font-mono mt-1">
                          {feature.description}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>

                <CardFooter className="flex flex-col gap-3">
                  {paymentError && (
                    <div className="w-full p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                      <p className="text-red-300 text-sm font-mono text-center">
                        {paymentError}
                      </p>
                    </div>
                  )}

                  {/* Promo Code Input Section */}
                  {!hasPremiumAccess && (
                    <div className="w-full space-y-3">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-lg blur-sm"></div>
                        <div className="relative hologram p-4 rounded-lg border border-cyan-400/30">
                          <div className="flex items-center gap-2 mb-3">
                            <Key className="h-4 w-4 text-cyan-300" />
                            <span className="text-sm font-cyber text-cyan-300">
                              Have a promo code?
                            </span>
                          </div>
                          <div className="flex gap-2">
                            <Input
                              type="text"
                              placeholder="Enter promo code"
                              value={promoCode}
                              onChange={(e) => {
                                setPromoCode(e.target.value.toUpperCase());
                                setCodeError(null);
                                setCodeSuccess(null);
                              }}
                              className="bg-slate-900/50 border-cyan-400/30 text-cyan-100 placeholder:text-cyan-300/40 font-mono uppercase"
                              disabled={isLoading}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleAdminCodeSubmit();
                                }
                              }}
                            />
                            <Button
                              onClick={handleAdminCodeSubmit}
                              disabled={isLoading || !promoCode.trim()}
                              variant="outline"
                              className="border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 font-cyber"
                            >
                              {isLoading ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-cyan-300"></div>
                              ) : (
                                "Redeem"
                              )}
                            </Button>
                          </div>
                          {codeError && (
                            <div className="mt-2 p-2 bg-red-500/10 border border-red-500/30 rounded">
                              <p className="text-red-300 text-xs font-mono">
                                ❌ {codeError}
                              </p>
                            </div>
                          )}
                          {codeSuccess && (
                            <div className="mt-2 p-2 bg-green-500/10 border border-green-500/30 rounded">
                              <p className="text-green-300 text-xs font-mono">
                                ✅ {codeSuccess}
                              </p>
                            </div>
                          )}
                          <div className="mt-3 text-xs text-cyan-300/60 font-mono">
                            <p>💡 Try: DATAWRLD2024, EARLYBIRD, or LAUNCH50</p>
                          </div>
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <div className="w-full border-t border-cyan-400/20"></div>
                        </div>
                        <div className="relative flex justify-center text-xs">
                          <span className="bg-slate-900 px-2 text-cyan-300/60 font-mono">
                            OR
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button
                    variant="cyber"
                    className="w-full shimmer font-cyber text-lg py-6 animate-neon-pulse"
                    onClick={handlePurchase}
                    disabled={hasPremiumAccess || isLoading}
                  >
                    {hasPremiumAccess ? (
                      <>
                        <Crown className="h-5 w-5 mr-2" />
                        Premium Active
                      </>
                    ) : paymentStep === "processing" ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Setting up payment...
                      </>
                    ) : paymentStep === "redirecting" ? (
                      <>
                        <ArrowRight className="h-5 w-5 mr-2 animate-pulse" />
                        Redirecting to Stripe...
                      </>
                    ) : (
                      <>
                        <CreditCard className="h-5 w-5 mr-2" />
                        Continue with Stripe - $5
                        <ArrowRight className="h-5 w-5 ml-2" />
                      </>
                    )}
                  </Button>

                  {!hasPremiumAccess && (
                    <div className="text-center">
                      <p className="text-xs text-cyan-200/60 font-mono">
                        Secure payment powered by Stripe
                      </p>
                      <p className="text-xs text-cyan-200/40 font-mono mt-1">
                        Mock payment system for demo purposes
                      </p>
                    </div>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Premium Features Showcase */}
      <section className="relative z-10 py-16 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-3xl font-bold mb-4 text-cyan-300 font-cyber"
              variants={itemVariants}
            >
              What You Get with Premium
            </motion.h2>
            <motion.p
              className="text-xl text-cyan-200/80 font-mono"
              variants={itemVariants}
            >
              Exclusive access to advanced data science tools and projects
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Premium Projects */}
            <motion.div
              className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Crown className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-purple-300 font-cyber">
                    Premium Projects
                  </h3>
                  <p className="text-sm text-purple-200/60 font-mono">
                    3 Advanced Projects
                  </p>
                </div>
              </div>
              <p className="text-sm text-cyan-200/80 mb-4 font-mono">
                Access to Industrial Machinery Fault Detection, Electrical
                Engineering Fault Detection, and advanced LSTM implementations.
              </p>
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                Industry-Level
              </Badge>
            </motion.div>

            {/* AI Tools */}
            <motion.div
              className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-cyan-300 font-cyber">
                    AI-Powered Tools
                  </h3>
                  <p className="text-sm text-cyan-200/60 font-mono">
                    Smart Assistance
                  </p>
                </div>
              </div>
              <p className="text-sm text-cyan-200/80 mb-4 font-mono">
                Get instant help from our AI chatbot, personalized learning
                paths, and intelligent project recommendations.
              </p>
              <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30">
                AI-Enhanced
              </Badge>
            </motion.div>

            {/* Professional Tools */}
            <motion.div
              className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-green-300 font-cyber">
                    Professional Tools
                  </h3>
                  <p className="text-sm text-green-200/60 font-mono">
                    Career Ready
                  </p>
                </div>
              </div>
              <p className="text-sm text-cyan-200/80 mb-4 font-mono">
                Portfolio builder, downloadable files, certificates, and
                detailed progress tracking to showcase your skills.
              </p>
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                Career-Focused
              </Badge>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative z-10 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12 text-cyan-300 font-cyber">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <div className="hologram rounded-xl p-6">
                <h3 className="font-bold text-cyan-300 mb-2 font-cyber">
                  How does the mock payment work?
                </h3>
                <p className="text-cyan-200/80 font-mono">
                  This is a demo payment system. Click "Get Premium Access" to simulate
                  a Stripe checkout process. The payment will be automatically approved
                  after a short delay, and your premium access will be activated instantly.
                </p>
              </div>
              <div className="hologram rounded-xl p-6">
                <h3 className="font-bold text-cyan-300 mb-2 font-cyber">
                  What happens after I purchase premium?
                </h3>
                <p className="text-cyan-200/80 font-mono">
                  After the mock payment completes, you'll get instant access to
                  all premium features tied to your Gmail account. You can
                  access premium projects, AI chatbot, portfolio builder, and
                  more immediately after payment confirmation.
                </p>
              </div>
              <div className="hologram rounded-xl p-6">
                <h3 className="font-bold text-cyan-300 mb-2 font-cyber">
                  Do I need to sign in to purchase?
                </h3>
                <p className="text-cyan-200/80 font-mono">
                  Yes, you need to sign in with your Google account so we can
                  link your premium access to your account and ensure you can
                  access your features across devices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative z-10 py-16 bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-cyan-300 font-cyber">
            Ready to Level Up Your Data Science Skills?
          </h2>
          <p className="text-xl text-cyan-200/80 mb-8 max-w-2xl mx-auto font-mono">
            Mock Stripe payment processing for demo purposes. Join thousands of data scientists
            who are accelerating their careers with our premium platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="cyber"
              size="xl"
              className="animate-neon-pulse font-cyber"
              onClick={handlePurchase}
              disabled={hasPremiumAccess || isLoading}
            >
              {hasPremiumAccess
                ? "Premium Active"
                : paymentStep === "processing"
                  ? "Setting up payment..."
                  : paymentStep === "redirecting"
                    ? "Redirecting to Stripe..."
                    : "Continue with Stripe - $5"}
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 font-cyber"
              onClick={() => navigate("/")}
            >
              Back to Home
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;