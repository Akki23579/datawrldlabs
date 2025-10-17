import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GitBranch, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const SupervisedVsUnsupervisedLearningArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question:
        "What is the main difference between supervised and unsupervised learning?",
      options: [
        "Supervised learning uses more data",
        "Supervised learning has labeled examples, unsupervised learning doesn't",
        "Unsupervised learning is faster",
        "Supervised learning only works with numbers",
      ],
      correctAnswer: 1,
      explanation:
        "Supervised learning uses labeled data (input-output pairs) to learn, while unsupervised learning finds patterns in data without labels.",
    },
    {
      question: "Which of these is an example of supervised learning?",
      options: [
        "Grouping customers by shopping behavior",
        "Predicting house prices based on size and location",
        "Finding topics in news articles",
        "Detecting unusual network activity",
      ],
      correctAnswer: 1,
      explanation:
        "Predicting house prices is supervised learning because you have examples of houses with their known prices to learn from.",
    },
    {
      question: "What is classification in supervised learning?",
      options: [
        "Predicting continuous numbers",
        "Predicting categories or classes",
        "Finding hidden patterns",
        "Grouping similar data points",
      ],
      correctAnswer: 1,
      explanation:
        "Classification predicts categories or classes, like determining if an email is spam or not spam.",
    },
    {
      question: "Which is an example of unsupervised learning?",
      options: [
        "Email spam detection",
        "Stock price prediction",
        "Customer segmentation",
        "Medical diagnosis",
      ],
      correctAnswer: 2,
      explanation:
        "Customer segmentation groups customers by similar characteristics without predefined labels, making it unsupervised learning.",
    },
    {
      question: "What is regression in supervised learning?",
      options: [
        "Predicting categories",
        "Predicting continuous numerical values",
        "Finding clusters in data",
        "Reducing data dimensions",
      ],
      correctAnswer: 1,
      explanation:
        "Regression predicts continuous numerical values, like predicting a person's salary or a house's price.",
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
                Supervised vs Unsupervised Learning Quiz
              </h2>
              <Badge variant="outline">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-green-600 h-2 rounded-full transition-all duration-300"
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
                        ? "border-green-500 bg-green-50 dark:bg-green-950"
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
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl flex items-center justify-center">
              <GitBranch className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                Supervised vs Unsupervised Learning
              </h1>
              <div className="flex gap-2">
                <Badge>Beginner</Badge>
                <Badge>Learning Types</Badge>
                <Badge>Fundamentals</Badge>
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
              Machine learning can be divided into different types based on how
              the computer learns. The two main types are supervised learning
              and unsupervised learning. Understanding the difference between
              these is crucial for knowing which approach to use for different
              problems.
            </p>
          </div>

          <h2>Supervised Learning: Learning with a Teacher</h2>
          <p>
            Supervised learning is like learning with a teacher who provides you
            with both questions and answers. The computer is given examples that
            include both the input (the question) and the correct output (the
            answer). It learns by studying these examples and then tries to
            predict the correct answer for new questions.
          </p>

          <p>
            For example, if you want to teach a computer to recognize cats in
            photos, you would show it thousands of photos labeled as either
            "cat" or "not cat." The computer learns the patterns that
            distinguish cats from other objects and can then identify cats in
            new, unlabeled photos.
          </p>

          <h3>Two Types of Supervised Learning</h3>
          <p>
            <strong>Classification:</strong> This predicts categories or
            classes. Examples include:
          </p>
          <p>• Email spam detection (spam or not spam)</p>
          <p>• Medical diagnosis (disease or no disease)</p>
          <p>• Image recognition (cat, dog, bird, etc.)</p>

          <p>
            <strong>Regression:</strong> This predicts continuous numerical
            values. Examples include:
          </p>
          <p>• Predicting house prices based on size and location</p>
          <p>• Forecasting stock prices</p>
          <p>
            • Estimating a person's salary based on experience and education
          </p>

          <h2>Unsupervised Learning: Learning without a Teacher</h2>
          <p>
            Unsupervised learning is like exploring a new city without a guide.
            The computer is given data but no correct answers. Instead, it tries
            to find hidden patterns, structures, or relationships in the data on
            its own.
          </p>

          <p>
            For example, if you give a computer data about customer purchases
            without telling it what to look for, it might discover that
            customers naturally fall into groups: budget shoppers, luxury
            buyers, and occasional purchasers. The computer found these patterns
            without being told they existed.
          </p>

          <h3>Common Types of Unsupervised Learning</h3>
          <p>
            <strong>Clustering:</strong> Grouping similar data points together.
            Examples include:
          </p>
          <p>• Customer segmentation for marketing</p>
          <p>• Organizing genes by similar functions</p>
          <p>• Grouping news articles by topic</p>

          <p>
            <strong>Association:</strong> Finding relationships between
            different items. Examples include:
          </p>
          <p>
            • "People who buy bread also buy butter" (market basket analysis)
          </p>
          <p>• Recommending products based on what others bought</p>

          <h2>Key Differences</h2>
          <p>
            <strong>Data Requirements:</strong>
          </p>
          <p>
            • Supervised learning needs labeled data (input + correct output)
          </p>
          <p>
            • Unsupervised learning only needs input data (no labels required)
          </p>

          <p>
            <strong>Goals:</strong>
          </p>
          <p>• Supervised learning aims to make accurate predictions</p>
          <p>• Unsupervised learning aims to discover hidden patterns</p>

          <p>
            <strong>Evaluation:</strong>
          </p>
          <p>
            • Supervised learning can be easily evaluated (compare predictions
            to known answers)
          </p>
          <p>
            • Unsupervised learning is harder to evaluate (no "correct" answer
            to compare against)
          </p>

          <h2>When to Use Each Type</h2>
          <p>
            <strong>Use Supervised Learning when:</strong>
          </p>
          <p>• You have labeled data available</p>
          <p>• You want to make predictions about new data</p>
          <p>• You have a specific target you want to predict</p>

          <p>
            <strong>Use Unsupervised Learning when:</strong>
          </p>
          <p>• You don't have labeled data</p>
          <p>• You want to explore and understand your data better</p>
          <p>• You're looking for hidden patterns or structures</p>

          <h2>Real-World Applications</h2>
          <p>
            Many successful applications combine both approaches. For example,
            Netflix uses unsupervised learning to group movies by genre and
            themes, then uses supervised learning to predict which movies you'll
            enjoy based on your viewing history.
          </p>

          <p>
            Understanding these two fundamental approaches will help you choose
            the right method for your specific problem and set appropriate
            expectations for what each can achieve.
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of supervised vs unsupervised
              learning? Take our quiz to see how well you can distinguish
              between these two important approaches!
            </p>
            <Button
              onClick={() => setQuizStarted(true)}
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white hover:from-green-600 hover:to-blue-600"
            >
              Start Quiz
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default SupervisedVsUnsupervisedLearningArticle;
