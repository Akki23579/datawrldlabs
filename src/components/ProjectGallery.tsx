import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectCard from "./ProjectCard";
import { Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  isPremium: boolean;
  imageUrl: string;
}

interface ProjectGalleryProps {
  projects?: Project[];
}

const ProjectGallery = ({
  projects = defaultProjects,
}: ProjectGalleryProps) => {
  const navigate = useNavigate();

  const handleProjectClick = (projectId: string, e?: React.MouseEvent) => {
    // Check if middle click or ctrl+click for new tab
    if (e && (e.ctrlKey || e.metaKey || e.button === 1)) {
      window.open(`/tutorial/${projectId}`, "_blank");
    } else {
      navigate(`/tutorial/${projectId}`);
    }
  };

  const filteredProjects = projects.sort(
    (a, b) => parseInt(a.id) - parseInt(b.id),
  );

  return (
    <div className="bg-gradient-to-br from-emerald-950 via-teal-900 to-green-950 w-full p-6 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="morphing-blob absolute -top-40 -right-40 w-80 h-80 opacity-20 animate-float"></div>
        <div
          className="morphing-blob absolute -bottom-40 -left-40 w-96 h-96 opacity-15 animate-float"
          style={{ animationDelay: "3s" }}
        ></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-matrix-500/20 to-cyber-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-electric-500/20 to-matrix-500/20 rounded-full blur-3xl animate-pulse-slow"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-5xl font-display font-bold mb-6 gradient-text animate-fade-in-up">
            DATAWRLD LABS
          </h2>
          <p className="text-2xl font-display font-semibold text-white/90 mb-4">
            Learn Data Science Through Interactive Projects
          </p>
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            Explore hands-on tutorials with step-by-step guidance to build
            real-world data science projects
          </p>
          <div className="glass-effect p-6 rounded-2xl border border-white/20 mb-10">
            <p className="text-center text-white font-semibold text-lg">
              🚀 All content, toolkits, articles, projects, and features
              exclusively created and authored by{" "}
              <span className="text-matrix-300 font-bold">Sripad Saraf</span>{" "}
              and{" "}
              <span className="text-cyber-300 font-bold">
                Akshith Aripirala
              </span>
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="featured" className="mb-8">
          <TabsList></TabsList>
          <TabsContent value="featured" className="mt-6">
            {/* Projects Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  thumbnail={project.imageUrl}
                  difficulty={
                    project.difficulty.toLowerCase() as
                      | "beginner"
                      | "intermediate"
                      | "advanced"
                  }
                  isPremium={project.isPremium}
                  onClick={(e) => handleProjectClick(project.id, e)}
                />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="newest" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  thumbnail={project.imageUrl}
                  difficulty={
                    project.difficulty.toLowerCase() as
                      | "beginner"
                      | "intermediate"
                      | "advanced"
                  }
                  isPremium={project.isPremium}
                  onClick={() => handleProjectClick(project.id)}
                />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="popular" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  id={project.id}
                  title={project.title}
                  description={project.description}
                  thumbnail={project.imageUrl}
                  difficulty={
                    project.difficulty.toLowerCase() as
                      | "beginner"
                      | "intermediate"
                      | "advanced"
                  }
                  isPremium={project.isPremium}
                  onClick={() => handleProjectClick(project.id)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {filteredProjects.length === 0 && (
          <Card className="w-full">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Filter className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-xl font-medium mb-2">No projects found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Try adjusting your search or filter criteria to find more
                projects.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

// Default projects data for demonstration
const defaultProjects: Project[] = [
  {
    id: "1",
    title: "LSTM Stock Price Predictor",
    description:
      "Build a deep learning model to predict stock prices using LSTM neural networks. Learn time series forecasting with advanced neural network architectures. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Advanced",
    isPremium: true,
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
  },
  {
    id: "2",
    title: "House Price Predictor",
    description:
      "Build a machine learning model that estimates home values based on features like location, size, and amenities using XGBoost. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Intermediate",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  },
  {
    id: "3",
    title: "Medical Diagnosis Prototype",
    description:
      "Create an AI-powered medical diagnosis system that identifies diseases based on symptoms and lab results using NLP and machine learning. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Intermediate",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
  },
  {
    id: "4",
    title: "Sleep Trend Analyzer",
    description:
      "Analyze sleep patterns and trends using machine learning to provide insights into sleep quality and recommendations for better rest. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Beginner",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=800&q=80",
  },
  {
    id: "5",
    title: "Desmos Regression",
    description:
      "Learn regression analysis through interactive visualizations and mathematical modeling. Build an interactive regression tool using Gradio with real-time plotting and equation display. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Beginner",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  },
  {
    id: "6",
    title: "Weather Forecast Analyzer",
    description:
      "Build a weather prediction model using historical weather data and machine learning algorithms. Learn to forecast temperature, humidity, and precipitation patterns. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Intermediate",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
  },
  {
    id: "7",
    title: "Industrial Machinery Fault Detection",
    description:
      "Build a machine learning system to detect and classify industrial machinery faults using sensor data. Learn fault detection techniques for predictive maintenance in manufacturing. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Advanced",
    isPremium: true,
    imageUrl: "https://online.norwich.edu/sites/default/files/2023-08/201.jpg",
  },
  {
    id: "8",
    title: "K-210 AI Kit Face Detection",
    description:
      "Build a real-time face detection system using the K210 AI Kit board and CanMV IDE. Learn computer vision and embedded AI programming with hands-on hardware experience. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Beginner",
    isPremium: false,
    imageUrl:
      "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&q=80",
  },
  {
    id: "9",
    title: "Electrical Engineering Fault Detection",
    description:
      "Build an advanced fault detection system for electrical power systems using CNN-LSTM hybrid neural networks and signal processing techniques. Learn to identify and classify electrical faults in real-time. Created and authored by Sripad Saraf & Akshith Aripirala.",
    difficulty: "Advanced",
    isPremium: true,
    imageUrl:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  },
];

export default ProjectGallery;
