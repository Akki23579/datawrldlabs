import React, { createContext, useContext, useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signUp: (
    email: string,
    password: string,
    userData?: { full_name?: string },
  ) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  submitQuizAttempt: (attempt: QuizAttemptData) => Promise<void>;
  createCertificate: (certificate: CertificateData) => Promise<void>;
  getUserCertificates: () => Promise<UserCertificate[]>;
  hasPremiumAccess: boolean;
  refreshPremiumStatus: () => Promise<void>;
  clearError: () => void;
}

interface QuizAttemptData {
  moduleId: string;
  moduleName: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

interface CertificateData {
  projectId: string;
  projectTitle: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  completionPercentage: number;
  certificateData?: {
    userName: string;
    completedAt: string;
    technologies?: string[];
    [key: string]: any;
  };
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

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasPremiumAccess, setHasPremiumAccess] = useState(false);

  // Check premium access from database
  const checkPremiumAccess = async (forceRefresh = false) => {
    if (!user) {
      setHasPremiumAccess(false);
      return;
    }

    // Check for specific test emails first
    if (
      user.email === "ssaraf.research@gmail.com" ||
      user.email === "sharat.kondapally@gmail.com"
    ) {
      setHasPremiumAccess(true);
      return;
    }

    try {
      console.log("Checking premium access for user:", user.id);

      // Check for active subscription (including promo code subscriptions)
      const { data, error } = await supabase
        .from("user_subscriptions")
        .select("subscription_type, status, stripe_session_id, created_at")
        .eq("user_id", user.id)
        .eq("status", "active")
        .single();

      if (error && error.code !== "PGRST116") {
        // PGRST116 is "not found" error
        console.error("Error checking premium access:", error);
        setHasPremiumAccess(false);
        return;
      }

      const hasPremium = data?.subscription_type === "premium";
      console.log("Premium access check result:", { hasPremium, data });
      setHasPremiumAccess(hasPremium);
    } catch (error) {
      console.error("Error checking premium access:", error);
      setHasPremiumAccess(false);
    }
  };

  useEffect(() => {
    checkPremiumAccess();
  }, [user]);

  // Expose checkPremiumAccess for manual refresh
  useEffect(() => {
    window.refreshPremiumStatus = () => checkPremiumAccess(true);
    return () => {
      delete window.refreshPremiumStatus;
    };
  }, [user]);

