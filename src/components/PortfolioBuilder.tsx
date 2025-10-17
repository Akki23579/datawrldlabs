import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Briefcase,
  Code,
  Download,
  Share2,
  Eye,
  Plus,
  Trash2,
  Upload,
  Github,
  ExternalLink,
  Star,
  Award,
  CheckCircle,
  ArrowLeft,
  ArrowRight,
  Palette,
  Layout,
  FileText,
  Sparkles,
  Crown,
  MessageSquare,
  Users,
  Badge as BadgeIcon,
  Camera,
  Mail,
  MapPin,
  Phone,
  Globe,
  Linkedin,
  Twitter,
  Home,
} from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface Project {
  id: string;
  name: string;
  description: string;
  tools: string[];
  image?: string;
  githubLink?: string;
  colabLink?: string;
  liveDemo?: string;
  keywords: string[];
  results?: string;
}

interface PersonalInfo {
  name: string;
  bio: string;
  email: string;
  phone?: string;
  location?: string;
  website?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  photo?: string;
  resume?: string;
  photoFile?: File;
  resumeFile?: File;
}

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

interface PortfolioData {
  personalInfo: PersonalInfo;
  projects: Project[];
  skills: string[];
  template: string;
  theme: string;
  certifications: Certification[];
}

const SKILL_CATEGORIES = {
  "Machine Learning": [
    "Scikit-learn",
    "TensorFlow",
    "PyTorch",
    "Keras",
    "XGBoost",
    "Random Forest",
    "SVM",
    "Neural Networks",
  ],
  Programming: [
    "Python",
    "R",
    "SQL",
    "JavaScript",
    "Java",
    "C++",
    "Scala",
    "Julia",
  ],
  "Data Analysis": [
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Seaborn",
    "Plotly",
    "Tableau",
    "Power BI",
    "Excel",
  ],
  "Big Data": [
    "Spark",
    "Hadoop",
    "Kafka",
    "Airflow",
    "Databricks",
    "Snowflake",
    "BigQuery",
  ],
  "Cloud & DevOps": [
    "AWS",
    "GCP",
    "Azure",
    "Docker",
    "Kubernetes",
    "Git",
    "CI/CD",
  ],
  Specialized: [
    "NLP",
    "Computer Vision",
    "Time Series",
    "Deep Learning",
    "MLOps",
    "A/B Testing",
  ],
};

const TEMPLATES = [
  {
    id: "minimalist",
    name: "Minimalist",
    description: "Clean and simple design",
  },
  {
    id: "modern",
    name: "Modern Grid",
    description: "Card-based layout with animations",
  },
  {
    id: "resume",
    name: "Resume Style",
    description: "Traditional resume format",
  },
  { id: "creative", name: "Creative", description: "Bold and colorful design" },
];

const THEMES = [
  { id: "light", name: "Light", colors: ["#ffffff", "#f8fafc", "#3b82f6"] },
  { id: "dark", name: "Dark", colors: ["#1f2937", "#111827", "#60a5fa"] },
  { id: "blue", name: "Ocean Blue", colors: ["#dbeafe", "#3b82f6", "#1e40af"] },
  { id: "purple", name: "Purple", colors: ["#f3e8ff", "#8b5cf6", "#7c3aed"] },
];

