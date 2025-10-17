import React from "react";
import { motion } from "framer-motion";
import {
  Search,
  ChevronRight,
  ExternalLink,
  MessageSquare,
  Briefcase,
  Brain,
  BarChart3,
  Target,
  Database,
  User,
  Crown,
  CheckCircle,
  Lock,
  Download,
  Trophy,
  Bot,
  Award,
  Sparkles,
  ArrowRight,
  Cpu,
  Play,
  Clock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import ProjectGallery from "./ProjectGallery";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

const HomePage = () => {
  const navigate = useNavigate();
  const { user, signInWithGoogle, signOut, hasPremiumAccess } = useAuth();

  // Animation variants for staggered animations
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

  const handleStartTutorial = () => {
    navigate("/tutorial/lstm-stock-predictor");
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
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 z-10">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Beta Version Badge */}
            <motion.div
              className="mb-6 flex justify-center"
              variants={itemVariants}
            >
              <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-pulse border-2 border-orange-400">
                🚧 BETA VERSION - Under Active Development
              </div>
            </motion.div>

            {/* Sign In Button - Prominently displayed at the top */}
            <motion.div
              className="mb-8 flex justify-center"
              variants={itemVariants}
            >
              {!user ? (
                <Button
                  onClick={signInWithGoogle}
                  variant="cyber"
                  size="lg"
                  className="shimmer font-cyber text-lg px-8 py-4 animate-neon-pulse"
                >
                  🚀 Sign In with Google to Get Started
                </Button>
              ) : (
                <div className="flex items-center gap-4 hologram p-4 rounded-xl border border-cyan-400/30 cyber-glow">
                  <Avatar className="h-12 w-12 border-2 border-cyan-400">
                    <AvatarImage
                      src={user.user_metadata?.avatar_url}
                      alt={user.user_metadata?.full_name || "User"}
                    />
                    <AvatarFallback className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-bold">
                      {user.user_metadata?.full_name?.charAt(0) ||
                        user.email?.charAt(0) ||
                        "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p className="text-cyan-300 font-cyber font-bold">
                      Welcome back,{" "}
                      {user.user_metadata?.full_name || user.email}!
                    </p>
                    <p className="text-cyan-200/80 text-sm font-mono">
                      Ready to continue learning?
                    </p>
                  </div>
                  <Button
                    onClick={signOut}
                    variant="outline"
                    size="sm"
                    className="border-red-400 text-red-300 hover:bg-red-400/10 font-cyber ml-4"
                  >
                    Sign Out
                  </Button>
                </div>
              )}
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-cyber font-bold tracking-tight mb-6 neon-text animate-neon-pulse"
              variants={itemVariants}
              data-text="DATAWRLD LABS"
            >
              <span className="glitch-text" data-text="DATAWRLD LABS">
                DATAWRLD LABS
              </span>
            </motion.h1>
            <motion.p
              className="text-2xl md:text-3xl font-cyber font-semibold text-cyan-300 mb-4 animate-fade-in-up"
              variants={itemVariants}
            >
              Learn Data Science Through Interactive Projects
            </motion.p>
            <motion.p
              className="text-xl text-cyan-200/80 mb-8 max-w-2xl mx-auto font-mono"
              variants={itemVariants}
            >
              Explore hands-on tutorials with step-by-step guidance to build
              real-world data science projects
            </motion.p>
            <motion.div
              className="hologram p-6 rounded-2xl border border-cyan-400/30 mb-10 cyber-glow"
              variants={itemVariants}
            >
              <p className="text-center text-cyan-100 font-semibold text-lg font-mono">
                🚀 All content, toolkits, articles, projects, and features
                exclusively created and authored by{" "}
                <span className="text-cyan-300 font-bold neon-text">
                  Sripad Saraf
                </span>{" "}
                and{" "}
                <span className="text-purple-300 font-bold neon-text">
                  Akshith Aripirala
                </span>
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-matrix-200/30 to-cyber-200/30 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-tr from-cyber-200/30 to-electric-200/30 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-matrix-200/20 to-cyber-200/20 rounded-full blur-2xl animate-pulse-slow" />
      </section>

      {/* Featured Project Section */}
      <section className="py-12 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-cyan-300 font-cyber">
              Featured Project
            </h2>
            <Button variant="ghost" className="text-sm flex items-center gap-1">
              View all <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="hologram rounded-xl overflow-hidden border border-cyan-400/30 shadow-lg cyber-glow">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
                    Featured
                  </span>
                  <span className="bg-gradient-to-r from-red-400 to-orange-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-md">
                    Advanced
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-3 text-cyan-300 font-cyber">
                  LSTM Stock Price Predictor
                </h3>
                <p className="text-cyan-200/80 mb-4 font-mono">
                  Build a deep learning model to predict stock prices using Long
                  Short-Term Memory (LSTM) neural networks. Learn time series
                  forecasting, data preprocessing, and model evaluation.
                </p>
                <div className="bg-blue-50 p-3 rounded-lg mb-6">
                  <p className="text-xs text-blue-700 font-medium">
                    📚 Created and authored by Sripad Saraf & Akshith Aripirala
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-gradient-to-r from-matrix-500 to-matrix-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
                    Data Science
                  </span>
                  <span className="bg-gradient-to-r from-cyber-500 to-cyber-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
                    Python
                  </span>
                  <span className="bg-gradient-to-r from-electric-500 to-electric-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
                    Artificial Intelligence
                  </span>
                  <span className="bg-gradient-to-r from-neon-500 to-neon-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-sm">
                    Machine Learning
                  </span>
                </div>
                <motion.div
                  className="flex gap-3 flex-wrap justify-center"
                  variants={itemVariants}
                >
                  <Button
                    onClick={handleStartTutorial}
                    variant="cyber"
                    size="lg"
                    className="shimmer font-cyber"
                  >
                    Start Tutorial
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() =>
                      user
                        ? hasPremiumAccess
                          ? navigate("/quiz-dashboard")
                          : navigate("/pricing")
                        : signInWithGoogle()
                    }
                    className="font-cyber border-cyan-400 text-cyan-300 hover:bg-cyan-400/10"
                  >
                    📊{" "}
                    {user
                      ? hasPremiumAccess
                        ? "Quiz Dashboard"
                        : "Upgrade for Quiz"
                      : "Sign In for Quiz"}
                  </Button>
                  <Button
                    variant="gradient"
                    size="lg"
                    onClick={() => navigate("/pricing")}
                    className="font-cyber bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                  >
                    👑 Get Premium Access
                  </Button>
                </motion.div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80"
                  alt="Stock market chart visualization"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-sm">6 Steps</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Access Promotion */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Crown className="h-8 w-8 text-yellow-400" />
              <h2 className="text-4xl font-bold text-white font-cyber">
                UNLOCK PREMIUM ACCESS
              </h2>
              <Crown className="h-8 w-8 text-yellow-400" />
            </div>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto font-mono">
              Get exclusive access to advanced projects, AI tools, and
              professional features
            </p>
            {hasPremiumAccess && (
              <div className="mt-6 p-4 bg-green-500/20 border border-green-400/30 rounded-lg max-w-md mx-auto">
                <div className="flex items-center justify-center gap-2 text-green-300">
                  <CheckCircle className="h-5 w-5" />
                  <span className="font-bold">PREMIUM ACTIVE</span>
                </div>
                <p className="text-green-200 text-sm mt-1">
                  You have full access to all premium features!
                </p>
              </div>
            )}
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Premium Projects */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="h-full bg-gradient-to-br from-purple-800/50 to-pink-800/50 border-purple-500/30 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                      <Cpu className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-purple-200">
                        Premium Projects
                      </CardTitle>
                      <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 text-xs">
                        3 Advanced Projects
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-purple-200/80 mb-4 text-sm">
                    Industrial Machinery Fault Detection, Electrical Engineering
                    AI, and advanced LSTM implementations
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-purple-300">
                      <CheckCircle className="h-4 w-4" />
                      <span>Industry-level complexity</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-300">
                      <CheckCircle className="h-4 w-4" />
                      <span>Real-world applications</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-purple-300">
                      <CheckCircle className="h-4 w-4" />
                      <span>Advanced AI techniques</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* AI Tools */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full bg-gradient-to-br from-cyan-800/50 to-blue-800/50 border-cyan-500/30 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-cyan-200">
                        AI-Powered Tools
                      </CardTitle>
                      <Badge className="bg-cyan-500/20 text-cyan-300 border-cyan-500/30 text-xs">
                        Smart Assistance
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-cyan-200/80 mb-4 text-sm">
                    AI Chatbot, Portfolio Builder, and intelligent learning
                    recommendations
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-300">
                      <MessageSquare className="h-4 w-4" />
                      <span>24/7 AI Assistant</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-cyan-300">
                      <Briefcase className="h-4 w-4" />
                      <span>Portfolio Builder</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-cyan-300">
                      <Brain className="h-4 w-4" />
                      <span>Personalized Learning</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Professional Features */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Card className="h-full bg-gradient-to-br from-emerald-800/50 to-green-800/50 border-emerald-500/30 backdrop-blur-sm hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg flex items-center justify-center">
                      <Award className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-lg text-emerald-200">
                        Professional Tools
                      </CardTitle>
                      <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 text-xs">
                        Career Ready
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-emerald-200/80 mb-4 text-sm">
                    Download files, certificates, quiz dashboard, and detailed
                    progress tracking
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-emerald-300">
                      <Download className="h-4 w-4" />
                      <span>Download Projects</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-emerald-300">
                      <Trophy className="h-4 w-4" />
                      <span>Course Certificates</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-emerald-300">
                      <BarChart3 className="h-4 w-4" />
                      <span>Analytics Dashboard</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {!hasPremiumAccess ? (
              <>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-white font-cyber">
                    $5
                  </span>
                  <span className="text-purple-300 font-mono">/forever</span>
                  <span className="ml-4 text-sm text-purple-200/60 line-through font-mono">
                    $29/month
                  </span>
                  <Badge className="ml-2 bg-red-500 text-white text-xs">
                    LIMITED TIME
                  </Badge>
                </div>
                <Button
                  size="lg"
                  onClick={() => navigate("/pricing")}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-cyber text-lg px-8 py-4"
                >
                  <Crown className="mr-2 h-5 w-5" />
                  Upgrade to Premium
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
              </>
            ) : (
              <Button
                size="lg"
                onClick={() => navigate("/")}
                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-cyber text-lg px-8 py-4"
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                Explore Premium Features
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Learning Modules Section */}
      <section className="py-12 bg-gradient-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4 text-cyan-300 font-cyber">
              Structured Learning Modules
            </h2>
            <p className="text-xl text-cyan-200/80 font-mono">
              Follow our comprehensive curriculum from beginner to advanced data
              science
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <Database className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Data & Statistics Fundamentals</h3>
                  <p className="text-sm text-muted-foreground">2-3 hours</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Master data types, statistical measures, and analysis techniques
                that form the foundation of data science.
              </p>
              <div className="flex items-center justify-between">
                <Badge className="bg-green-500">Beginner</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/learning-modules")}
                >
                  Start Module
                </Button>
              </div>
            </div>

            <div className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Data Visualization</h3>
                  <p className="text-sm text-muted-foreground">3-4 hours</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Create compelling visualizations that tell stories with data
                using Python libraries and best practices.
              </p>
              <div className="flex items-center justify-between">
                <Badge className="bg-green-500">Beginner</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/learning-modules")}
                >
                  Start Module
                </Button>
              </div>
            </div>

            <div className="hologram rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cyber-glow">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Brain className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold">Machine Learning Basics</h3>
                  <p className="text-sm text-muted-foreground">4-5 hours</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Crown className="h-3 w-3 text-yellow-400" />
                    <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs">
                      Premium
                    </Badge>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Understand core ML concepts, algorithms, and when to apply
                different techniques for real-world problems.
              </p>
              <div className="flex items-center justify-between">
                <Badge className="bg-yellow-500">Intermediate</Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    hasPremiumAccess
                      ? navigate("/learning-modules")
                      : navigate("/pricing")
                  }
                >
                  {hasPremiumAccess ? "Start Module" : "Upgrade"}
                </Button>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              variant="cyber"
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 font-cyber"
              onClick={() => navigate("/learning-modules")}
            >
              View All Learning Modules
            </Button>
          </div>
        </div>
      </section>

      {/* Research Articles Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-6 text-cyan-300 font-cyber">
              Research-Based Articles
            </h2>
            <p className="text-xl text-cyan-200/80 font-mono max-w-3xl mx-auto leading-relaxed">
              Deep dive into data science concepts with our comprehensive
              research articles authored by industry experts
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="hologram rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow cyber-glow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-matrix-500 to-cyber-500 rounded-lg flex items-center justify-center">
                    <Brain className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cyan-300 font-cyber mb-2">
                      Understanding Neural Networks
                    </h3>
                    <p className="text-sm text-cyan-200/60 font-mono">
                      15 min read • Advanced
                    </p>
                  </div>
                </div>
                <p className="text-cyan-200/80 mb-6 font-mono leading-relaxed">
                  A comprehensive guide to neural network architectures, from
                  perceptrons to deep learning. Explore the mathematical
                  foundations, activation functions, and practical
                  implementations.
                </p>
                <div className="flex items-center justify-between">
                  <Badge className="bg-matrix-500/20 text-matrix-300 border-matrix-500/30 px-3 py-1">
                    Machine Learning
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/articles/neural-networks")}
                    className="text-cyan-300 hover:text-cyan-100 hover:bg-cyan-500/10 font-cyber"
                  >
                    Read Article →
                  </Button>
                </div>
              </div>

              <div className="hologram rounded-xl p-8 shadow-md hover:shadow-lg transition-shadow cyber-glow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-gradient-to-r from-electric-500 to-neon-500 rounded-lg flex items-center justify-center">
                    <Target className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-cyan-300 font-cyber mb-2">
                      Model Evaluation Metrics
                    </h3>
                    <p className="text-sm text-cyan-200/60 font-mono">
                      10 min read • Intermediate
                    </p>
                  </div>
                </div>
                <p className="text-cyan-200/80 mb-6 font-mono leading-relaxed">
                  Learn how to properly evaluate your machine learning models
                  with the right metrics. Understand precision, recall,
                  F1-score, and when to use each evaluation method.
                </p>
                <div className="flex items-center justify-between">
                  <Badge className="bg-electric-500/20 text-electric-300 border-electric-500/30 px-3 py-1">
                    Model Evaluation
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate("/articles/model-evaluation")}
                    className="text-cyan-300 hover:text-cyan-100 hover:bg-cyan-500/10 font-cyber"
                  >
                    Read Article →
                  </Button>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button
                variant="cyber"
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 font-cyber px-8 py-3"
                onClick={() => navigate("/articles")}
              >
                View All Articles
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery Section */}
      <section className="py-12 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-cyan-300 font-cyber">
              Explore Projects
            </h2>
          </div>

          <ProjectGallery />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900/80 via-slate-800/80 to-slate-900/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4 text-cyan-300 font-cyber">
            Ready to advance your data science skills?
          </h2>
          <p className="text-xl text-cyan-200/80 mb-8 max-w-2xl mx-auto font-mono">
            Get access to premium projects, personalized learning paths, and
            expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="cyber"
              size="xl"
              className="animate-neon-pulse font-cyber"
              onClick={() =>
                hasPremiumAccess
                  ? navigate("/portfolio-builder")
                  : navigate("/pricing")
              }
            >
              {hasPremiumAccess
                ? "Build Your Portfolio"
                : "Upgrade to Build Portfolio"}
            </Button>
            <Button
              variant="gradient"
              size="xl"
              className="border-2 font-cyber bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              onClick={() => navigate("/pricing")}
            >
              👑 Get Premium Access
            </Button>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2
              className="text-3xl font-bold mb-4"
              variants={itemVariants}
            >
              Meet Our Team
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground mb-8"
              variants={itemVariants}
            >
              The passionate developers behind this platform
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 glow-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="w-24 h-24 bg-gradient-to-r from-matrix-500 to-cyber-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold animate-float">
                AA
              </div>
              <h3 className="text-xl font-bold mb-2">Akshith Aripirala</h3>
              <p className="text-muted-foreground mb-4">
                Machine Learning Engineer & Data Scientist
              </p>
              <a
                href="mailto:akshitharipirala@gmail.com"
                className="text-matrix-600 hover:text-matrix-800 dark:text-matrix-400 dark:hover:text-matrix-300 transition-colors duration-300 hover:underline"
              >
                akshitharipirala@gmail.com
              </a>
            </motion.div>

            <motion.div
              className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 glow-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div
                className="w-24 h-24 bg-gradient-to-r from-cyber-500 to-electric-500 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold animate-float"
                style={{ animationDelay: "1s" }}
              >
                SS
              </div>
              <h3 className="text-xl font-bold mb-2">Sripad Saraf</h3>
              <p className="text-muted-foreground mb-4">
                Machine Learning Engineer & Data Scientist
              </p>
              <a
                href="mailto:ssaraf.edu@gmail.com"
                className="text-cyber-600 hover:text-cyber-800 dark:text-cyber-400 dark:hover:text-cyber-300 transition-colors duration-300 hover:underline"
              >
                ssaraf.edu@gmail.com
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research/Collaboration Request Section */}
      <section className="py-16 bg-gradient-to-r from-slate-900/50 to-slate-800/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 text-cyan-300 font-cyber">
                Collaborate With Us
              </h2>
              <p className="text-xl text-cyan-200/80 font-mono">
                Looking for data science expertise? Let's work together on your
                next project.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="hologram rounded-xl p-8 border border-cyan-400/30 shadow-md cyber-glow">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-cyan-300 font-cyber">
                  <MessageSquare className="h-5 w-5" /> Research Collaboration
                </h3>
                <p className="text-cyan-200/80 mb-6 font-mono">
                  Partner with us on research projects, academic papers, or
                  innovative data science solutions.
                </p>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name"
                      className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                    />
                    <Input
                      placeholder="Organization"
                      className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                    />
                  </div>
                  <Input
                    placeholder="Email Address"
                    type="email"
                    className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                  />
                  <Input
                    placeholder="Project Title"
                    className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                  />
                  <textarea
                    className="w-full p-3 bg-slate-900/50 border border-cyan-500/30 rounded-md resize-none h-24 text-cyan-100 placeholder:text-cyan-300/50 focus:border-cyan-400"
                    placeholder="Describe your research project or collaboration idea..."
                  ></textarea>
                  <Button className="w-full bg-gradient-to-r from-matrix-500 to-cyber-500 text-white font-cyber hover:from-matrix-600 hover:to-cyber-600">
                    Submit Research Proposal
                  </Button>
                </form>
              </div>

              <div className="hologram rounded-xl p-8 border border-cyan-400/30 shadow-md cyber-glow">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-cyan-300 font-cyber">
                  <Briefcase className="h-5 w-5" /> Freelance & Consulting
                </h3>
                <p className="text-cyan-200/80 mb-6 font-mono">
                  Need custom data science solutions, ML models, or technical
                  consulting for your business?
                </p>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Your Name"
                      className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                    />
                    <Input
                      placeholder="Company"
                      className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                    />
                  </div>
                  <Input
                    placeholder="Email Address"
                    type="email"
                    className="bg-slate-900/50 border-cyan-500/30 text-cyan-100 placeholder:text-cyan-300/50"
                  />
                  <select className="w-full p-3 bg-slate-900/50 border border-cyan-500/30 rounded-md text-cyan-100 focus:border-cyan-400">
                    <option className="bg-slate-800 text-cyan-100">
                      Project Type
                    </option>
                    <option className="bg-slate-800 text-cyan-100">
                      Machine Learning Model
                    </option>
                    <option className="bg-slate-800 text-cyan-100">
                      Data Analysis
                    </option>
                    <option className="bg-slate-800 text-cyan-100">
                      Technical Consulting
                    </option>
                    <option className="bg-slate-800 text-cyan-100">
                      Custom Solution
                    </option>
                  </select>
                  <textarea
                    className="w-full p-3 bg-slate-900/50 border border-cyan-500/30 rounded-md resize-none h-24 text-cyan-100 placeholder:text-cyan-300/50 focus:border-cyan-400"
                    placeholder="Tell us about your project requirements and timeline..."
                  ></textarea>
                  <Button className="w-full bg-gradient-to-r from-cyber-500 to-electric-500 text-white font-cyber hover:from-cyber-600 hover:to-electric-600">
                    Request Quote
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-gradient-to-r from-slate-900/30 via-slate-800/30 to-slate-900/30 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center text-cyan-200/80">
            <p className="mb-2 font-cyber">
              © 2024 DATAWRLD LABS. Built with ❤️ by Sripad Saraf & Akshith
              Aripirala.
            </p>
            <p className="text-xs text-cyan-300/60 font-mono">
              All content, toolkits, articles, projects, and features
              exclusively created and authored by Sripad Saraf and Akshith
              Aripirala
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;