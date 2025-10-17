import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Alert, AlertDescription } from "./ui/alert";
import { LogIn, LogOut, Mail, AlertCircle, Loader2 } from "lucide-react";

const Auth: React.FC = () => {
  const { user, loading, error, signInWithGoogle, signOut, clearError } =
    useAuth();
  const [isSigningIn, setIsSigningIn] = useState(false);

  const handleSignIn = async () => {
    try {
      setIsSigningIn(true);
      clearError();
      await signInWithGoogle();
    } catch (error) {
      console.error("Sign-in failed:", error);
    } finally {
      setIsSigningIn(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
      </div>
    );
  }

  if (user) {
    return (
      <Card className="w-full max-w-md mx-auto hologram border-cyan-400/30 cyber-glow bg-slate-900/80">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Avatar className="h-16 w-16 border-2 border-cyan-400">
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
          </div>
          <CardTitle className="text-cyan-300 font-cyber">
            Welcome back!
          </CardTitle>
          <CardDescription className="text-cyan-200/80 font-mono">
            {user.user_metadata?.full_name || user.email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-cyan-200/60 font-mono">
            Signed in as: {user.email}
          </div>
          <Button
            onClick={signOut}
            variant="outline"
            className="w-full border-red-400 text-red-300 hover:bg-red-400/10 font-cyber"
          >
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto hologram border-cyan-400/30 cyber-glow bg-slate-900/80">
      <CardHeader className="text-center">
        <CardTitle className="text-cyan-300 font-cyber flex items-center justify-center gap-2">
          <Mail className="h-5 w-5" />
          Sign In to DATAWRLD LABS
        </CardTitle>
        <CardDescription className="text-cyan-200/80 font-mono">
          Access your learning progress and personalized content
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert
            variant="destructive"
            className="bg-red-900/20 border-red-500/50"
          >
            <AlertCircle className="h-4 w-4" />
            <AlertDescription className="text-red-300 text-sm">
              {error}
              {error.includes("not configured") && (
                <div className="mt-2 text-xs text-red-200/80">
                  <strong>Admin Setup Required:</strong>
                  <ol className="list-decimal ml-4 mt-1 space-y-1">
                    <li>Go to Supabase Dashboard → Authentication → Providers</li>
                    <li>Enable Google provider</li>
                    <li>Add OAuth credentials from Google Cloud Console</li>
                    <li>Add authorized redirect URL: {window.location.origin}/auth/callback</li>
                  </ol>
                </div>
              )}
            </AlertDescription>
          </Alert>
        )}

        <Button
          onClick={handleSignIn}
          disabled={isSigningIn || loading}
          variant="cyber"
          className="w-full shimmer font-cyber disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSigningIn ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Signing in...
            </>
          ) : (
            <>
              <LogIn className="mr-2 h-4 w-4" />
              Continue with Google
            </>
          )}
        </Button>

        <div className="text-center text-xs text-cyan-200/60 font-mono">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </div>

        {/* Debug info for development */}
        {import.meta.env.DEV && (
          <div className="text-xs text-cyan-400/60 font-mono p-2 bg-slate-800/50 rounded">
            <div>Environment: {import.meta.env.MODE}</div>
            <div>
              Supabase URL:{" "}
              {import.meta.env.VITE_SUPABASE_URL ? "✓ Set" : "✗ Missing"}
            </div>
            <div>
              Supabase Key:{" "}
              {import.meta.env.VITE_SUPABASE_ANON_KEY ? "✓ Set" : "✗ Missing"}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Auth;