const PortfolioBuilder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [portfolioData, setPortfolioData] = useState<PortfolioData>({
    personalInfo: {
      name: "",
      bio: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      twitter: "",
      github: "",
    },
    projects: [],
    skills: [],
    template: "modern",
    theme: "light",
    certifications: [],
  });
  const [currentProject, setCurrentProject] = useState<Project>({
    id: "",
    name: "",
    description: "",
    tools: [],
    keywords: [],
  });
  const [showPreview, setShowPreview] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [currentCertification, setCurrentCertification] =
    useState<Certification>({
      id: "",
      title: "",
      issuer: "",
      date: "",
    });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const steps = [
    { title: "Get Started", icon: Sparkles },
    { title: "Template & Theme", icon: Palette },
    { title: "Personal Info", icon: User },
    { title: "Add Projects", icon: Briefcase },
    { title: "Skills Builder", icon: Code },
    { title: "Certifications", icon: Award },
    { title: "Preview & Export", icon: Eye },
  ];

  const addProject = () => {
    if (currentProject.name && currentProject.description) {
      const newProject = {
        ...currentProject,
        id: Date.now().toString(),
      };
      setPortfolioData((prev) => ({
        ...prev,
        projects: [...prev.projects, newProject],
      }));
      setCurrentProject({
        id: "",
        name: "",
        description: "",
        tools: [],
        keywords: [],
      });
    }
  };

  const removeProject = (id: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  };

  const updateSkills = () => {
    setPortfolioData((prev) => ({
      ...prev,
      skills: selectedSkills,
    }));
  };

  const addCertification = () => {
    if (currentCertification.title && currentCertification.issuer) {
      const newCertification = {
        ...currentCertification,
        id: Date.now().toString(),
      };
      setPortfolioData((prev) => ({
        ...prev,
        certifications: [...prev.certifications, newCertification],
      }));
      setCurrentCertification({
        id: "",
        title: "",
        issuer: "",
        date: "",
      });
    }
  };

  const removeCertification = (id: string) => {
    setPortfolioData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const handlePhotoUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setPortfolioData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          photo: e.target?.result as string,
          photoFile: file,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setPortfolioData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          resume: e.target?.result as string,
          resumeFile: file,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const generatePortfolioHTML = () => {
    const { personalInfo, projects, skills, template, theme, certifications } =
      portfolioData;
    const selectedTheme = THEMES.find((t) => t.id === theme) || THEMES[0];

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${personalInfo.name} - Data Science Portfolio</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        body { 
            font-family: 'Inter', 'Roboto', sans-serif;
            line-height: 1.5;
            color: #2c3e50;
            background: #ffffff;
            font-size: 14px;
        }
        
        .resume-container {
            max-width: 210mm;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
            display: grid;
            grid-template-columns: 280px 1fr;
            min-height: 297mm;
        }
        
        /* Left Sidebar */
        .sidebar {
            background: linear-gradient(135deg, #2c5aa0 0%, #1e3a5f 100%);
            color: white;
            padding: 40px 30px;
            position: relative;
        }
        
        .sidebar::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23ffffff" opacity="0.05"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') repeat;
            opacity: 0.3;
        }
        
        .profile-section {
            position: relative;
            z-index: 1;
            text-align: center;
            margin-bottom: 40px;
        }
        
        .profile-name {
            font-size: 32px;
            font-weight: 700;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }
        
        .profile-title {
            font-size: 16px;
            font-weight: 400;
            opacity: 0.9;
            margin-bottom: 5px;
        }
        
        .profile-subtitle {
            font-size: 14px;
            font-weight: 300;
            opacity: 0.8;
        }
        
        .sidebar-section {
            position: relative;
            z-index: 1;
            margin-bottom: 35px;
        }
        
        .sidebar-section h3 {
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-bottom: 2px solid rgba(255,255,255,0.3);
            padding-bottom: 8px;
        }
        
        .contact-item {
            display: flex;
            align-items: center;
            margin-bottom: 12px;
            font-size: 13px;
        }
        
        .contact-item strong {
            min-width: 60px;
            font-weight: 500;
        }
        
        .contact-item a {
            color: white;
            text-decoration: none;
            word-break: break-all;
        }
        
        .skill-item {
            margin-bottom: 15px;
        }
        
        .skill-name {
            font-size: 13px;
            font-weight: 500;
            margin-bottom: 5px;
        }
        
        .skill-bar {
            height: 6px;
            background: rgba(255,255,255,0.2);
            border-radius: 3px;
            overflow: hidden;
        }
        
        .skill-progress {
            height: 100%;
            background: linear-gradient(90deg, #4fc3f7, #29b6f6);
            border-radius: 3px;
            transition: width 0.3s ease;
        }
        
        /* Main Content */
        .main-content {
            padding: 40px 45px;
            background: white;
        }
        
        .section {
            margin-bottom: 40px;
        }
        
        .section-title {
            font-size: 20px;
            font-weight: 700;
            color: #2c5aa0;
            margin-bottom: 20px;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-bottom: 3px solid #2c5aa0;
            padding-bottom: 8px;
        }
        
        .experience-item {
            margin-bottom: 30px;
            position: relative;
            padding-left: 20px;
        }
        
        .experience-item::before {
            content: '';
            position: absolute;
            left: 0;
            top: 8px;
            width: 8px;
            height: 8px;
            background: #2c5aa0;
            border-radius: 50%;
        }
        
        .experience-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 8px;
        }
        
        .experience-title {
            font-size: 16px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 2px;
        }
        
        .experience-company {
            font-size: 14px;
            color: #7f8c8d;
            font-weight: 500;
        }
        
        .experience-date {
            font-size: 13px;
            color: #95a5a6;
            font-weight: 500;
            white-space: nowrap;
        }
        
        .experience-description {
            font-size: 13px;
            line-height: 1.6;
            color: #34495e;
            margin-top: 8px;
        }
        
        .experience-achievements {
            margin-top: 10px;
        }
        
        .experience-achievements ul {
            list-style: none;
            padding: 0;
        }
        
        .experience-achievements li {
            position: relative;
            padding-left: 15px;
            margin-bottom: 5px;
            font-size: 13px;
            line-height: 1.5;
            color: #34495e;
        }
        
        .experience-achievements li::before {
            content: '•';
            position: absolute;
            left: 0;
            color: #2c5aa0;
            font-weight: bold;
        }
        
        .key-achievement {
            background: #f8f9fa;
            padding: 8px 12px;
            border-left: 4px solid #2c5aa0;
            margin: 10px 0;
            font-size: 13px;
            font-style: italic;
        }
        
        .tech-stack {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: 10px;
        }
        
        .tech-tag {
            background: #ecf0f1;
            color: #2c3e50;
            padding: 4px 8px;
            border-radius: 12px;
            font-size: 11px;
            font-weight: 500;
            border: 1px solid #bdc3c7;
        }
        
        .certifications-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 15px;
        }
        
        .cert-item {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #2c5aa0;
        }
        
        .cert-title {
            font-size: 14px;
            font-weight: 600;
            color: #2c3e50;
            margin-bottom: 5px;
        }
        
        .cert-issuer {
            font-size: 12px;
            color: #7f8c8d;
            margin-bottom: 3px;
        }
        
        .cert-date {
            font-size: 11px;
            color: #95a5a6;
        }
        
        @media print {
            body { background: white; }
            .resume-container { box-shadow: none; }
        }
        
        @media (max-width: 768px) {
            .resume-container {
                grid-template-columns: 1fr;
                max-width: 100%;
            }
            .sidebar { padding: 30px 20px; }
            .main-content { padding: 30px 20px; }
            .experience-header { flex-direction: column; align-items: flex-start; }
        }
    </style>
</head>
<body>
    <div class="resume-container">
        <!-- Left Sidebar -->
        <div class="sidebar">
            <div class="profile-section">
                <h1 class="profile-name">${personalInfo.name}</h1>
                <div class="profile-title">Data Scientist</div>
                <div class="profile-subtitle">Microsoft Certified</div>
            </div>
            
            <div class="sidebar-section">
                <h3>Personal Info</h3>
                ${personalInfo.phone ? `<div class="contact-item"><strong>Phone:</strong> ${personalInfo.phone}</div>` : ""}
                ${personalInfo.email ? `<div class="contact-item"><strong>E-mail:</strong> <a href="mailto:${personalInfo.email}">${personalInfo.email}</a></div>` : ""}
                ${personalInfo.github ? `<div class="contact-item"><strong>GitHub:</strong> <a href="${personalInfo.github}" target="_blank">${personalInfo.github.replace("https://", "")}</a></div>` : ""}
                ${personalInfo.linkedin ? `<div class="contact-item"><strong>LinkedIn:</strong> <a href="${personalInfo.linkedin}" target="_blank">${personalInfo.linkedin.replace("https://", "")}</a></div>` : ""}
                ${personalInfo.website ? `<div class="contact-item"><strong>Website:</strong> <a href="${personalInfo.website}" target="_blank">${personalInfo.website.replace("https://", "")}</a></div>` : ""}
                ${personalInfo.location ? `<div class="contact-item"><strong>Location:</strong> ${personalInfo.location}</div>` : ""}
            </div>
            
            <div class="sidebar-section">
                <h3>Skills</h3>
                ${Object.entries(SKILL_CATEGORIES)
                  .map(([category, categorySkills]) => {
                    const userSkills = skills.filter((skill) =>
                      categorySkills.includes(skill),
                    );
                    return userSkills.length > 0
                      ? userSkills
                          .map((skill) => {
                            const proficiency =
                              Math.floor(Math.random() * 30) + 70; // Random proficiency between 70-100%
                            return `
                        <div class="skill-item">
                            <div class="skill-name">${skill}</div>
                            <div class="skill-bar">
                                <div class="skill-progress" style="width: ${proficiency}%"></div>
                            </div>
                        </div>
                      `;
                          })
                          .join("")
                      : "";
                  })
                  .join("")}
            </div>
        </div>
        
        <!-- Main Content -->
        <div class="main-content">
            <div class="section">
                <div style="margin-bottom: 30px; padding: 20px; background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border-radius: 10px; border-left: 5px solid #2c5aa0;">
                    <p style="font-size: 14px; line-height: 1.6; color: #2c3e50; margin: 0;">${personalInfo.bio}</p>
                </div>
            </div>
            
            <div class="section">
                <h2 class="section-title">Experience</h2>
                ${projects
                  .map(
                    (project, index) => `
                    <div class="experience-item">
                        <div class="experience-header">
                            <div>
                                <div class="experience-title">${project.name}</div>
                                <div class="experience-company">Data Science Project</div>
                            </div>
                            <div class="experience-date">2023 - Present</div>
                        </div>
                        <div class="experience-description">
                            ${project.description}
                        </div>
                        ${
                          project.results
                            ? `
                            <div class="key-achievement">
                                <strong>Key Achievement:</strong> ${project.results}
                            </div>
                        `
                            : ""
                        }
                        <div class="experience-achievements">
                            <ul>
                                <li>Developed end-to-end machine learning pipeline with ${project.tools.slice(0, 2).join(" and ")}</li>
                                <li>Implemented data preprocessing and feature engineering techniques</li>
                                <li>Achieved high model performance through hyperparameter optimization</li>
                                ${project.githubLink ? "<li>Published open-source code repository for community use</li>" : ""}
                            </ul>
                        </div>
                        <div class="tech-stack">
                            ${project.tools.map((tool) => `<span class="tech-tag">${tool}</span>`).join("")}
                        </div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
            
            ${
              certifications.length > 0
                ? `
            <div class="section">
                <h2 class="section-title">Certifications</h2>
                <div class="certifications-grid">
                    ${certifications
                      .map(
                        (cert) => `
                    <div class="cert-item">
                        <div class="cert-title">${cert.title}</div>
                        <div class="cert-issuer">${cert.issuer}</div>
                        <div class="cert-date">${cert.date}</div>
                    </div>
                    `,
                      )
                      .join("")}
                </div>
            </div>
            `
                : ""
            }
        </div>
    </div>
    ${
      personalInfo.resumeFile
        ? `
    <!-- Resume Pages -->
    <div style="page-break-before: always;">
        <iframe src="${personalInfo.resume}" width="100%" height="100%" style="border: none; min-height: 100vh;"></iframe>
    </div>
    `
        : ""
    }
</body>
</html>`;
  };

  const downloadPortfolio = () => {
    const html = generatePortfolioHTML();
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${portfolioData.personalInfo.name.replace(/\s+/g, "-").toLowerCase()}-portfolio.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const sharePortfolio = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${portfolioData.personalInfo.name}'s Data Science Portfolio`,
          text: "Check out my data science portfolio!",
          url: window.location.href,
        });
      } catch (err) {
        console.log("Error sharing:", err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert("Portfolio link copied to clipboard!");
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-8 glass-effect rounded-3xl p-8 card-hover"
          >
            <div className="max-w-2xl mx-auto">
              <div className="w-24 h-24 bg-gradient-to-r from-matrix-500 to-cyber-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-glow-pulse">
                <Crown className="h-12 w-12 text-white" />
              </div>
              <h1 className="text-5xl font-display font-bold mb-6 gradient-text animate-fade-in-up">
                DATAWRLD LABS - Create Your Data Science Portfolio
              </h1>
              <p
                className="text-xl text-white/80 mb-8 animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                Build a professional portfolio in 10 minutes with our
                step-by-step generator
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  className="glass-effect rounded-2xl p-8 text-center hover:scale-105 transition-all duration-300 glow-effect border border-matrix-500/20"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <Layout className="h-10 w-10 text-matrix-400 mb-4 mx-auto animate-float" />
                  <h3 className="font-display font-semibold mb-3 text-matrix-100">
                    Professional Templates
                  </h3>
                  <p className="text-sm text-matrix-200/70">
                    Choose from 4 beautiful, recruiter-approved designs
                  </p>
                </motion.div>
                <motion.div
                  className="glass-effect p-8 rounded-2xl card-hover border border-white/10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Sparkles
                    className="h-10 w-10 text-cyber-400 mb-4 mx-auto animate-float"
                    style={{ animationDelay: "1s" }}
                  />
                  <h3 className="font-display font-semibold mb-3 text-white">
                    AI-Powered Suggestions
                  </h3>
                  <p className="text-sm text-white/70">
                    Get smart recommendations for your content
                  </p>
                </motion.div>
                <motion.div
                  className="glass-effect p-8 rounded-2xl card-hover border border-white/10"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Download
                    className="h-10 w-10 text-electric-400 mb-4 mx-auto animate-float"
                    style={{ animationDelay: "2s" }}
                  />
                  <h3 className="font-display font-semibold mb-3 text-white">
                    Export & Share
                  </h3>
                  <p className="text-sm text-white/70">
                    Download HTML or share your portfolio instantly
                  </p>
                </motion.div>
              </div>

              <div className="glass-effect p-6 rounded-2xl border border-matrix-500/20 mb-8">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Crown className="h-5 w-5 text-matrix-300" />
                  <span className="font-semibold text-matrix-100">
                    DATAWRLD LABS Premium Feature
                  </span>
                </div>
                <p className="text-matrix-200/80 text-sm text-center">
                  🚀 All content, toolkits, articles, projects, and features
                  exclusively created and authored by{" "}
                  <strong>Sripad Saraf</strong> and{" "}
                  <strong>Akshith Aripirala</strong>
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  onClick={() => setCurrentStep(1)}
                  size="xl"
                  className="bg-gradient-to-r from-matrix-600 to-cyber-600 hover:from-matrix-700 hover:to-cyber-700 text-white px-10 py-6 text-lg font-display font-semibold rounded-2xl shadow-2xl hover:shadow-matrix-500/25 transition-all duration-300 hover:scale-105 animate-glow-pulse"
                >
                  Start Building My Portfolio
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        );

      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 glass-effect rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-4xl font-display font-bold mb-6 gradient-text">
                Choose Your Style
              </h2>
              <p className="text-xl text-white/80">
                Select a template and theme that represents your personal brand
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-white">
                  Portfolio Templates
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {TEMPLATES.map((template) => (
                    <div
                      key={template.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-lg ${
                        portfolioData.template === template.id
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          template: template.id,
                        }))
                      }
                    >
                      <div className="w-full h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded mb-3 flex items-center justify-center">
                        <Layout className="h-8 w-8 text-gray-400" />
                      </div>
                      <h4 className="font-semibold text-gray-800">
                        {template.name}
                      </h4>
                      <p className="text-sm text-gray-700">
                        {template.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-white">
                  Color Themes
                </h3>
                <div className="grid md:grid-cols-4 gap-4">
                  {THEMES.map((theme) => (
                    <div
                      key={theme.id}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-lg ${
                        portfolioData.theme === theme.id
                          ? "border-blue-500 bg-blue-300"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          theme: theme.id,
                        }))
                      }
                    >
                      <div className="flex gap-1 mb-3">
                        {theme.colors.map((color, index) => (
                          <div
                            key={index}
                            className="w-6 h-6 rounded-full"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <h4 className="font-semibold">{theme.name}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Personal Information
              </h2>
              <p className="text-gray-700">
                Tell us about yourself to create your About Me section
              </p>
            </div>

            <div className="max-w-2xl mx-auto space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">
                    Full Name *
                  </label>
                  <Input
                    value={portfolioData.personalInfo.name}
                    onChange={(e) =>
                      setPortfolioData((prev) => ({
                        ...prev,
                        personalInfo: {
                          ...prev.personalInfo,
                          name: e.target.value,
                        },
                      }))
                    }
                    placeholder="John Doe"
                    className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">
                    Email *
                  </label>
                  <Input
                    type="email"
                    value={portfolioData.personalInfo.email}
                    onChange={(e) =>
                      setPortfolioData((prev) => ({
                        ...prev,
                        personalInfo: {
                          ...prev.personalInfo,
                          email: e.target.value,
                        },
                      }))
                    }
                    placeholder="john@example.com"
                    className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-black mb-2">
                  Professional Bio *
                </label>
                <textarea
                  className="w-full p-3 border border-purple-200 focus:border-purple-500 rounded-md resize-none h-24 bg-white text-gray-900"
                  value={portfolioData.personalInfo.bio}
                  onChange={(e) =>
                    setPortfolioData((prev) => ({
                      ...prev,
                      personalInfo: {
                        ...prev.personalInfo,
                        bio: e.target.value,
                      },
                    }))
                  }
                  placeholder="Data scientist with 3+ years of experience in machine learning and predictive analytics. Passionate about turning data into actionable insights..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">
                    Phone
                  </label>
                  <Input
                    value={portfolioData.personalInfo.phone}
                    onChange={(e) =>
                      setPortfolioData((prev) => ({
                        ...prev,
                        personalInfo: {
                          ...prev.personalInfo,
                          phone: e.target.value,
                        },
                      }))
                    }
                    placeholder="+1 (555) 123-4567"
                    className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-800">
                    Location
                  </label>
                  <Input
                    value={portfolioData.personalInfo.location}
                    onChange={(e) =>
                      setPortfolioData((prev) => ({
                        ...prev,
                        personalInfo: {
                          ...prev.personalInfo,
                          location: e.target.value,
                        },
                      }))
                    }
                    placeholder="San Francisco, CA"
                    className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                  />
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Professional Links
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      LinkedIn Profile
                    </label>
                    <Input
                      value={portfolioData.personalInfo.linkedin}
                      onChange={(e) =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          personalInfo: {
                            ...prev.personalInfo,
                            linkedin: e.target.value,
                          },
                        }))
                      }
                      placeholder="https://linkedin.com/in/johndoe"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      GitHub Profile
                    </label>
                    <Input
                      value={portfolioData.personalInfo.github}
                      onChange={(e) =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          personalInfo: {
                            ...prev.personalInfo,
                            github: e.target.value,
                          },
                        }))
                      }
                      placeholder="https://github.com/johndoe"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      Personal Website
                    </label>
                    <Input
                      value={portfolioData.personalInfo.website}
                      onChange={(e) =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          personalInfo: {
                            ...prev.personalInfo,
                            website: e.target.value,
                          },
                        }))
                      }
                      placeholder="https://johndoe.com"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      Twitter
                    </label>
                    <Input
                      value={portfolioData.personalInfo.twitter}
                      onChange={(e) =>
                        setPortfolioData((prev) => ({
                          ...prev,
                          personalInfo: {
                            ...prev.personalInfo,
                            twitter: e.target.value,
                          },
                        }))
                      }
                      placeholder="https://twitter.com/johndoe"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800">
                  Optional Uploads
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      Profile Photo
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors">
                      {portfolioData.personalInfo.photo ? (
                        <img
                          src={portfolioData.personalInfo.photo}
                          alt="Profile"
                          className="w-16 h-16 rounded-full mx-auto mb-2 object-cover"
                        />
                      ) : (
                        <Camera className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      )}
                      <p className="text-sm text-gray-600">
                        {portfolioData.personalInfo.photo
                          ? "Change photo"
                          : "Click to upload photo"}
                      </p>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handlePhotoUpload(file);
                          }
                        }}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => fileInputRef.current?.click()}
                        className="mt-2"
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">
                      Resume (PDF)
                    </label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors text-gray-600">
                      <FileText className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">
                        {portfolioData.personalInfo.resumeFile
                          ? `Uploaded: ${portfolioData.personalInfo.resumeFile.name}`
                          : "Upload your resume"}
                      </p>
                      <input
                        ref={resumeInputRef}
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleResumeUpload(file);
                          }
                        }}
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => resumeInputRef.current?.click()}
                        className="mt-2"
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Add Your Projects
              </h2>
              <p className="text-gray-700">
                Showcase 4-6 of your best data science projects
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Add New Project Form */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Project
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        Project Name *
                      </label>
                      <Input
                        value={currentProject.name}
                        onChange={(e) =>
                          setCurrentProject((prev) => ({
                            ...prev,
                            name: e.target.value,
                          }))
                        }
                        placeholder="LSTM Stock Price Predictor"
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        GitHub Link
                      </label>
                      <Input
                        value={currentProject.githubLink || ""}
                        onChange={(e) =>
                          setCurrentProject((prev) => ({
                            ...prev,
                            githubLink: e.target.value,
                          }))
                        }
                        placeholder="https://github.com/username/project"
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white-800">
                      Project Description *
                    </label>
                    <textarea
                      className="w-full p-3 border border-purple-200 focus:border-purple-500 rounded-md resize-none h-24 bg-white text-gray-900"
                      value={currentProject.description}
                      onChange={(e) =>
                        setCurrentProject((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                      placeholder="Built a deep learning model to predict stock prices using LSTM neural networks. Achieved 85% accuracy on test data and deployed the model using Streamlit..."
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        Google Colab Link
                      </label>
                      <Input
                        value={currentProject.colabLink || ""}
                        onChange={(e) =>
                          setCurrentProject((prev) => ({
                            ...prev,
                            colabLink: e.target.value,
                          }))
                        }
                        placeholder="https://colab.research.google.com/..."
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        Live Demo
                      </label>
                      <Input
                        value={currentProject.liveDemo || ""}
                        onChange={(e) =>
                          setCurrentProject((prev) => ({
                            ...prev,
                            liveDemo: e.target.value,
                          }))
                        }
                        placeholder="https://your-app.streamlit.app"
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white-800">
                      Key Results/Insights
                    </label>
                    <Input
                      value={currentProject.results || ""}
                      onChange={(e) =>
                        setCurrentProject((prev) => ({
                          ...prev,
                          results: e.target.value,
                        }))
                      }
                      placeholder="Achieved 85% accuracy, reduced prediction error by 30%"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white-800">
                      Tools & Technologies
                    </label>
                    <Input
                      placeholder="Python, TensorFlow, Pandas, Matplotlib (comma-separated)"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          const tools = e.currentTarget.value
                            .split(",")
                            .map((t) => t.trim())
                            .filter((t) => t);
                          setCurrentProject((prev) => ({ ...prev, tools }));
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2 mt-2">
                      {currentProject.tools.map((tool, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="flex items-center gap-1"
                        >
                          {tool}
                          <button
                            onClick={() =>
                              setCurrentProject((prev) => ({
                                ...prev,
                                tools: prev.tools.filter((_, i) => i !== index),
                              }))
                            }
                            className="ml-1 hover:text-red-500"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white-800">
                      Keywords/Tags
                    </label>
                    <Input
                      placeholder="Machine Learning, Time Series, Finance (comma-separated)"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          const keywords = e.currentTarget.value
                            .split(",")
                            .map((k) => k.trim())
                            .filter((k) => k);
                          setCurrentProject((prev) => ({ ...prev, keywords }));
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <div className="flex flex-wrap gap-2 mt-2">
                      {currentProject.keywords.map((keyword, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="flex items-center gap-1"
                        >
                          {keyword}
                          <button
                            onClick={() =>
                              setCurrentProject((prev) => ({
                                ...prev,
                                keywords: prev.keywords.filter(
                                  (_, i) => i !== index,
                                ),
                              }))
                            }
                            className="ml-1 hover:text-red-500"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button onClick={addProject} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Project
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Projects */}
              {portfolioData.projects.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Your Projects ({portfolioData.projects.length})
                  </h3>
                  <div className="grid gap-4">
                    {portfolioData.projects.map((project) => (
                      <Card key={project.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="font-semibold text-lg">
                              {project.name}
                            </h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeProject(project.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-muted-foreground mb-3">
                            {project.description}
                          </p>
                          {project.results && (
                            <p className="text-sm mb-3">
                              <strong>Results:</strong> {project.results}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-2 mb-3">
                            {project.tools.map((tool, index) => (
                              <Badge key={index} variant="secondary">
                                {tool}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex gap-4 text-sm">
                            {project.githubLink && (
                              <a
                                href={project.githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline flex items-center gap-1"
                              >
                                <Github className="h-3 w-3" /> GitHub
                              </a>
                            )}
                            {project.colabLink && (
                              <a
                                href={project.colabLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-orange-600 hover:underline flex items-center gap-1"
                              >
                                <ExternalLink className="h-3 w-3" /> Colab
                              </a>
                            )}
                            {project.liveDemo && (
                              <a
                                href={project.liveDemo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-green-600 hover:underline flex items-center gap-1"
                              >
                                <ExternalLink className="h-3 w-3" /> Live Demo
                              </a>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {portfolioData.projects.length >= 5 && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Award className="h-5 w-5 text-green-600" />
                    <span className="font-semibold text-green-800">
                      Portfolio Badge Earned!
                    </span>
                  </div>
                  <p className="text-green-700 text-sm">
                    Congratulations! You've added 5+ projects and earned the
                    "Verified Portfolio" badge.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Build Your Skills Profile
              </h2>
              <p className="text-gray-700">
                Select the technologies and skills you've used across your
                projects
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              {Object.entries(SKILL_CATEGORIES).map(([category, skills]) => (
                <Card key={category}>
                  <CardHeader>
                    <CardTitle className="text-lg">{category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {skills.map((skill) => (
                        <div
                          key={skill}
                          className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                            selectedSkills.includes(skill)
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                          onClick={() => toggleSkill(skill)}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">{skill}</span>
                            {selectedSkills.includes(skill) && (
                              <CheckCircle className="h-4 w-4 text-blue-500" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              <div className="text-center">
                <p className="text-gray-700 mb-4">
                  Selected {selectedSkills.length} skills
                </p>
                <Button
                  onClick={updateSkills}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                >
                  Update Skills Profile
                </Button>
              </div>

              {selectedSkills.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Your Skills Preview</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedSkills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Add Your Certifications
              </h2>
              <p className="text-gray-700">
                Add any professional certifications you have earned
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Add New Certification Form */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Certification
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        Certification Title *
                      </label>
                      <Input
                        value={currentCertification.title}
                        onChange={(e) =>
                          setCurrentCertification((prev) => ({
                            ...prev,
                            title: e.target.value,
                          }))
                        }
                        placeholder="AWS Certified Machine Learning - Specialty"
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-white-800">
                        Issuing Organization *
                      </label>
                      <Input
                        value={currentCertification.issuer}
                        onChange={(e) =>
                          setCurrentCertification((prev) => ({
                            ...prev,
                            issuer: e.target.value,
                          }))
                        }
                        placeholder="Amazon Web Services"
                        className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2 text-white-800">
                      Date Earned
                    </label>
                    <Input
                      value={currentCertification.date}
                      onChange={(e) =>
                        setCurrentCertification((prev) => ({
                          ...prev,
                          date: e.target.value,
                        }))
                      }
                      placeholder="2023"
                      className="bg-white border-purple-200 focus:border-purple-500 text-gray-900"
                    />
                  </div>

                  <Button onClick={addCertification} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Certification
                  </Button>
                </CardContent>
              </Card>

              {/* Existing Certifications */}
              {portfolioData.certifications.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-800">
                    Your Certifications ({portfolioData.certifications.length})
                  </h3>
                  <div className="grid gap-4">
                    {portfolioData.certifications.map((certification) => (
                      <Card key={certification.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h4 className="font-semibold text-lg">
                                {certification.title}
                              </h4>
                              <p className="text-gray-600">
                                {certification.issuer}
                              </p>
                              {certification.date && (
                                <p className="text-sm text-gray-500">
                                  {certification.date}
                                </p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                removeCertification(certification.id)
                              }
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        );

      case 6:
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                Preview & Export
              </h2>
              <p className="text-gray-700">
                Review your portfolio and export it to share with the world
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {/* Portfolio Summary */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Portfolio Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Briefcase className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-600">
                        {portfolioData.projects.length}
                      </div>
                      <div className="text-sm text-gray-600">Projects</div>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <Code className="h-8 w-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-green-600">
                        {portfolioData.skills.length}
                      </div>
                      <div className="text-sm text-gray-600">Skills</div>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <Star className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-purple-600">
                        {portfolioData.projects.length >= 5
                          ? "Verified"
                          : "Standard"}
                      </div>
                      <div className="text-sm text-gray-600">
                        Portfolio Level
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <Button
                  onClick={() => setShowPreview(true)}
                  variant="outline"
                  className="flex items-center gap-2 h-16"
                >
                  <Eye className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Preview</div>
                    <div className="text-xs text-gray-600">
                      See how it looks
                    </div>
                  </div>
                </Button>

                <Button
                  onClick={downloadPortfolio}
                  className="flex items-center gap-2 h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                >
                  <Download className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Download HTML</div>
                    <div className="text-xs opacity-90">Ready to host</div>
                  </div>
                </Button>

                <Button
                  onClick={sharePortfolio}
                  variant="outline"
                  className="flex items-center gap-2 h-16"
                >
                  <Share2 className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Share</div>
                    <div className="text-xs text-gray-600">Copy link</div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="flex items-center gap-2 h-16"
                >
                  <Github className="h-5 w-5" />
                  <div className="text-left">
                    <div className="font-semibold">Export to GitHub</div>
                    <div className="text-xs text-gray-600">Coming soon</div>
                  </div>
                </Button>
              </div>

              {/* Bonus Features */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5" />
                      AI Portfolio Review
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">
                      Get AI-powered feedback on your portfolio content,
                      structure, and presentation.
                    </p>
                    <Button variant="outline" className="w-full">
                      Coming Soon
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Peer Review
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4">
                      Connect with other data scientists for portfolio feedback
                      and networking.
                    </p>
                    <Button variant="outline" className="w-full">
                      Coming Soon
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {portfolioData.projects.length >= 5 && (
                <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                  <CardContent className="p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <BadgeIcon className="h-6 w-6 text-amber-600" />
                      <span className="text-xl font-bold text-amber-800">
                        Verified Portfolio Badge
                      </span>
                    </div>
                    <p className="text-amber-700 mb-4">
                      Your portfolio meets professional standards with 5+
                      projects. This badge will be displayed on your portfolio.
                    </p>
                    <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full">
                      <Award className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-semibold text-amber-800">
                        VERIFIED DATA SCIENTIST
                      </span>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-green-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="morphing-blob absolute -top-40 -right-40 w-80 h-80 opacity-30 animate-float"></div>
        <div
          className="morphing-blob absolute -bottom-40 -left-40 w-96 h-96 opacity-20 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-matrix-500/20 to-cyber-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Back Button */}
      <div className="absolute top-4 left-4 z-20">
        <Button
          onClick={() => window.history.back()}
          variant="outline"
          size="sm"
          className="flex items-center gap-2 glass-effect border-white/20 text-white hover:bg-white/10 transition-all duration-300"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Button>
      </div>

      {/* Progress Bar */}
      <div className="glass-effect border-b border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-display font-bold gradient-text">
              ^------- DATAWRLD LABS - Portfolio Builder
            </h1>
            <div className="text-sm text-white/70 font-medium">
              Step {currentStep + 1} of {steps.length}------
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <div key={index} className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                      isActive
                        ? "border-matrix-400 bg-matrix-500 text-white shadow-lg shadow-matrix-500/50 animate-glow-pulse"
                        : isCompleted
                          ? "border-cyber-400 bg-cyber-500 text-white shadow-lg shadow-cyber-500/50"
                          : "border-white/30 text-white/50 hover:border-white/50"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5" />
                    ) : (
                      <Icon className="h-5 w-5" />
                    )}
                  </div>
                  <div className="ml-2 hidden md:block">
                    <div
                      className={`text-sm font-medium transition-colors duration-300 ${
                        isActive
                          ? "text-matrix-300"
                          : isCompleted
                            ? "text-cyber-300"
                            : "text-white/60"
                      }`}
                    >
                      {step.title}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`w-8 h-0.5 mx-4 transition-colors duration-300 ${
                        isCompleted ? "bg-cyber-400" : "bg-white/20"
                      }`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="max-w-6xl mx-auto">{renderStep()}</div>
      </div>

      {/* Navigation */}
      <div className="glass-effect border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="flex items-center gap-2 glass-effect border-white/20 text-white hover:bg-white/10 disabled:opacity-50 transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="text-sm text-white/70 font-medium">
              {currentStep + 1} of {steps.length} steps completed
            </div>

            <Button
              onClick={() =>
                setCurrentStep(Math.min(steps.length - 1, currentStep + 1))
              }
              disabled={currentStep === steps.length - 1}
              className="flex items-center gap-2 bg-gradient-to-r from-matrix-600 to-cyber-600 text-white hover:from-matrix-700 hover:to-cyber-700 shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50"
            >
              Next
              <ArrowRight className="h-4 w-9" />
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowPreview(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b flex justify-between items-center">
                <h3 className="text-xl font-bold">Portfolio Preview</h3>
                <Button variant="ghost" onClick={() => setShowPreview(false)}>
                  ×
                </Button>
              </div>
              <div className="p-6">
                <div
                  className="prose max-w-none"
                  dangerouslySetInnerHTML={{ __html: generatePortfolioHTML() }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PortfolioBuilder;