  useEffect(() => {
    // Get initial session
    const initializeAuth = async () => {
      try {
        console.log("Initializing authentication...");
        const {
          data: { session },
          error,
        } = await supabase.auth.getSession();

        if (error) {
          console.error("Error getting initial session:", error);
          setError(`Authentication initialization failed: ${error.message}`);
        } else {
          console.log("Initial session:", session);
          setSession(session);
          setUser(session?.user ?? null);
        }
      } catch (error: any) {
        console.error("Auth initialization error:", error);
        setError(
          "Failed to initialize authentication. Please refresh the page.",
        );
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Clear error parameters from URL on load
    if (
      window.location.search.includes("error=") ||
      window.location.hash.includes("error=")
    ) {
      const url = new URL(window.location.href);
      url.searchParams.delete("error");
      url.searchParams.delete("error_code");
      url.searchParams.delete("error_description");
      url.hash = url.hash
        .replace(/[?&]?error=[^&]*/g, "")
        .replace(/[?&]?error_code=[^&]*/g, "")
        .replace(/[?&]?error_description=[^&]*/g, "");
      window.history.replaceState({}, document.title, url.toString());
    }

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Auth state changed:", event, session);

      if (event === "SIGNED_IN") {
        setError(null);
        console.log("User signed in successfully:", session?.user);
      } else if (event === "SIGNED_OUT") {
        setError(null);
        console.log("User signed out");
      } else if (event === "TOKEN_REFRESHED") {
        console.log("Token refreshed");
      }

      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    try {
      setError(null);
      setLoading(true);

      console.log("Attempting Google sign-in...");
      console.log("Current origin:", window.location.origin);

      // Use production URL if available, otherwise fall back to current origin
      const redirectUrl = window.location.hostname === 'localhost' 
        ? `${window.location.origin}/`
        : 'https://www.datawrldlabs.com/';

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: redirectUrl,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          }
        },
      });

      if (error) {
        console.error("Google OAuth error:", error);
        if (error.message.includes("provider is not enabled")) {
          setError(
            "⚠️ Google authentication is not configured yet. Please contact the admin to enable Google OAuth in Supabase settings.",
          );
        } else {
          setError(`Authentication failed: ${error.message}`);
        }
        setLoading(false);
        throw error;
      }

      console.log("Google OAuth redirect initiated successfully");
      // Don't set loading to false here - let the auth state change handle it
    } catch (error: any) {
      console.error("Google sign-in error:", error);
      setLoading(false);
      if (!error.message) {
        setError(
          "An unexpected error occurred during sign-in. Please try again.",
        );
      }
      throw error;
    }
  };

  const signUp = async (
    email: string,
    password: string,
    userData?: { full_name?: string },
  ) => {
    try {
      setError(null);
      setLoading(true);

      console.log("Attempting to sign up user:", email);

      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData || {},
        },
      });

      if (error) {
        console.error("Sign-up error:", error);

        if (error.message.includes("User already registered")) {
          setError(
            "An account with this email already exists. Please sign in instead.",
          );
        } else if (error.message.includes("Password should be at least")) {
          setError("Password must be at least 6 characters long.");
        } else if (error.message.includes("Invalid email")) {
          setError("Please enter a valid email address.");
        } else {
          setError(`Sign-up failed: ${error.message}`);
        }
        throw error;
      }

      console.log("Sign-up successful:", data);

      // Check if email confirmation is required
      if (data.user && !data.session) {
        setError(null);
        console.log("Please check your email to confirm your account.");
      }
    } catch (error: any) {
      console.error("Sign-up error:", error);
      setLoading(false);

      if (!error.message) {
        setError(
          "An unexpected error occurred during sign-up. Please try again.",
        );
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);

      console.log("Attempting to sign in user:", email);

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error("Sign-in error:", error);

        if (error.message.includes("Invalid login credentials")) {
          setError(
            "Invalid email or password. Please check your credentials and try again.",
          );
        } else if (error.message.includes("Email not confirmed")) {
          setError(
            "Please check your email and click the confirmation link before signing in.",
          );
        } else {
          setError(`Sign-in failed: ${error.message}`);
        }
        throw error;
      }

      console.log("Sign-in successful:", data);
    } catch (error: any) {
      console.error("Sign-in error:", error);
      setLoading(false);

      if (!error.message) {
        setError(
          "An unexpected error occurred during sign-in. Please try again.",
        );
      }
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error("Error signing out:", error.message);
        setError(`Sign-out failed: ${error.message}`);
        throw error;
      }
    } catch (error: any) {
      console.error("Sign-out error:", error);
      setError("Failed to sign out. Please try again.");
      throw error;
    }
  };

  const clearError = () => {
    setError(null);
  };

  const submitQuizAttempt = async (attempt: QuizAttemptData) => {
    if (!user) {
      console.error("No user found when submitting quiz attempt");
      throw new Error("User must be logged in to submit quiz attempts");
    }

    console.log("Submitting quiz attempt:", { userId: user.id, attempt });

    try {
      // First, ensure user exists in users table
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("id")
        .eq("id", user.id)
        .single();

      if (userError) {
        console.error("User not found in users table:", userError);
        // Create user if doesn't exist
        const { error: createUserError } = await supabase.from("users").insert({
          id: user.id,
          email: user.email || "",
          full_name: user.user_metadata?.full_name || null,
          avatar_url: user.user_metadata?.avatar_url || null,
        });

        if (createUserError) {
          console.error("Error creating user:", createUserError);
        }
      }

      // Insert quiz attempt
      const attemptData = {
        user_id: user.id,
        module_id: attempt.moduleId,
        module_name: attempt.moduleName,
        score: attempt.score,
        total_questions: attempt.totalQuestions,
        correct_answers: attempt.correctAnswers,
        time_spent: attempt.timeSpent,
        difficulty: attempt.difficulty,
        completed_at: new Date().toISOString(),
      };

      console.log("Inserting quiz attempt data:", attemptData);

      const { data: attemptResult, error: attemptError } = await supabase
        .from("quiz_attempts")
        .insert(attemptData)
        .select();

      if (attemptError) {
        console.error("Error submitting quiz attempt:", attemptError);
        throw attemptError;
      }

      console.log("Quiz attempt inserted successfully:", attemptResult);

      // Initialize user quiz data if it doesn't exist
      const { error: initError } = await supabase.rpc(
        "initialize_user_quiz_data",
        {
          user_uuid: user.id,
        },
      );

      if (initError) {
        console.error("Error initializing user quiz data:", initError);
      }

      // The database trigger should handle updating stats automatically
      // But let's also manually verify the stats were updated
      const { data: updatedStats, error: statsCheckError } = await supabase
        .from("user_quiz_stats")
        .select("*")
        .eq("user_id", user.id)
        .single();

      if (statsCheckError) {
        console.error("Error checking updated stats:", statsCheckError);
      } else {
        console.log("Updated quiz stats:", updatedStats);
      }

      // Update skill levels based on module topic
      const skillName = attempt.moduleName.includes("LSTM")
        ? "Deep Learning"
        : attempt.moduleName.includes("Regression")
          ? "Machine Learning"
          : attempt.moduleName.includes("Visualization")
            ? "Data Visualization"
            : attempt.moduleName.includes("Statistics")
              ? "Statistics"
              : "Python Programming";

      console.log("Updating skill level for:", skillName);

      const { data: existingSkill } = await supabase
        .from("user_skill_levels")
        .select("*")
        .eq("user_id", user.id)
        .eq("skill_name", skillName)
        .single();

      const newProficiency = existingSkill
        ? Math.min(
            100,
            Math.round((existingSkill.proficiency_level + attempt.score) / 2),
          )
        : Math.min(100, attempt.score);

      const { error: skillError } = await supabase
        .from("user_skill_levels")
        .upsert(
          {
            user_id: user.id,
            skill_name: skillName,
            proficiency_level: newProficiency,
          },
          { onConflict: "user_id,skill_name" },
        );

      if (skillError) {
        console.error("Error updating skill levels:", skillError);
      } else {
        console.log(
          "Skill level updated successfully for:",
          skillName,
          "to:",
          newProficiency,
        );
      }

      console.log("Quiz attempt submission completed successfully!");

      // Trigger dashboard refresh by setting a localStorage flag
      localStorage.setItem("quiz_completed", Date.now().toString());

      // Dispatch a custom event for same-tab updates
      window.dispatchEvent(
        new CustomEvent("quizCompleted", {
          detail: {
            moduleId: attempt.moduleId,
            score: attempt.score,
          },
        }),
      );
    } catch (error) {
      console.error("Failed to submit quiz attempt:", error);
      throw error;
    }
  };

  const createCertificate = async (certificate: CertificateData) => {
    if (!user) {
      console.error("No user found when creating certificate");
      throw new Error("User must be logged in to create certificates");
    }

    console.log("Creating certificate:", { userId: user.id, certificate });

    try {
      // First, ensure user exists in users table
      const { data: userData, error: userError } = await supabase
        .from("users")
        .select("id")
        .eq("id", user.id)
        .single();

      if (userError) {
        console.error("User not found in users table:", userError);
        // Create user if doesn't exist
        const { error: createUserError } = await supabase.from("users").insert({
          id: user.id,
          email: user.email || "",
          full_name: user.user_metadata?.full_name || null,
          avatar_url: user.user_metadata?.avatar_url || null,
        });

        if (createUserError) {
          console.error("Error creating user:", createUserError);
        }
      }

      // Check if certificate already exists for this project
      const { data: existingCert, error: checkError } = await supabase
        .from("user_certificates")
        .select("id")
        .eq("user_id", user.id)
        .eq("project_id", certificate.projectId)
        .single();

      if (existingCert) {
        console.log("Certificate already exists for this project");
        return; // Don't create duplicate
      }

      // Insert certificate
      const certificateRecord = {
        user_id: user.id,
        project_id: certificate.projectId,
        project_title: certificate.projectTitle,
        difficulty: certificate.difficulty,
        completion_percentage: certificate.completionPercentage,
        certificate_data: certificate.certificateData || null,
        issued_at: new Date().toISOString(),
      };

      console.log("Inserting certificate data:", certificateRecord);

      const { data: certResult, error: certError } = await supabase
        .from("user_certificates")
        .insert(certificateRecord)
        .select();

      if (certError) {
        console.error("Error creating certificate:", certError);
        throw certError;
      }

      console.log("Certificate created successfully:", certResult);

      // Dispatch a custom event for certificate creation
      window.dispatchEvent(
        new CustomEvent("certificateCreated", {
          detail: {
            projectId: certificate.projectId,
            projectTitle: certificate.projectTitle,
          },
        }),
      );
    } catch (error) {
      console.error("Failed to create certificate:", error);
      throw error;
    }
  };

  const getUserCertificates = async (): Promise<UserCertificate[]> => {
    if (!user) {
      console.error("No user found when fetching certificates");
      return [];
    }

    try {
      console.log("Fetching certificates for user:", user.id);

      const { data: certificates, error } = await supabase
        .from("user_certificates")
        .select("*")
        .eq("user_id", user.id)
        .order("issued_at", { ascending: false });

      if (error) {
        console.error("Error fetching certificates:", error);
        throw error;
      }

      console.log("Certificates fetched:", certificates);

      // Transform database data to component format
      const transformedCertificates: UserCertificate[] = (
        certificates || []
      ).map((cert) => ({
        id: cert.id,
        projectId: cert.project_id,
        projectTitle: cert.project_title,
        difficulty: cert.difficulty as "Beginner" | "Intermediate" | "Advanced",
        completionPercentage: cert.completion_percentage,
        certificateData: cert.certificate_data,
        issuedAt: cert.issued_at,
        createdAt: cert.created_at,
      }));

      return transformedCertificates;
    } catch (error) {
      console.error("Failed to fetch certificates:", error);
      return [];
    }
  };

  const value = {
    user,
    session,
    loading,
    error,
    signInWithGoogle,
    signUp,
    signIn,
    signOut,
    submitQuizAttempt,
    createCertificate,
    getUserCertificates,
    hasPremiumAccess,
    refreshPremiumStatus: () => checkPremiumAccess(true),
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};