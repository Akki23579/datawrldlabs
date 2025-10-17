import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const HowLinearRegressionWorksArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What does linear regression try to find?",
      options: [
        "The best curved line through data points",
        "The best straight line through data points",
        "The average of all data points",
        "The most common value in the data",
      ],
      correctAnswer: 1,
      explanation:
        "Linear regression finds the best straight line that fits through the data points, minimizing the distance between the line and the actual data points.",
    },
    {
      question: "In the equation y = mx + b, what does 'm' represent?",
      options: [
        "The y-intercept",
        "The slope of the line",
        "The error in prediction",
        "The number of data points",
      ],
      correctAnswer: 1,
      explanation:
        "In linear regression, 'm' (or often called the coefficient) represents the slope of the line, showing how much y changes when x increases by 1.",
    },
    {
      question: "What is the main goal of linear regression?",
      options: [
        "To classify data into categories",
        "To predict continuous numerical values",
        "To find clusters in data",
        "To reduce the size of data",
      ],
      correctAnswer: 1,
      explanation:
        "Linear regression is used to predict continuous numerical values, like predicting house prices, temperatures, or sales figures.",
    },
    {
      question:
        "What does it mean when we say linear regression 'minimizes error'?",
      options: [
        "It removes all mistakes from the data",
        "It finds the line that makes the smallest total prediction errors",
        "It only uses perfect data points",
        "It eliminates outliers from the dataset",
      ],
      correctAnswer: 1,
      explanation:
        "Linear regression finds the line that minimizes the sum of squared differences between predicted and actual values, giving us the best possible predictions.",
    },
    {
      question: "Which is a good example of when to use linear regression?",
      options: [
        "Determining if an email is spam or not",
        "Predicting a person's height based on their age",
        "Grouping customers by shopping habits",
        "Recognizing faces in photos",
      ],
      correctAnswer: 1,
      explanation:
        "Predicting height based on age is a good example because both are continuous numbers and there's likely a linear relationship between them.",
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
                How Linear Regression Works Quiz
              </h2>
              <Badge variant="outline">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-600 h-2 rounded-full transition-all duration-300"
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
                        ? "border-orange-500 bg-orange-50 dark:bg-orange-950"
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
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                How Linear Regression Works
              </h1>
              <div className="flex gap-2">
                <Badge>Beginner</Badge>
                <Badge>Regression</Badge>
                <Badge>Algorithms</Badge>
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
              Linear regression is one of the simplest and most widely used
              machine learning algorithms. Despite its simplicity, it's
              incredibly powerful and forms the foundation for understanding
              more complex algorithms. Think of it as learning to walk before
              you run in the world of machine learning!
            </p>
          </div>

          <h2>What is Linear Regression?</h2>
          <p>
            Linear regression is a method for predicting a number based on other
            numbers. It works by finding the best straight line that fits
            through your data points. This line can then be used to make
            predictions about new data.
          </p>

          <p>
            Imagine you're trying to predict house prices based on their size.
            If you plot house sizes on the x-axis and prices on the y-axis,
            linear regression finds the straight line that best represents the
            relationship between size and price.
          </p>

          <h2>The Simple Math Behind It</h2>
          <p>
            Remember the equation for a straight line from school? It's y = mx +
            b, where:
          </p>
          <p>
            • <strong>y</strong> is what we want to predict (like house price)
          </p>
          <p>
            • <strong>x</strong> is what we know (like house size)
          </p>
          <p>
            • <strong>m</strong> is the slope (how much y changes when x
            increases by 1)
          </p>
          <p>
            • <strong>b</strong> is the y-intercept (the value of y when x is 0)
          </p>

          <p>
            Linear regression's job is to find the best values for m and b that
            make the most accurate predictions.
          </p>

          <h2>How Does It Find the Best Line?</h2>
          <p>
            The algorithm tries different lines and measures how far off each
            line's predictions are from the actual values. It then picks the
            line that minimizes these errors. This process is called "minimizing
            the sum of squared errors."
          </p>

          <p>
            Think of it like this: if you drew a line through scattered dots on
            a graph, some dots would be above the line and some below. Linear
            regression finds the line where the total distance from all dots to
            the line is as small as possible.
          </p>

          <h2>Real-World Examples</h2>
          <p>
            <strong>Predicting Sales:</strong> A company might use linear
            regression to predict monthly sales based on advertising spending.
            More advertising usually leads to more sales, and linear regression
            can quantify this relationship.
          </p>

          <p>
            <strong>Temperature Forecasting:</strong> Weather services use
            linear regression to predict tomorrow's temperature based on today's
            conditions, humidity, and other factors.
          </p>

          <p>
            <strong>Medical Applications:</strong> Doctors might use it to
            predict a patient's blood pressure based on their age, weight, and
            exercise habits.
          </p>

          <h2>When Does Linear Regression Work Well?</h2>
          <p>Linear regression works best when:</p>
          <p>
            • There's a roughly straight-line relationship between your input
            and output
          </p>
          <p>• You want to predict continuous numbers (not categories)</p>
          <p>• Your data doesn't have too many outliers (extreme values)</p>
          <p>• The relationship between variables is relatively stable</p>

          <h2>Limitations to Keep in Mind</h2>
          <p>
            Linear regression assumes the relationship between variables is
            linear (a straight line). If the real relationship is curved or more
            complex, linear regression might not give good predictions.
          </p>

          <p>
            For example, if you're trying to predict how happy people are based
            on their income, the relationship might not be linear. Very poor
            people might become much happier with small income increases, but
            very rich people might not become much happier with the same
            increases.
          </p>

          <h2>Multiple Linear Regression</h2>
          <p>
            You can also use multiple factors to make predictions. Instead of
            just using house size to predict price, you might also include the
            number of bedrooms, age of the house, and neighborhood quality. This
            is called multiple linear regression, and the equation becomes:
          </p>

          <p>
            Price = (Size × m1) + (Bedrooms × m2) + (Age × m3) + (Neighborhood ×
            m4) + b
          </p>

          <h2>Getting Started</h2>
          <p>
            Linear regression is an excellent starting point for learning
            machine learning because:
          </p>
          <p>• It's easy to understand and interpret</p>
          <p>• It runs quickly on most computers</p>
          <p>
            • It often provides a good baseline for comparison with more complex
            methods
          </p>
          <p>• The results are explainable to non-technical people</p>

          <p>
            Many data scientists start with linear regression when approaching a
            new problem, then move to more complex methods if needed. Sometimes,
            the simple approach works just as well as complicated alternatives!
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of linear regression? Take our
              quiz to see how well you've grasped these fundamental concepts!
            </p>
            <Button
              onClick={() => setQuizStarted(true)}
              className="bg-gradient-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600"
            >
              Start Quiz
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default HowLinearRegressionWorksArticle;
