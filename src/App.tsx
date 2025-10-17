import { Suspense, useState, useEffect } from "react";
import { useRoutes, Routes, Route } from "react-router-dom";
import Home from "./components/home";
import ProjectTutorial from "./components/ProjectTutorial";
import PortfolioBuilder from "./components/PortfolioBuilder";
import LearningModules from "./components/LearningModules";
import QuizDashboard from "./components/QuizDashboard";
import PricingPage from "./components/PricingPage";
import NeuralNetworksArticle from "./components/articles/NeuralNetworksArticle";
import TimeSeriesArticle from "./components/articles/TimeSeriesArticle";
import ModelEvaluationArticle from "./components/articles/ModelEvaluationArticle";
import Auth from "./components/Auth";
import AIChat from "./components/AIChat";
import { AuthProvider } from "./contexts/AuthContext";
import routes from "tempo-routes";
import { Button } from "./components/ui/button";
import { Moon, Sun } from "lucide-react";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Force dark mode for cyber theme
    setIsDarkMode(true);
    document.documentElement.classList.add("dark");
    document.body.style.background =
      "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)";
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <AuthProvider>
      <Suspense fallback={<p>Loading...</p>}>
        <>
          {/* Dark Mode Toggle - Fixed Position */}
          <div className="fixed top-4 right-4 z-50">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleDarkMode}
              className="bg-background/80 backdrop-blur-sm border-2 hover:bg-accent/80 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? (
                <Sun className="h-5 w-5 text-yellow-500 transition-transform duration-300 rotate-0 hover:rotate-180" />
              ) : (
                <Moon className="h-5 w-5 text-blue-600 transition-transform duration-300 rotate-0 hover:-rotate-12" />
              )}
            </Button>
          </div>

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/learning-modules" element={<LearningModules />} />
            <Route path="/quiz-dashboard" element={<QuizDashboard />} />
            <Route path="/portfolio-builder" element={<PortfolioBuilder />} />
            <Route path="/tutorial/:projectId" element={<ProjectTutorial />} />
            <Route
              path="/articles"
              element={
                <div className="p-8 text-center">
                  <h1 className="text-2xl font-bold">
                    Research Articles - Coming Soon
                  </h1>
                </div>
              }
            />
            <Route
              path="/articles/neural-networks"
              element={<NeuralNetworksArticle />}
            />
            <Route
              path="/articles/time-series"
              element={<TimeSeriesArticle />}
            />
            <Route
              path="/articles/model-evaluation"
              element={<ModelEvaluationArticle />}
            />
          </Routes>
          {import.meta.env.VITE_TEMPO === "true" && useRoutes(routes)}

          {/* AI Chat Component */}
          <AIChat />
        </>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
