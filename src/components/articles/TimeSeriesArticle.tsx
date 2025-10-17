import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const TimeSeriesArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What defines a time series dataset?",
      options: [
        "Data points collected at random intervals",
        "Data points indexed in chronological order",
        "Data with multiple variables",
        "Data with categorical values",
      ],
      correctAnswer: 1,
      explanation:
        "A time series is a sequence of data points indexed in time order, typically at successive equally spaced points in time.",
    },
    {
      question: "What is stationarity in time series analysis?",
      options: [
        "When data doesn't change over time",
        "When statistical properties like mean and variance remain constant over time",
        "When data has no missing values",
        "When data follows a normal distribution",
      ],
      correctAnswer: 1,
      explanation:
        "Stationarity means that the statistical properties of the time series don't change over time, making it easier to model and predict.",
    },
    {
      question:
        "What is the main advantage of LSTM networks for time series forecasting?",
      options: [
        "They are faster to train",
        "They can capture long-term dependencies and avoid vanishing gradients",
        "They require less data",
        "They are more interpretable",
      ],
      correctAnswer: 1,
      explanation:
        "LSTM networks can selectively remember and forget information over long sequences, making them excellent for capturing long-term patterns in time series data.",
    },
    {
      question:
        "What does the 'p' parameter represent in an ARIMA(p,d,q) model?",
      options: [
        "Number of differencing operations",
        "Number of autoregressive terms",
        "Number of moving average terms",
        "Prediction horizon",
      ],
      correctAnswer: 1,
      explanation:
        "In ARIMA(p,d,q), 'p' represents the number of autoregressive terms, which use past values to predict future values.",
    },
    {
      question: "What is seasonality in time series data?",
      options: [
        "Random fluctuations in data",
        "Long-term trends in data",
        "Regular, predictable patterns that repeat over fixed periods",
        "Outliers in the dataset",
      ],
      correctAnswer: 2,
      explanation:
        "Seasonality refers to regular, predictable patterns that repeat over known, fixed periods such as daily, weekly, monthly, or yearly cycles.",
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
              <h2 className="text-2xl font-bold">Time Series Analysis Quiz</h2>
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
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                Time Series Analysis: From Fundamentals to Advanced Forecasting
              </h1>
              <div className="flex gap-2">
                <Badge>Time Series</Badge>
                <Badge>Forecasting</Badge>
                <Badge>Statistical Analysis</Badge>
              </div>
            </div>
          </div>

          <div className="bg-matrix-50 dark:bg-matrix-950/20 p-6 rounded-lg mb-8">
            <p className="text-lg font-medium text-matrix-800 dark:text-matrix-200 mb-2">
              📚 Authored by Sripad Saraf & Akshith Aripirala
            </p>
            <p className="text-matrix-700 dark:text-matrix-300">
              Estimated reading time: 18-22 minutes | Difficulty: Intermediate
              to Advanced
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Introduction</h2>
            <p className="text-lg leading-relaxed mb-6">
              Time series analysis stands as one of the most crucial and widely
              applicable areas of data science, dealing with data points
              collected or recorded at specific time intervals. From stock
              market predictions to weather forecasting, from sales projections
              to medical monitoring, time series analysis provides the
              mathematical and statistical foundation for understanding temporal
              patterns and making informed predictions about future events.
            </p>

            <p className="text-lg leading-relaxed mb-8">
              Unlike traditional statistical analysis that treats observations
              as independent, time series analysis recognizes that data points
              are inherently dependent on their temporal context. This temporal
              dependence creates both opportunities and challenges, requiring
              specialized techniques and methodologies that can capture the
              complex dynamics of time-dependent data.
            </p>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-bold mb-6">
              Fundamental Concepts and Definitions
            </h2>

            <div className="space-y-6">
              <h3 className="text-2xl font-semibold mb-4">
                What Constitutes a Time Series?
              </h3>
              <p className="text-lg leading-relaxed mb-6">
                A time series is a sequence of data points indexed in
                chronological order, typically measured at successive points in
                time spaced at uniform time intervals. The key characteristics
                that distinguish time series data include temporal ordering,
                where the sequence of observations matters, and temporal
                dependence, where current values are influenced by past values.
              </p>

              <p className="text-lg leading-relaxed mb-8">
                Time series can be classified into several categories:
                univariate (single variable) versus multivariate (multiple
                variables), discrete versus continuous time intervals, and
                stationary versus non-stationary behavior. Understanding these
                classifications is crucial for selecting appropriate analysis
                techniques.
              </p>
            </div>
          </div>

          <h3>Components of Time Series</h3>
          <p>
            Most time series can be decomposed into four fundamental components
            that help us understand the underlying patterns and structure of the
            data:
          </p>

          <p>
            <strong>Trend:</strong> The long-term movement or direction in the
            data, representing the underlying growth or decline pattern. Trends
            can be linear, exponential, polynomial, or more complex non-linear
            patterns.
          </p>

          <p>
            <strong>Seasonality:</strong> Regular, predictable patterns that
            repeat over known, fixed periods. These patterns are often related
            to calendar events, weather cycles, or business cycles. For example,
            retail sales typically show seasonal patterns around holidays.
          </p>

          <p>
            <strong>Cyclical Patterns:</strong> Longer-term fluctuations that
            don't have a fixed period, often related to economic or business
            cycles. Unlike seasonality, cyclical patterns can vary in duration
            and amplitude.
          </p>

          <p>
            <strong>Irregular/Random Component:</strong> The unpredictable,
            random fluctuations that remain after removing trend, seasonal, and
            cyclical components. This represents the noise in the data that
            cannot be explained by systematic patterns.
          </p>

          <h2>Stationarity: The Foundation of Time Series Analysis</h2>
          <p>
            Stationarity is perhaps the most important concept in time series
            analysis. A stationary time series has statistical properties that
            do not change over time, specifically constant mean, constant
            variance, and autocovariance that depends only on the lag between
            observations, not on the actual time.
          </p>

          <p>
            Most real-world time series are non-stationary, exhibiting trends,
            changing variance, or evolving seasonal patterns. However, many time
            series models assume stationarity, making it necessary to transform
            non-stationary series into stationary ones through techniques like
            differencing, logarithmic transformation, or detrending.
          </p>

          <h3>Testing for Stationarity</h3>
          <p>
            Several statistical tests help determine whether a time series is
            stationary. The Augmented Dickey-Fuller (ADF) test is the most
            commonly used, testing the null hypothesis that the series has a
            unit root (is non-stationary). The Kwiatkowski-Phillips-Schmidt-Shin
            (KPSS) test provides a complementary approach by testing
            stationarity as the null hypothesis.
          </p>

          <h2>Classical Time Series Models</h2>

          <h3>Autoregressive (AR) Models</h3>
          <p>
            Autoregressive models predict future values based on a linear
            combination of past values. An AR(p) model uses the previous p
            observations to predict the current value. The mathematical
            representation is:
          </p>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm">
            X_t = c + φ₁X_{t - 1} + φ₂X_{t - 2} + ... + φₚX_{t - p} + ε_t
          </div>

          <p>
            Where φ represents the autoregressive parameters, c is a constant,
            and ε_t is white noise. The order p is determined through analysis
            of the partial autocorrelation function (PACF).
          </p>

          <h3>Moving Average (MA) Models</h3>
          <p>
            Moving average models express the current value as a linear
            combination of current and past error terms. An MA(q) model is
            represented as:
          </p>

          <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg font-mono text-sm">
            X_t = μ + ε_t + θ₁ε_{t - 1} + θ₂ε_{t - 2} + ... + θₑε_{t - q}
          </div>

          <p>
            The order q is typically determined by examining the autocorrelation
            function (ACF). MA models are particularly useful for modeling time
            series with short-term dependencies.
          </p>

          <h3>ARIMA Models: The Workhorse of Time Series</h3>
          <p>
            AutoRegressive Integrated Moving Average (ARIMA) models combine AR
            and MA components with differencing to handle non-stationary data.
            An ARIMA(p,d,q) model includes p autoregressive terms, d degrees of
            differencing, and q moving average terms.
          </p>

          <p>
            The integration component (I) addresses non-stationarity by
            differencing the series d times until it becomes stationary. This
            makes ARIMA models extremely versatile for handling a wide variety
            of time series patterns.
          </p>

          <h3>Seasonal ARIMA (SARIMA)</h3>
          <p>
            For time series with seasonal patterns, SARIMA models extend ARIMA
            by adding seasonal AR, I, and MA components. A SARIMA(p,d,q)(P,D,Q)s
            model includes both non-seasonal and seasonal parameters, where s
            represents the seasonal period.
          </p>

          <h2>Modern Approaches: Machine Learning and Deep Learning</h2>

          <h3>Machine Learning Methods</h3>
          <p>
            Traditional machine learning algorithms can be adapted for time
            series forecasting by creating lagged features and treating the
            problem as supervised learning. Random forests, support vector
            machines, and gradient boosting methods have shown success in time
            series applications, particularly when combined with feature
            engineering techniques.
          </p>

          <p>
            The key challenge is transforming the time series into a supervised
            learning format while preserving temporal relationships. This
            involves creating sliding windows of historical data as features and
            future values as targets.
          </p>

          <h3>Recurrent Neural Networks (RNNs)</h3>
          <p>
            RNNs are naturally suited for sequential data, maintaining internal
            memory to capture temporal dependencies. However, traditional RNNs
            suffer from the vanishing gradient problem, limiting their ability
            to learn long-term dependencies.
          </p>

          <h3>Long Short-Term Memory (LSTM) Networks</h3>
          <p>
            LSTM networks address the limitations of traditional RNNs through a
            sophisticated gating mechanism that controls information flow. The
            three gates - forget gate, input gate, and output gate - allow LSTMs
            to selectively remember and forget information over long sequences.
          </p>

          <p>
            The forget gate decides what information to discard from the cell
            state, the input gate determines what new information to store, and
            the output gate controls what parts of the cell state to output.
            This architecture enables LSTMs to capture both short-term and
            long-term dependencies effectively.
          </p>

          <h3>Gated Recurrent Units (GRUs)</h3>
          <p>
            GRUs simplify the LSTM architecture by combining the forget and
            input gates into a single update gate and merging the cell state and
            hidden state. This results in fewer parameters and faster training
            while maintaining much of LSTM's effectiveness.
          </p>

          <h3>Transformer Models for Time Series</h3>
          <p>
            The attention mechanism in transformer models has been adapted for
            time series forecasting, allowing the model to focus on relevant
            parts of the input sequence. Temporal attention mechanisms can
            capture complex dependencies across different time scales without
            the sequential processing limitations of RNNs.
          </p>

          <h2>Advanced Techniques and Specialized Models</h2>

          <h3>State Space Models</h3>
          <p>
            State space models provide a flexible framework for modeling time
            series by separating the observed series from an underlying
            unobserved state process. The Kalman filter is the most famous
            example, providing optimal estimates of the hidden state given noisy
            observations.
          </p>

          <h3>Vector Autoregression (VAR)</h3>
          <p>
            For multivariate time series, VAR models capture the linear
            interdependencies among multiple time series variables. Each
            variable is modeled as a linear function of past values of itself
            and all other variables in the system.
          </p>

          <h3>Exponential Smoothing Methods</h3>
          <p>
            Exponential smoothing methods provide a family of forecasting
            techniques that give exponentially decreasing weights to older
            observations. The Holt-Winters method extends basic exponential
            smoothing to handle trend and seasonality.
          </p>

          <h3>Prophet: Facebook's Forecasting Tool</h3>
          <p>
            Prophet is designed for business time series with strong seasonal
            effects and several seasons of historical data. It decomposes time
            series into trend, seasonal, and holiday components using a
            generalized additive model framework.
          </p>

          <h2>Feature Engineering for Time Series</h2>
          <p>
            Effective feature engineering is crucial for time series success.
            Lag features capture temporal dependencies by including past values
            as predictors. Rolling statistics like moving averages, standard
            deviations, and percentiles smooth out noise and capture local
            trends.
          </p>

          <p>
            Date and time features extract information from timestamps,
            including day of week, month, quarter, and holiday indicators.
            Fourier features can capture periodic patterns, while interaction
            features combine multiple temporal aspects.
          </p>

          <h2>Model Evaluation and Validation</h2>

          <h3>Time Series Cross-Validation</h3>
          <p>
            Traditional cross-validation techniques don't work for time series
            due to temporal dependence. Time series cross-validation uses a
            rolling or expanding window approach, where the model is trained on
            historical data and tested on future periods.
          </p>

          <h3>Evaluation Metrics</h3>
          <p>
            Common metrics include Mean Absolute Error (MAE), Root Mean Square
            Error (RMSE), and Mean Absolute Percentage Error (MAPE). For
            business applications, directional accuracy (correctly predicting
            the direction of change) can be more important than point accuracy.
          </p>

          <h3>Residual Analysis</h3>
          <p>
            Analyzing residuals helps validate model assumptions and identify
            areas for improvement. Residuals should be uncorrelated, normally
            distributed, and have constant variance. The Ljung-Box test checks
            for remaining autocorrelation in residuals.
          </p>

          <h2>Handling Common Challenges</h2>

          <h3>Missing Data</h3>
          <p>
            Missing values in time series require careful handling to preserve
            temporal structure. Forward fill, backward fill, and interpolation
            methods are common approaches. For longer gaps, more sophisticated
            methods like Kalman filtering or seasonal decomposition may be
            necessary.
          </p>

          <h3>Outliers and Anomalies</h3>
          <p>
            Outliers can significantly impact time series models. Detection
            methods include statistical tests, isolation forests, and
            autoencoder-based approaches. Treatment options range from removal
            to robust modeling techniques that are less sensitive to outliers.
          </p>

          <h3>Concept Drift</h3>
          <p>
            Time series patterns can change over time due to external factors.
            Adaptive models that can adjust to changing patterns include online
            learning algorithms and ensemble methods that weight recent
            observations more heavily.
          </p>

          <h2>Real-World Applications</h2>

          <h3>Financial Markets</h3>
          <p>
            Time series analysis is fundamental to quantitative finance, from
            high-frequency trading algorithms to risk management models.
            Applications include price prediction, volatility modeling,
            portfolio optimization, and algorithmic trading strategies.
          </p>

          <h3>Supply Chain and Inventory Management</h3>
          <p>
            Demand forecasting drives inventory decisions, production planning,
            and supply chain optimization. Accurate forecasts reduce costs while
            ensuring adequate stock levels to meet customer demand.
          </p>

          <h3>Energy and Utilities</h3>
          <p>
            Load forecasting is critical for power grid management, renewable
            energy integration, and energy trading. Time series models help
            predict electricity demand, wind power generation, and solar energy
            output.
          </p>

          <h3>Healthcare and Epidemiology</h3>
          <p>
            Time series analysis tracks disease outbreaks, monitors patient
            vital signs, and predicts healthcare resource needs. The COVID-19
            pandemic highlighted the importance of epidemiological forecasting
            for public health decision-making.
          </p>

          <h3>IoT and Sensor Data</h3>
          <p>
            Internet of Things devices generate massive amounts of time series
            data from sensors monitoring everything from industrial equipment to
            environmental conditions. Real-time analysis enables predictive
            maintenance and automated control systems.
          </p>

          <h2>Best Practices and Implementation Guidelines</h2>

          <h3>Data Preparation</h3>
          <p>
            Thorough data exploration and cleaning are essential. Check for
            missing values, outliers, and structural breaks. Ensure consistent
            time intervals and handle timezone issues for global data.
          </p>

          <h3>Model Selection</h3>
          <p>
            Start with simple models and gradually increase complexity. Consider
            the trade-off between interpretability and accuracy. Ensemble
            methods often provide robust performance by combining multiple
            approaches.
          </p>

          <h3>Computational Considerations</h3>
          <p>
            For large-scale time series, consider distributed computing
            frameworks and approximate algorithms. Real-time applications
            require efficient online learning algorithms and streaming data
            processing.
          </p>

          <h2>Future Directions and Emerging Trends</h2>
          <p>
            The field continues to evolve with advances in deep learning,
            particularly attention mechanisms and transformer architectures
            adapted for time series. Probabilistic forecasting provides
            uncertainty quantification, while causal inference methods help
            understand the underlying mechanisms driving temporal patterns.
          </p>

          <p>
            Automated machine learning (AutoML) for time series is making
            sophisticated forecasting techniques more accessible. Graph neural
            networks are being explored for multivariate time series with
            complex interdependencies.
          </p>

          <h2>Conclusion</h2>
          <p>
            Time series analysis represents a rich and diverse field that
            combines statistical rigor with practical applicability. From
            classical ARIMA models to modern deep learning approaches, the
            variety of available techniques allows practitioners to tackle a
            wide range of forecasting challenges.
          </p>

          <p>
            Success in time series analysis requires understanding both the
            theoretical foundations and practical considerations. The choice of
            method depends on the specific characteristics of your data, the
            forecasting horizon, interpretability requirements, and
            computational constraints.
          </p>

          <p>
            As data becomes increasingly temporal and real-time decision-making
            becomes more critical, mastering time series analysis skills becomes
            essential for data scientists and analysts across industries. The
            combination of domain expertise, statistical knowledge, and
            technical implementation skills will continue to drive innovation in
            this exciting field.
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of time series analysis? Take our
              comprehensive quiz to evaluate your grasp of the concepts,
              methods, and applications covered in this article.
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

export default TimeSeriesArticle;
