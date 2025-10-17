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

const NeuralNetworksArticle = () => {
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
        "What is the primary inspiration behind artificial neural networks?",
      options: [
        "Computer processors",
        "Biological neural networks in the brain",
        "Mathematical equations",
        "Statistical models",
      ],
      correctAnswer: 1,
      explanation:
        "Neural networks are inspired by the structure and function of biological neural networks found in animal brains.",
    },
    {
      question:
        "What is the role of an activation function in a neural network?",
      options: [
        "To store data",
        "To introduce non-linearity and determine neuron output",
        "To connect layers",
        "To initialize weights",
      ],
      correctAnswer: 1,
      explanation:
        "Activation functions introduce non-linearity into the network and determine whether a neuron should be activated based on its input.",
    },
    {
      question: "What is backpropagation?",
      options: [
        "A method to initialize weights",
        "A technique to reduce overfitting",
        "An algorithm for training neural networks by propagating errors backward",
        "A way to add more layers",
      ],
      correctAnswer: 2,
      explanation:
        "Backpropagation is the fundamental algorithm used to train neural networks by calculating gradients and updating weights based on the error.",
    },
    {
      question:
        "What distinguishes deep learning from traditional neural networks?",
      options: [
        "Use of different activation functions",
        "Multiple hidden layers (typically 3 or more)",
        "Different optimization algorithms",
        "Larger datasets only",
      ],
      correctAnswer: 1,
      explanation:
        "Deep learning refers to neural networks with multiple hidden layers, allowing them to learn complex hierarchical representations.",
    },
    {
      question: "What is the vanishing gradient problem?",
      options: [
        "When gradients become too large",
        "When gradients become very small in deep networks, making training difficult",
        "When the network overfits",
        "When activation functions fail",
      ],
      correctAnswer: 1,
      explanation:
        "The vanishing gradient problem occurs when gradients become exponentially small as they propagate backward through deep networks, making it difficult to train early layers.",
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
              <h2 className="text-2xl font-bold">Neural Networks Quiz</h2>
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
                Understanding Neural Networks: A Comprehensive Guide
              </h1>
              <div className="flex gap-2">
                <Badge>Machine Learning</Badge>
                <Badge>Deep Learning</Badge>
                <Badge>AI Fundamentals</Badge>
              </div>
            </div>
          </div>

          <div className="bg-[#6A5ACD] dark:bg-[#6A5ACD]/20 p-6 rounded-lg mb-8">
            <p className="text-lg font-medium text-matrix-800 dark:text-matrix-200 mb-2">
              📚 Authored by Sripad Saraf & Akshith Aripirala
            </p>
            <p className="text-matrix-700 dark:text-matrix-300">
              Estimated reading time: 15-20 minutes | Difficulty: Intermediate
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Introduction</h2>
            <p className="text-lg leading-relaxed mb-6">
              Neural networks represent one of the most significant
              breakthroughs in artificial intelligence and machine learning.
              These computational models, inspired by the intricate workings of
              biological neural networks in animal brains, have revolutionized
              how we approach complex problems in pattern recognition, natural
              language processing, computer vision, and countless other domains.
            </p>

            <p className="text-lg leading-relaxed mb-8">
              At their core, neural networks are mathematical models designed to
              recognize patterns and make predictions by learning from data.
              They consist of interconnected nodes (neurons) organized in
              layers, where each connection has an associated weight that
              determines the strength of the signal passed between neurons. This
              seemingly simple structure can give rise to remarkably
              sophisticated behavior when scaled up and properly trained.
            </p>
          </div>

          <h2>Historical Context and Evolution</h2>
          <p>
            The journey of neural networks began in the 1940s with Warren
            McCulloch and Walter Pitts, who created the first mathematical model
            of a neuron. This was followed by Frank Rosenblatt's perceptron in
            1957, which could learn to classify simple patterns. However, the
            field experienced its first "AI winter" when Marvin Minsky and
            Seymour Papert demonstrated the limitations of single-layer
            perceptrons in their 1969 book "Perceptrons."
          </p>

          <p>
            The resurgence came in the 1980s with the development of
            backpropagation by Geoffrey Hinton, David Rumelhart, and Ronald
            Williams. This breakthrough algorithm enabled the training of
            multi-layer networks, overcoming many of the limitations identified
            earlier. The field experienced another renaissance in the 2000s with
            the advent of deep learning, driven by increased computational
            power, larger datasets, and algorithmic improvements.
          </p>

          <h2>Fundamental Architecture</h2>
          <p>
            A neural network's architecture consists of three main types of
            layers: input layers, hidden layers, and output layers. The input
            layer receives data from the external environment, hidden layers
            perform intermediate computations, and the output layer produces the
            final result.
          </p>

          <p>
            Each neuron in a layer receives inputs from neurons in the previous
            layer, applies a weighted sum to these inputs, adds a bias term, and
            then passes the result through an activation function. The
            activation function introduces non-linearity into the network,
            enabling it to learn complex patterns that linear models cannot
            capture.
          </p>

          <h3>The Neuron: Building Block of Intelligence</h3>
          <p>
            An artificial neuron mimics the behavior of biological neurons by
            receiving multiple inputs, processing them, and producing an output.
            Mathematically, this can be expressed as:
          </p>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm">
            output = activation_function(Σ(weight_i × input_i) + bias)
          </div>

          <p>
            The weights determine the importance of each input, while the bias
            allows the neuron to shift the activation function. During training,
            these parameters are adjusted to minimize the difference between
            predicted and actual outputs.
          </p>

          <h2>Activation Functions: The Key to Non-linearity</h2>
          <p>
            Activation functions are crucial components that determine whether a
            neuron should be activated based on its input. Without activation
            functions, neural networks would simply be linear transformations,
            severely limiting their capability to model complex relationships.
          </p>

          <h3>Common Activation Functions</h3>
          <p>
            <strong>Sigmoid Function:</strong> The sigmoid function maps any
            real number to a value between 0 and 1, making it useful for binary
            classification problems. However, it suffers from the vanishing
            gradient problem in deep networks.
          </p>

          <p>
            <strong>ReLU (Rectified Linear Unit):</strong> ReLU has become the
            most popular activation function in deep learning due to its
            simplicity and effectiveness. It outputs the input directly if
            positive, otherwise zero. This helps mitigate the vanishing gradient
            problem and speeds up training.
          </p>

          <p>
            <strong>Tanh (Hyperbolic Tangent):</strong> Similar to sigmoid but
            maps inputs to values between -1 and 1, providing stronger gradients
            than sigmoid. It's often used in recurrent neural networks.
          </p>

          <p>
            <strong>Leaky ReLU:</strong> An improvement over ReLU that allows
            small negative values to pass through, preventing the "dying ReLU"
            problem where neurons can become permanently inactive.
          </p>

          <h2>Learning Through Backpropagation</h2>
          <p>
            Backpropagation is the cornerstone algorithm that enables neural
            networks to learn from data. It works by calculating the gradient of
            the loss function with respect to each weight in the network, then
            updating the weights in the direction that minimizes the loss.
          </p>

          <p>
            The process involves two main phases: forward propagation and
            backward propagation. During forward propagation, input data flows
            through the network to produce an output. The loss function then
            measures the difference between the predicted and actual outputs.
            During backward propagation, the algorithm calculates how much each
            weight contributed to the total error and updates them accordingly.
          </p>

          <p>
            The mathematical foundation of backpropagation relies on the chain
            rule of calculus, which allows us to compute the derivative of
            composite functions. This enables efficient computation of gradients
            even in very deep networks with millions of parameters.
          </p>

          <h2>Types of Neural Networks</h2>

          <h3>Feedforward Neural Networks</h3>
          <p>
            The simplest type of neural network where information flows in one
            direction from input to output. These networks are excellent for
            tasks like image classification, regression, and basic pattern
            recognition. Multi-layer perceptrons (MLPs) are the most common type
            of feedforward network.
          </p>

          <h3>Convolutional Neural Networks (CNNs)</h3>
          <p>
            Specifically designed for processing grid-like data such as images,
            CNNs use convolutional layers that apply filters to detect local
            features. These networks have revolutionized computer vision and are
            responsible for breakthroughs in image recognition, object
            detection, and medical imaging.
          </p>

          <h3>Recurrent Neural Networks (RNNs)</h3>
          <p>
            RNNs are designed to work with sequential data by maintaining
            internal memory. They can process inputs of varying lengths and are
            particularly useful for natural language processing, time series
            analysis, and speech recognition. Long Short-Term Memory (LSTM) and
            Gated Recurrent Unit (GRU) are popular variants that address the
            vanishing gradient problem in traditional RNNs.
          </p>

          <h3>Transformer Networks</h3>
          <p>
            The latest breakthrough in neural network architecture, transformers
            use attention mechanisms to process sequential data more efficiently
            than RNNs. They have become the foundation for large language models
            like GPT and BERT, revolutionizing natural language understanding
            and generation.
          </p>

          <h2>Deep Learning: Going Deeper</h2>
          <p>
            Deep learning refers to neural networks with multiple hidden layers
            (typically three or more). The "depth" allows these networks to
            learn hierarchical representations of data, where early layers
            detect simple features and deeper layers combine these into more
            complex patterns.
          </p>

          <p>
            For example, in image recognition, the first layer might detect
            edges, the second layer combines edges to detect shapes, the third
            layer combines shapes to detect parts of objects, and the final
            layers recognize complete objects. This hierarchical learning is
            what makes deep networks so powerful for complex tasks.
          </p>

          <h2>Training Challenges and Solutions</h2>

          <h3>The Vanishing Gradient Problem</h3>
          <p>
            In deep networks, gradients can become exponentially small as they
            propagate backward through layers, making it difficult to train
            early layers effectively. This problem is particularly severe with
            sigmoid and tanh activation functions. Solutions include using ReLU
            activations, batch normalization, residual connections, and careful
            weight initialization.
          </p>

          <h3>Overfitting</h3>
          <p>
            Neural networks with many parameters can memorize training data
            rather than learning generalizable patterns, leading to poor
            performance on new data. Regularization techniques like dropout,
            L1/L2 regularization, early stopping, and data augmentation help
            prevent overfitting.
          </p>

          <h3>Computational Requirements</h3>
          <p>
            Training large neural networks requires significant computational
            resources. Graphics Processing Units (GPUs) have become essential
            for deep learning due to their parallel processing capabilities.
            Cloud computing platforms and specialized hardware like TPUs have
            made deep learning more accessible.
          </p>

          <h2>Optimization Algorithms</h2>
          <p>
            While backpropagation computes gradients, optimization algorithms
            determine how to use these gradients to update network weights.
            Stochastic Gradient Descent (SGD) is the foundation, but modern
            optimizers like Adam, RMSprop, and AdaGrad provide adaptive learning
            rates and momentum to improve convergence.
          </p>

          <p>
            These advanced optimizers help networks train faster and more
            reliably by automatically adjusting learning rates for different
            parameters and maintaining moving averages of gradients to smooth
            out noisy updates.
          </p>

          <h2>Real-World Applications</h2>

          <h3>Computer Vision</h3>
          <p>
            Neural networks have achieved superhuman performance in image
            classification, object detection, and facial recognition.
            Applications include autonomous vehicles, medical diagnosis from
            medical imaging, quality control in manufacturing, and augmented
            reality.
          </p>

          <h3>Natural Language Processing</h3>
          <p>
            From machine translation to chatbots, neural networks have
            transformed how computers understand and generate human language.
            Large language models can write code, answer questions, and even
            create creative content.
          </p>

          <h3>Healthcare</h3>
          <p>
            Neural networks assist in drug discovery, medical diagnosis,
            personalized treatment recommendations, and analysis of medical
            images. They can detect diseases earlier and more accurately than
            traditional methods.
          </p>

          <h3>Finance</h3>
          <p>
            Applications include algorithmic trading, fraud detection, credit
            scoring, and risk assessment. Neural networks can identify complex
            patterns in financial data that traditional statistical methods
            might miss.
          </p>

          <h2>Ethical Considerations and Limitations</h2>
          <p>
            As neural networks become more powerful and ubiquitous, ethical
            considerations become increasingly important. Issues include bias in
            training data leading to discriminatory outcomes, lack of
            interpretability in decision-making processes, privacy concerns with
            personal data, and the potential for misuse in surveillance or
            autonomous weapons.
          </p>

          <p>
            The "black box" nature of neural networks makes it difficult to
            understand why they make specific decisions, which is problematic in
            critical applications like healthcare or criminal justice. Research
            into explainable AI aims to address these concerns.
          </p>

          <h2>Future Directions</h2>
          <p>
            The field of neural networks continues to evolve rapidly. Emerging
            areas include neuromorphic computing that mimics brain architecture
            more closely, quantum neural networks that leverage quantum
            computing principles, and federated learning that enables training
            on distributed data while preserving privacy.
          </p>

          <p>
            Research into more efficient architectures, better optimization
            algorithms, and novel applications continues to push the boundaries
            of what's possible with artificial intelligence.
          </p>

          <h2>Conclusion</h2>
          <p>
            Neural networks represent a fundamental shift in how we approach
            complex computational problems. By mimicking the structure and
            function of biological neural networks, these artificial systems
            have achieved remarkable success across diverse domains.
            Understanding their principles, capabilities, and limitations is
            essential for anyone working in modern technology.
          </p>

          <p>
            As we continue to develop more sophisticated neural network
            architectures and training techniques, we move closer to creating
            artificial intelligence systems that can match and potentially
            exceed human cognitive abilities in specific domains. The journey
            from simple perceptrons to today's transformer models illustrates
            the incredible potential of this technology.
          </p>

          <p>
            Whether you're a student beginning your journey in machine learning
            or a professional looking to deepen your understanding, neural
            networks offer a fascinating glimpse into the future of artificial
            intelligence and its potential to transform our world.
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of neural networks? Take our
              comprehensive quiz to see how well you've grasped the concepts
              covered in this article.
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

export default NeuralNetworksArticle;
