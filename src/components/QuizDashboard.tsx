import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  Trophy,
  Target,
  Clock,
  CheckCircle,
  XCircle,
  BarChart3,
  TrendingUp,
  Award,
  Calendar,
  BookOpen,
  Brain,
  Zap,
  Database,
  RefreshCw,
  Star,
  Medal,
  LogIn,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

// Types for quiz progress tracking
interface QuizAttempt {
  moduleId: string;
  moduleName: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number; // in minutes
  completedAt: Date;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

interface QuizStats {
  totalQuizzesTaken: number;
  averageScore: number;
  bestScore: number;
  totalTimeSpent: number;
  streakDays: number;
  completedModules: string[];
  skillLevels: {
    [key: string]: number; // skill name -> proficiency level (0-100)
  };
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlockedAt?: Date;
  progress: number;
  maxProgress: number;
}

interface UserCertificate {
  id: string;
  projectId: string;
  projectTitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  completionPercentage: number;
  certificateData?: any;
  issuedAt: string;
  createdAt: string;
}

const QuizDashboard = () => {
  const navigate = useNavigate();
  const { user, loading: authLoading, getUserCertificates } = useAuth();
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [stats, setStats] = useState<QuizStats>({
    totalQuizzesTaken: 0,
    averageScore: 0,
    bestScore: 0,
    totalTimeSpent: 0,
    streakDays: 0,
    completedModules: [],
    skillLevels: {},
  });
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [certificates, setCertificates] = useState<UserCertificate[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState<
    "week" | "month" | "all"
  >("month");
  const [loading, setLoading] = useState(true);

  // Function to fetch user quiz data
  const fetchUserQuizData = async () => {
    if (!user) {
      console.log("No user found, skipping quiz data fetch");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log("Fetching quiz data for user:", user.id);

      // Initialize user quiz data if needed
      const { error: initError } = await supabase.rpc(
        "initialize_user_quiz_data",
        {
          user_uuid: user.id,
        },
      );

      if (initError) {
        console.error("Error initializing user quiz data:", initError);
      }

      // Fetch quiz attempts
      console.log("Fetching quiz attempts...");
      const { data: attempts, error: attemptsError } = await supabase
        .from("quiz_attempts")
        .select("*")
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false });

      if (attemptsError) {
        console.error("Error fetching quiz attempts:", attemptsError);
        throw attemptsError;
      }

      console.log("Quiz attempts fetched:", attempts);

      // Transform database data to component format
      const transformedAttempts: QuizAttempt[] = (attempts || []).map(
        (attempt) => ({
          moduleId: attempt.module_id,
          moduleName: attempt.module_name,
          score: attempt.score,
          totalQuestions: attempt.total_questions,
          correctAnswers: attempt.correct_answers,
          timeSpent: attempt.time_spent,
          completedAt: new Date(attempt.completed_at || attempt.created_at),
          difficulty: attempt.difficulty as
            | "Beginner"
            | "Intermediate"
            | "Advanced",
        }),
      );

      setQuizAttempts(transformedAttempts);
      console.log("Transformed quiz attempts:", transformedAttempts);

      // Fetch quiz stats
      console.log("Fetching quiz stats...");
      const { data: statsData, error: statsError } = await supabase
        .from("user_quiz_stats")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (statsError && statsError.code !== "PGRST116") {
        console.error("Error fetching quiz stats:", statsError);
      }

      console.log("Quiz stats fetched:", statsData);

      // Fetch skill levels
      console.log("Fetching skill levels...");
      const { data: skillsData, error: skillsError } = await supabase
        .from("user_skill_levels")
        .select("*")
        .eq("user_id", user.id);

      if (skillsError) {
        console.error("Error fetching skill levels:", skillsError);
      }

      console.log("Skill levels fetched:", skillsData);

      // Transform skills data
      const skillLevels: { [key: string]: number } = {};
      (skillsData || []).forEach((skill) => {
        skillLevels[skill.skill_name] = skill.proficiency_level || 0;
      });

      // Calculate completed modules
      const completedModules = [
        ...new Set(transformedAttempts.map((attempt) => attempt.moduleId)),
      ];

      const newStats = {
        totalQuizzesTaken: statsData?.total_quizzes_taken || 0,
        averageScore: statsData?.average_score || 0,
        bestScore: statsData?.best_score || 0,
        totalTimeSpent: statsData?.total_time_spent || 0,
        streakDays: statsData?.streak_days || 0,
        completedModules,
        skillLevels,
      };

      setStats(newStats);
      console.log("Stats set:", newStats);

      // Fetch achievements
      console.log("Fetching achievements...");
      const { data: achievementsData, error: achievementsError } =
        await supabase
          .from("user_achievements")
          .select("*")
          .eq("user_id", user.id);

      if (achievementsError) {
        console.error("Error fetching achievements:", achievementsError);
      }

      console.log("Achievements fetched:", achievementsData);

      // Transform achievements data
      const transformedAchievements: Achievement[] = (
        achievementsData || []
      ).map((achievement) => {
        let icon;
        switch (achievement.achievement_id) {
          case "first-quiz":
            icon = <Trophy className="h-6 w-6" />;
            break;
          case "perfect-score":
            icon = <Star className="h-6 w-6" />;
            break;
          case "quiz-streak":
            icon = <Zap className="h-6 w-6" />;
            break;
          case "module-master":
            icon = <Medal className="h-6 w-6" />;
            break;
          case "high-scorer":
            icon = <Award className="h-6 w-6" />;
            break;
          default:
            icon = <Trophy className="h-6 w-6" />;
        }

        return {
          id: achievement.achievement_id,
          title: achievement.title,
          description: achievement.description,
          icon,
          progress: achievement.progress || 0,
          maxProgress: achievement.max_progress,
          unlockedAt: achievement.unlocked_at
            ? new Date(achievement.unlocked_at)
            : undefined,
        };
      });

      setAchievements(transformedAchievements);
      console.log("Achievements set:", transformedAchievements);

      // Fetch user certificates
      console.log("Fetching user certificates...");
      try {
        const userCertificates = await getUserCertificates();
        setCertificates(userCertificates);
        console.log("Certificates fetched and set:", userCertificates);

        // Additional debug logging
        if (userCertificates.length === 0) {
          console.log(
            "No certificates found for user. Checking database directly...",
          );

          // Direct database query for debugging
          const { data: directCerts, error: directError } = await supabase
            .from("user_certificates")
            .select("*")
            .eq("user_id", user.id);

          console.log("Direct database query result:", {
            directCerts,
            directError,
          });
        }
      } catch (error) {
        console.error("Error fetching certificates:", error);
      }
    } catch (error) {
      console.error("Error fetching quiz data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user-specific quiz data from database
  useEffect(() => {
    if (!authLoading) {
      fetchUserQuizData();
    }
  }, [user, authLoading]);

  // Listen for certificate creation events to refresh data
  useEffect(() => {
    const handleCertificateCreated = (e: CustomEvent) => {
      if (user) {
        console.log("Certificate creation detected, refreshing dashboard data");
        fetchUserQuizData();
      }
    };

    window.addEventListener(
      "certificateCreated",
      handleCertificateCreated as EventListener,
    );

    return () => {
      window.removeEventListener(
        "certificateCreated",
        handleCertificateCreated as EventListener,
      );
    };
  }, [user]);

  // Listen for quiz completion events to refresh data
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "quiz_completed" && user) {
        console.log(
          "Quiz completion detected (cross-tab), refreshing dashboard data",
        );
        fetchUserQuizData();
        // Clear the storage item
        localStorage.removeItem("quiz_completed");
      }
    };

    const handleQuizCompleted = (e: CustomEvent) => {
      if (user) {
        console.log(
          "Quiz completion detected (same-tab), refreshing dashboard data",
        );
        fetchUserQuizData();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener(
      "quizCompleted",
      handleQuizCompleted as EventListener,
    );

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener(
        "quizCompleted",
        handleQuizCompleted as EventListener,
      );
    };
  }, [user]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500";
      case "Intermediate":
        return "bg-yellow-500";
      case "Advanced":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-400";
    if (score >= 80) return "text-yellow-400";
    if (score >= 70) return "text-orange-400";
    return "text-red-400";
  };

