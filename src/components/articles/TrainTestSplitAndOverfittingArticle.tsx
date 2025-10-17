import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Split, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const TrainTestSplitAndOverfittingArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "Why do we split data into training and testing sets?",
      options: [
        "To make the algorithm run faster",
        "To test how well the model performs on unseen data",
        "To reduce the amount of data we need",
        "To make the data easier to understand",
      ],
      correctAnswer: 1,
      explanation:
        "We split data to test how well our model performs on new, unseen data. This helps us understand if the model will work well in real-world situations.",
    },
    {
      question: "What is a typical split ratio for training and testing data?",
      options: [
        "50% training, 50% testing",
        "80% training, 20% testing",
        "90% training, 10% testing",
        "60% training, 40% testing",
      ],
      correctAnswer: 1,
      explanation:
        "A common split is 80% for training and 20% for testing. This gives the model enough data to learn from while reserving sufficient data for reliable testing.",
    },
    {
      question: "What is overfitting?",
      options: [
        "When a model is too simple",
        "When a model memorizes training data but performs poorly on new data",
        "When a model runs too slowly",
        "When a model uses too much memory",
      ],
      correctAnswer: 1,
      explanation:
        "Overfitting occurs when a model learns the training data too well, including noise and specific details, making it perform poorly on new, unseen data.",
    },
    {
      question: "How can you tell if your model is overfitting?",
      options: [
        "Training accuracy is much higher than testing accuracy",
        "The model runs very slowly",
        "Training accuracy is very low",
        "The model uses too much data",
      ],
      correctAnswer: 0,
      explanation:
        "A large gap between training and testing accuracy indicates overfitting - the model performs well on training data but poorly on new data.",
    },
    {
      question: "Which is a good way to prevent overfitting?",
      options: [
        "Use more complex models",
        "Use all available data for training",
        "Use simpler models or get more training data",
        "Always use the same train-test split",
      ],
      correctAnswer: 2,
      explanation:
        "Using simpler models or getting more training data helps prevent overfitting by reducing the model's ability to memorize specific details.",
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
                Train/Test Split and Overfitting Quiz
              </h2>
              <Badge variant="outline">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </Badge>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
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
                        ? "border-purple-500 bg-purple-50 dark:bg-purple-950"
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
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <Split className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                Train/Test Split and Overfitting
              </h1>
              <div className="flex gap-2">
                <Badge>Beginner</Badge>
                <Badge>Validation</Badge>
                <Badge>Model Evaluation</Badge>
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
              One of the most important concepts in machine learning is properly
              evaluating how well your model will perform in the real world.
              This involves understanding train/test splits and avoiding a
              common problem called overfitting. These concepts are crucial for
              building models that actually work when deployed.
            </p>
          </div>

          <h2>What is Train/Test Split?</h2>
          <p>
            Imagine you're studying for an exam. You practice with some
            problems, then take a different set of problems on the actual test.
            If you only practiced with the exact same problems that appeared on
            the test, you wouldn't really know if you understood the material or
            just memorized the answers.
          </p>

          <p>
            Train/test split works the same way in machine learning. We divide
            our data into two parts:
          </p>
          <p>
            • <strong>Training Set:</strong> The data we use to teach our model
            (like practice problems)
          </p>
          <p>
            • <strong>Test Set:</strong> The data we use to evaluate how well
            our model learned (like the actual exam)
          </p>

          <h2>Why Do We Need This Split?</h2>
          <p>
            If we used all our data to train the model and then tested it on the
            same data, we'd get overly optimistic results. The model would
            appear to perform perfectly, but we wouldn't know how it would
            handle new, unseen data in real-world situations.
          </p>

          <p>
            By keeping some data separate for testing, we get an honest
            assessment of how well our model will perform on new data it has
            never seen before.
          </p>

          <h2>Common Split Ratios</h2>
          <p>The most common approach is to use:</p>
          <p>
            • <strong>80% for training:</strong> Gives the model plenty of data
            to learn from
          </p>
          <p>
            • <strong>20% for testing:</strong> Provides enough data for
            reliable evaluation
          </p>

          <p>
            Sometimes you might see 70/30 or 90/10 splits, depending on how much
            data you have. If you have very little data, you might use more for
            training. If you have lots of data, you can afford to set aside more
            for testing.
          </p>

          <h2>What is Overfitting?</h2>
          <p>
            Overfitting is like a student who memorizes practice problems
            word-for-word but can't solve similar problems with slight
            variations. The student appears to know the material perfectly
            during practice but fails when faced with new questions.
          </p>

          <p>
            In machine learning, overfitting happens when a model learns the
            training data too well, including all the noise and specific details
            that don't apply to new data. The model becomes too specialized to
            the training examples and loses its ability to generalize.
          </p>

          <h2>Signs of Overfitting</h2>
          <p>
            The main warning sign is a large gap between training and testing
            performance:
          </p>
          <p>
            • <strong>Training accuracy:</strong> 95% (model performs great on
            training data)
          </p>
          <p>
            • <strong>Testing accuracy:</strong> 70% (model performs poorly on
            new data)
          </p>

          <p>
            This gap indicates that the model memorized the training data rather
            than learning general patterns that apply to new situations.
          </p>

          <h2>Real-World Example</h2>
          <p>
            Let's say you're building a model to predict if emails are spam. You
            have 1,000 emails total:
          </p>
          <p>• Use 800 emails (80%) to train your model</p>
          <p>• Keep 200 emails (20%) hidden for testing</p>

          <p>
            After training, your model gets 98% accuracy on the training emails
            but only 75% on the test emails. This suggests overfitting - the
            model learned specific details about the training emails that don't
            apply to new emails.
          </p>

          <h2>How to Prevent Overfitting</h2>
          <p>
            <strong>Use Simpler Models:</strong> Complex models are more likely
            to memorize training data. Start with simple models and only add
            complexity if needed.
          </p>

          <p>
            <strong>Get More Data:</strong> More training data makes it harder
            for the model to memorize everything and forces it to learn general
            patterns.
          </p>

          <p>
            <strong>Cross-Validation:</strong> Instead of one train/test split,
            use multiple splits to get a more reliable estimate of performance.
          </p>

          <p>
            <strong>Early Stopping:</strong> Stop training when performance on a
            validation set starts to decrease, even if training performance is
            still improving.
          </p>

          <h2>The Validation Set</h2>
          <p>Sometimes we use a three-way split:</p>
          <p>
            • <strong>Training Set (60%):</strong> For teaching the model
          </p>
          <p>
            • <strong>Validation Set (20%):</strong> For tuning the model and
            detecting overfitting
          </p>
          <p>
            • <strong>Test Set (20%):</strong> For final, unbiased evaluation
          </p>

          <p>
            The validation set acts like practice tests during studying - it
            helps you adjust your approach before the final exam (test set).
          </p>

          <h2>Best Practices</h2>
          <p>
            • <strong>Random Splitting:</strong> Randomly assign data points to
            training and testing to avoid bias
          </p>
          <p>
            • <strong>Stratified Splitting:</strong> For classification
            problems, ensure each set has similar proportions of each class
          </p>
          <p>
            • <strong>Time-Based Splitting:</strong> For time series data, use
            older data for training and newer data for testing
          </p>
          <p>
            • <strong>Never Peek:</strong> Don't look at test set results until
            you're completely done with model development
          </p>

          <h2>Key Takeaways</h2>
          <p>
            Train/test split and understanding overfitting are fundamental to
            building reliable machine learning models. Always evaluate your
            models on data they haven't seen during training, and be suspicious
            if there's a large gap between training and testing performance.
          </p>

          <p>
            Remember: the goal isn't to get perfect performance on training
            data, but to build models that work well on new, real-world data!
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of train/test splits and
              overfitting? Take our quiz to see how well you've grasped these
              crucial concepts!
            </p>
            <Button
              onClick={() => setQuizStarted(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            >
              Start Quiz
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
};

export default TrainTestSplitAndOverfittingArticle;
