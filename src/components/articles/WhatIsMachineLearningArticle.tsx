import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const WhatIsMachineLearningArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What is machine learning?",
      options: [
        "A way for computers to learn without being explicitly programmed",
        "A type of computer hardware",
        "A programming language",
        "A database management system",
      ],
      correctAnswer: 0,
      explanation:
        "Machine learning is a method where computers learn patterns from data without being explicitly programmed for each specific task.",
    },
    {
      question:
        "Which of these is NOT a common application of machine learning?",
      options: [
        "Email spam detection",
        "Movie recommendations on Netflix",
        "Basic calculator operations",
        "Voice recognition in smartphones",
      ],
      correctAnswer: 2,
      explanation:
        "Basic calculator operations use simple arithmetic and don't require machine learning. The other examples all use ML to learn patterns and make predictions.",
    },
    {
      question: "What does machine learning need to work effectively?",
      options: [
        "Only powerful computers",
        "Data to learn from",
        "Internet connection",
        "Special keyboards",
      ],
      correctAnswer: 1,
      explanation:
        "Machine learning algorithms need data to learn patterns from. Without data, there's nothing for the algorithm to learn.",
    },
    {
      question:
        "How is machine learning different from traditional programming?",
      options: [
        "It uses different computers",
        "It's faster to execute",
        "It learns patterns from data instead of following pre-written rules",
        "It only works on mobile phones",
      ],
      correctAnswer: 2,
      explanation:
        "Traditional programming follows explicit rules written by programmers, while ML discovers patterns in data and makes decisions based on those patterns.",
    },
    {
      question: "What is an algorithm in machine learning?",
      options: [
        "A type of computer",
        "A set of rules or instructions for learning from data",
        "A programming language",
        "A database",
      ],
      correctAnswer: 1,
      explanation:
        "An algorithm is a set of mathematical rules and instructions that tells the computer how to learn patterns from data.",
    },
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers, selectedAnswer];
      setAnswers(newAnswers);

      if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
        setScore(score + 1);
      }

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizStarted(false);
    setAnswers([]);
  };

  if (quizStarted && !showResult) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Button
              variant="ghost"
              onClick={() => setQuizStarted(false)}
              className="mb-4"
            >
              <ArrowLeft className="h-4 w-4 mr-2" /> Back to Article
            </Button>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">
                What is Machine Learning? Quiz
              </h2>
              <Badge variant="outline">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">
                {quizQuestions[currentQuestion].question}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {quizQuestions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 text-left rounded-lg border transition-all ${
                      selectedAnswer === index
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                    }`}
                  >
                    <span className="font-medium mr-3">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <Button
                  onClick={handleNextQuestion}
                  disabled={selectedAnswer === null}
                  className="px-8"
                >
                  {currentQuestion === quizQuestions.length - 1
                    ? "Finish Quiz"
                    : "Next Question"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader className="text-center">
              <CardTitle className="text-3xl mb-4">Quiz Complete!</CardTitle>
              <div className="text-6xl mb-4">
                {score >= 4 ? "🎉" : score >= 3 ? "👍" : "📚"}
              </div>
              <div className="text-2xl font-bold">
                Your Score: {score}/{quizQuestions.length}
              </div>
              <div className="text-lg text-muted-foreground">
                {score >= 4
                  ? "Excellent work!"
                  : score >= 3
                    ? "Good job!"
                    : "Keep studying!"}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quizQuestions.map((question, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      {answers[index] === question.correctAnswer ? (
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium mb-2">{question.question}</p>
                        <p className="text-sm text-muted-foreground mb-2">
                          Your answer: {question.options[answers[index]]}
                        </p>
                        {answers[index] !== question.correctAnswer && (
                          <p className="text-sm text-green-600 mb-2">
                            Correct answer:{" "}
                            {question.options[question.correctAnswer]}
                          </p>
                        )}
                        <p className="text-sm text-gray-600">
                          {question.explanation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-4 justify-center">
                <Button onClick={resetQuiz} variant="outline">
                  Retake Quiz
                </Button>
                <Button onClick={() => navigate("/")}>Back to Home</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-teal-900 to-green-950 relative overflow-hidden">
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
      <div className="max-w-4xl mx-auto p-8 relative z-10">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Button>

        <motion.article
          className="prose prose-lg max-w-none dark:prose-invert space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                What is Machine Learning?
              </h1>
              <div className="flex gap-2">
                <Badge>Beginner</Badge>
                <Badge>Fundamentals</Badge>
                <Badge>Introduction</Badge>
              </div>
            </div>
          </div>

          <div className="bg-matrix-50 dark:bg-matrix-950/20 p-6 rounded-lg mb-8">
            <p className="text-lg font-medium text-matrix-800 dark:text-matrix-200 mb-2">
              📚 Beginner-Friendly Guide
            </p>
            <p className="text-matrix-700 dark:text-matrix-300">
              Estimated reading time: 3-4 minutes | Difficulty: Beginner
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Introduction</h2>
            <p className="text-lg leading-relaxed mb-8">
              Machine learning might sound complicated, but it's actually
              something you encounter every day! When Netflix recommends a movie
              you might like, when your email automatically filters out spam, or
              when your phone recognizes your voice - that's all machine
              learning at work.
            </p>
          </div>

          <h2>What Exactly is Machine Learning?</h2>
          <p>
            Machine learning is a way of teaching computers to learn patterns
            and make decisions from data, without having to program every single
            rule manually. Instead of telling a computer exactly what to do in
            every situation, we show it lots of examples and let it figure out
            the patterns on its own.
          </p>

          <p>
            Think of it like teaching a child to recognize animals. Instead of
            describing every detail of what makes a cat a cat, you show them
            hundreds of pictures of cats and dogs. Eventually, they learn to
            tell the difference on their own. Machine learning works similarly -
            we feed computers lots of data, and they learn to recognize patterns
            and make predictions.
          </p>

          <h2>How is it Different from Regular Programming?</h2>
          <p>
            In traditional programming, a programmer writes specific
            instructions for every situation. For example, to create a
            calculator, you'd write code that says "when someone clicks +, add
            the two numbers together."
          </p>

          <p>
            With machine learning, instead of writing all the rules, you provide
            examples of inputs and outputs. The computer then learns the
            relationship between them. This is especially useful for complex
            tasks where writing all the rules would be impossible or very
            difficult.
          </p>

          <h2>Real-World Examples You Use Every Day</h2>
          <p>
            <strong>Email Spam Detection:</strong> Your email provider has seen
            millions of spam emails and learned to recognize patterns that
            indicate spam, like certain words or sender characteristics.
          </p>

          <p>
            <strong>Recommendation Systems:</strong> When Amazon suggests
            products or Spotify creates playlists for you, they're using machine
            learning to analyze your past behavior and find patterns in what you
            might like.
          </p>

          <p>
            <strong>Voice Assistants:</strong> When you talk to Siri or Alexa,
            machine learning helps convert your speech to text and understand
            what you're asking for.
          </p>

          <p>
            <strong>Photo Tagging:</strong> Social media platforms can
            automatically identify people in your photos because they've learned
            to recognize faces from millions of examples.
          </p>

          <h2>The Basic Process</h2>
          <p>Machine learning typically follows these steps:</p>
          <p>
            1. <strong>Collect Data:</strong> Gather lots of examples of what
            you want to learn about
          </p>
          <p>
            2. <strong>Train the Model:</strong> Show the computer these
            examples so it can learn patterns
          </p>
          <p>
            3. <strong>Test the Model:</strong> See how well it performs on new,
            unseen data
          </p>
          <p>
            4. <strong>Use the Model:</strong> Apply it to make predictions or
            decisions on new data
          </p>

          <h2>Why is Machine Learning Important?</h2>
          <p>
            Machine learning is powerful because it can handle complex problems
            that would be very difficult to solve with traditional programming.
            It can find patterns in huge amounts of data that humans might miss,
            and it can adapt and improve as it sees more examples.
          </p>

          <p>
            This makes it perfect for tasks like medical diagnosis, financial
            fraud detection, autonomous driving, and many other applications
            that are transforming our world.
          </p>

          <h2>Getting Started</h2>
          <p>
            The best way to understand machine learning is to start with simple
            examples and gradually work your way up to more complex problems.
            Don't worry about understanding all the math right away - focus on
            understanding the concepts and how they apply to real problems.
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of machine learning basics? Take
              our quiz to see how well you've grasped these fundamental
              concepts!
            </p>
            <Button
              onClick={() => setQuizStarted(true)}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600"
            >
              Start Quiz
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default WhatIsMachineLearningArticle;