  const getRecentAttempts = () => {
    const now = new Date();
    const timeframes = {
      week: 7 * 24 * 60 * 60 * 1000,
      month: 30 * 24 * 60 * 60 * 1000,
      all: Infinity,
    };

    return quizAttempts
      .filter((attempt) => {
        const timeDiff = now.getTime() - attempt.completedAt.getTime();
        return timeDiff <= timeframes[selectedTimeframe];
      })
      .sort((a, b) => b.completedAt.getTime() - a.completedAt.getTime());
  };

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

  // Show loading state
  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-cyan-400" />
          <p className="text-cyan-200 font-mono">Loading quiz dashboard...</p>
        </div>
      </div>
    );
  }

  // Show demo version for non-authenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-neon-pulse"></div>
          <div
            className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-neon-pulse"
            style={{ animationDelay: "2s" }}
          ></div>
          <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>
          <div className="scanlines absolute inset-0 pointer-events-none"></div>
        </div>

        <div className="max-w-7xl mx-auto p-8 relative z-10">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
          </Button>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center mb-12">
              <h1 className="text-5xl font-cyber font-bold tracking-tight mb-6 neon-text animate-neon-pulse">
                <span className="glitch-text" data-text="QUIZ DASHBOARD">
                  QUIZ DASHBOARD
                </span>
              </h1>
              <p className="text-xl text-cyan-200/80 mb-4 max-w-3xl mx-auto font-mono">
                Track your learning progress and quiz performance across all
                modules
              </p>
              <div className="hologram p-4 rounded-xl border border-cyan-400/30 mb-8 cyber-glow inline-block">
                <p className="text-cyan-100 font-semibold font-mono">
                  📊 Demo Dashboard - Sign in to track your personal progress
                </p>
              </div>
            </motion.div>

            {/* Demo Stats Overview */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            >
              <Card className="cyber-glow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Total Quizzes
                  </CardTitle>
                  <BookOpen className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-cyan-300">--</div>
                  <p className="text-xs text-muted-foreground">
                    Sign in to track progress
                  </p>
                </CardContent>
              </Card>

              <Card className="cyber-glow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Average Score
                  </CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-cyan-300">--%</div>
                  <p className="text-xs text-muted-foreground">
                    Sign in to track progress
                  </p>
                </CardContent>
              </Card>

              <Card className="cyber-glow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Time Spent
                  </CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-300">
                    --h --m
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Sign in to track progress
                  </p>
                </CardContent>
              </Card>

              <Card className="cyber-glow">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">
                    Current Streak
                  </CardTitle>
                  <Zap className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-300">
                    -- days
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Sign in to track!
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Demo Content */}
            <motion.div variants={itemVariants} className="mb-8">
              <Card className="cyber-glow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Brain className="h-5 w-5" />
                    Skill Proficiency
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Brain className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Sign in to view your skill progress</p>
                    <p className="text-sm mt-2">
                      Track your proficiency across different topics!
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex gap-4 justify-center mt-8"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 font-cyber"
                onClick={() => navigate("/auth")}
              >
                <LogIn className="h-4 w-4 mr-2" />
                Sign In to Track Progress
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate("/learning-modules")}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Take Quizzes
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-neon-pulse"></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-neon-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>
        <div className="scanlines absolute inset-0 pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto p-8 relative z-10">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Button>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-12">
            <h1 className="text-5xl font-cyber font-bold tracking-tight mb-6 neon-text animate-neon-pulse">
              <span className="glitch-text" data-text="QUIZ DASHBOARD">
                QUIZ DASHBOARD
              </span>
            </h1>
            <p className="text-xl text-cyan-200/80 mb-4 max-w-3xl mx-auto font-mono">
              Track your learning progress and quiz performance across all
              modules
            </p>
            <div className="hologram p-4 rounded-xl border border-cyan-400/30 mb-8 cyber-glow inline-block">
              <p className="text-cyan-100 font-semibold font-mono">
                📊 Your personalized learning analytics dashboard
              </p>
            </div>
          </motion.div>

          {/* Stats Overview */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <Card className="cyber-glow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Quizzes
                </CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-cyan-300">
                  {stats.totalQuizzesTaken}
                </div>
                <p className="text-xs text-muted-foreground">
                  Across {stats.completedModules.length} modules
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-glow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Average Score
                </CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div
                  className={`text-2xl font-bold ${getScoreColor(stats.averageScore)}`}
                >
                  {stats.averageScore}%
                </div>
                <p className="text-xs text-muted-foreground">
                  Best: {stats.bestScore}%
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-glow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Time Spent
                </CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-300">
                  {Math.floor(stats.totalTimeSpent / 60)}h{" "}
                  {stats.totalTimeSpent % 60}m
                </div>
                <p className="text-xs text-muted-foreground">
                  Learning time invested
                </p>
              </CardContent>
            </Card>

            <Card className="cyber-glow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Current Streak
                </CardTitle>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-300">
                  {stats.streakDays} days
                </div>
                <p className="text-xs text-muted-foreground">Keep it up! 🔥</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Skill Levels */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="cyber-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Skill Proficiency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(stats.skillLevels).map(([skill, level]) => (
                    <div key={skill} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{skill}</span>
                        <span
                          className={`text-sm font-bold ${getScoreColor(level)}`}
                        >
                          {level}%
                        </span>
                      </div>
                      <Progress value={level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Certificates */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="cyber-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Earned Certificates ({certificates.length})
                </CardTitle>
              </CardHeader>
              <CardContent>
                {certificates.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {certificates.map((certificate) => (
                      <div
                        key={certificate.id}
                        className="p-4 rounded-lg border bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-500/50 shadow-lg transition-all duration-300 hover:shadow-xl"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                            <Award className="h-6 w-6" />
                          </div>
                          <div>
                            <h4 className="font-semibold">
                              {certificate.projectTitle}
                            </h4>
                            <p className="text-xs text-blue-400">
                              Issued{" "}
                              {new Date(
                                certificate.issuedAt,
                              ).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <Badge
                            className={getDifficultyColor(
                              certificate.difficulty,
                            )}
                          >
                            {certificate.difficulty}
                          </Badge>
                          <span className="text-sm font-bold text-green-400">
                            {certificate.completionPercentage}% Complete
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Certificate of completion for{" "}
                          {certificate.projectTitle}
                        </p>
                        {certificate.certificateData?.technologies && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {certificate.certificateData.technologies
                              .slice(0, 3)
                              .map((tech: string, index: number) => (
                                <Badge
                                  key={index}
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {tech}
                                </Badge>
                              ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Award className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No certificates earned yet</p>
                    <p className="text-sm mt-2">
                      Complete projects to earn certificates!
                    </p>
                    <Button className="mt-4" onClick={() => navigate("/")}>
                      Browse Projects
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants} className="mb-8">
            <Card className="cyber-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className={`p-4 rounded-lg border transition-all duration-300 ${
                        achievement.unlockedAt
                          ? "bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-500/50 shadow-lg"
                          : "bg-muted/20 border-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div
                          className={`p-2 rounded-lg ${
                            achievement.unlockedAt
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-muted/30 text-muted-foreground"
                          }`}
                        >
                          {achievement.icon}
                        </div>
                        <div>
                          <h4 className="font-semibold">{achievement.title}</h4>
                          {achievement.unlockedAt && (
                            <p className="text-xs text-yellow-400">
                              Unlocked{" "}
                              {achievement.unlockedAt.toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {achievement.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={
                            (achievement.progress / achievement.maxProgress) *
                            100
                          }
                          className="flex-1 h-2"
                        />
                        <span className="text-xs text-muted-foreground">
                          {achievement.progress}/{achievement.maxProgress}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Quiz Attempts */}
          <motion.div variants={itemVariants}>
            <Card className="cyber-glow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <BarChart3 className="h-5 w-5" />
                    Recent Quiz Attempts
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button
                      variant={
                        selectedTimeframe === "week" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedTimeframe("week")}
                    >
                      Week
                    </Button>
                    <Button
                      variant={
                        selectedTimeframe === "month" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedTimeframe("month")}
                    >
                      Month
                    </Button>
                    <Button
                      variant={
                        selectedTimeframe === "all" ? "default" : "outline"
                      }
                      size="sm"
                      onClick={() => setSelectedTimeframe("all")}
                    >
                      All
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {getRecentAttempts().map((attempt, index) => (
                    <div
                      key={`${attempt.moduleId}-${attempt.completedAt.getTime()}`}
                      className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${getDifficultyColor(attempt.difficulty)}`}
                          ></div>
                          <Badge
                            className={getDifficultyColor(attempt.difficulty)}
                          >
                            {attempt.difficulty}
                          </Badge>
                        </div>
                        <div>
                          <h4 className="font-semibold">
                            {attempt.moduleName}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {attempt.completedAt.toLocaleDateString()} •{" "}
                            {attempt.timeSpent} min
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div
                            className={`text-lg font-bold ${getScoreColor(attempt.score)}`}
                          >
                            {attempt.score}%
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {attempt.correctAnswers}/{attempt.totalQuestions}{" "}
                            correct
                          </p>
                        </div>
                        {attempt.score >= 90 ? (
                          <CheckCircle className="h-5 w-5 text-green-400" />
                        ) : attempt.score >= 70 ? (
                          <CheckCircle className="h-5 w-5 text-yellow-400" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                {getRecentAttempts().length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>No quiz attempts in the selected timeframe</p>
                    <Button
                      className="mt-4"
                      onClick={() => navigate("/learning-modules")}
                    >
                      Take a Quiz
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex gap-4 justify-center mt-8"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 font-cyber"
              onClick={() => navigate("/learning-modules")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Take More Quizzes
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={async () => {
                setLoading(true);
                try {
                  // Force refresh data
                  if (user) {
                    console.log("Manual refresh triggered for user:", user.id);

                    // Re-fetch all data
                    const { data: attempts, error: attemptsError } =
                      await supabase
                        .from("quiz_attempts")
                        .select("*")
                        .eq("user_id", user.id)
                        .order("completed_at", { ascending: false });

                    console.log("Refreshed attempts:", attempts, attemptsError);

                    const { data: statsData, error: statsError } =
                      await supabase
                        .from("user_quiz_stats")
                        .select("*")
                        .eq("user_id", user.id)
                        .single();

                    console.log("Refreshed stats:", statsData, statsError);

                    const { data: skillsData, error: skillsError } =
                      await supabase
                        .from("user_skill_levels")
                        .select("*")
                        .eq("user_id", user.id);

                    console.log("Refreshed skills:", skillsData, skillsError);
                  }
                } catch (error) {
                  console.error("Error during manual refresh:", error);
                }
                window.location.reload();
              }}
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh Data
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/learning-modules")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Take More Quizzes
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuizDashboard;
