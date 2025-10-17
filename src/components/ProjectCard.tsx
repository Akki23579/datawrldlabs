import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BookOpen, Star, Clock, ExternalLink, Lock } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";

interface ProjectCardProps {
  id?: string;
  title?: string;
  description?: string;
  thumbnail?: string;
  difficulty?: "beginner" | "intermediate" | "advanced";

  isPremium?: boolean;
  onClick?: () => void;
  author?: {
    name: string;
    avatar?: string;
  };
  tags?: string[];
  completionRate?: number;
  rating?: number;
  studentsEnrolled?: number;
}

const ProjectCard = ({
  id = "1",
  title = "LSTM Stock Price Predictor",
  description = "Build a deep learning model to predict stock prices using LSTM neural networks. Learn time series forecasting with TensorFlow and Keras.",
  thumbnail = "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  difficulty = "advanced",

  isPremium = false,
  onClick = () => console.log("Project card clicked"),
  author = { name: "Sripad Saraf & Akshith Aripirala", avatar: "SA" },
  tags = ["Data"],
  completionRate = 85,
  rating = 4.8,
  studentsEnrolled = 1250,
}: ProjectCardProps) => {
  const { hasPremiumAccess } = useAuth();
  const navigate = useNavigate();

  // Check if this is a premium project that requires premium access
  const premiumProjects = ["1", "7", "9"]; // LSTM Stock Price Predictor, Industrial Machinery, Electrical Engineering
  const requiresPremium = isPremium || premiumProjects.includes(id);
  const canAccess = !requiresPremium || hasPremiumAccess;

  const handleCardClick = (e: React.MouseEvent) => {
    if (!canAccess) {
      navigate("/pricing");
    } else {
      // Check if middle click or ctrl+click for new tab
      if (e.ctrlKey || e.metaKey || e.button === 1) {
        window.open(`/tutorial/${id}`, "_blank");
      } else {
        onClick();
      }
    }
  };
  const difficultyColor = {
    beginner:
      "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-sm",
    intermediate:
      "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm",
    advanced: "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-sm",
  };

  return (
    <Card className="w-full max-w-sm h-full overflow-hidden flex flex-col transition-all duration-500 hover:shadow-xl hover:scale-105 glass-effect border border-matrix-500/20 shadow-md hover:shadow-2xl group animate-fade-in-up glow-effect">
      <div className="relative overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {isPremium && (
          <div className="absolute top-2 right-2">
            <Badge
              variant="secondary"
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0 shadow-md"
            >
              <Star className="h-3 w-3 mr-1" /> Premium
            </Badge>
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-matrix-100">{title}</h3>
          <Badge className={difficultyColor[difficulty]}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-grow">
        <p className="text-sm text-matrix-200/80 mb-4">{description}</p>

        {/* Authors */}
        <div className="flex items-center text-sm text-matrix-300/70 mt-2">
          <div className="flex items-center mr-2">
            {/* Sripad Saraf Icon */}
            <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold mr-1">
              SS
            </div>
            {/* Akshith Aripirala Icon */}
            <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              AA
            </div>
          </div>
          <span>Created by Sripad Saraf & Akshith Aripirala</span>
        </div>

        {/* Attribution Footer */}
        <div className="mt-3 pt-2 border-t border-matrix-500/20">
          <p className="text-xs text-matrix-300/60 text-center font-medium">
            All content authored by Sripad Saraf & Akshith Aripirala
          </p>
        </div>
      </CardContent>

      <CardFooter className="pt-2 space-y-2">
        <Button
          onClick={handleCardClick}
          onMouseDown={(e) => {
            // Handle middle click
            if (e.button === 1 && canAccess) {
              e.preventDefault();
              window.open(`/tutorial/${id}`, "_blank");
            }
          }}
          variant={
            requiresPremium && !canAccess
              ? "outline"
              : requiresPremium
                ? "neon"
                : "gradient"
          }
          className={`w-full ${canAccess ? "shimmer" : ""}`}
        >
          {!canAccess ? (
            <>
              <Lock className="h-4 w-4 mr-2" />
              Upgrade to Premium
            </>
          ) : (
            <>
              <BookOpen className="h-4 w-4 mr-2" />
              {requiresPremium ? "Start Premium Project" : "Start Project"}
            </>
          )}
        </Button>

        {requiresPremium && (
          <div className="w-full text-center">
            <p className="text-xs text-muted-foreground mb-2">
              {canAccess
                ? "Premium features included:"
                : "Premium features (upgrade required):"}
            </p>
            <div className="flex flex-wrap gap-1 justify-center">
              <Badge variant="outline" className="text-xs">
                AI Tutor
              </Badge>
              <Badge variant="outline" className="text-xs">
                Download Notebooks
              </Badge>
              <Badge variant="outline" className="text-xs">
                Certificate
              </Badge>
            </div>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;
