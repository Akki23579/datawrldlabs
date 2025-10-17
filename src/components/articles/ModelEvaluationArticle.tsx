import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, CheckCircle, XCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const ModelEvaluationArticle = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  const quizQuestions: QuizQuestion[] = [
    {
      question: "What is the main difference between precision and recall?",
      options: [
        "Precision measures true positives, recall measures true negatives",
        "Precision is TP/(TP+FP), recall is TP/(TP+FN)",
        "Precision is for regression, recall is for classification",
        "There is no difference, they are the same metric",
      ],
      correctAnswer: 1,
      explanation:
        "Precision measures the accuracy of positive predictions (TP/(TP+FP)), while recall measures the ability to find all positive instances (TP/(TP+FN)).",
    },
    {
      question: "When would you prefer high recall over high precision?",
      options: [
        "When false positives are more costly than false negatives",
        "When false negatives are more costly than false positives",
        "When you have balanced classes",
        "When you want to minimize overall error",
      ],
      correctAnswer: 1,
      explanation:
        "High recall is preferred when missing positive cases (false negatives) is more costly, such as in medical diagnosis or fraud detection.",
    },
    {
      question: "What does the AUC-ROC curve measure?",
      options: [
        "The trade-off between precision and recall",
        "The trade-off between true positive rate and false positive rate",
        "The overall accuracy of the model",
        "The computational complexity of the model",
      ],
      correctAnswer: 1,
      explanation:
        "AUC-ROC measures the trade-off between true positive rate (sensitivity) and false positive rate (1-specificity) across different classification thresholds.",
    },
    {
      question: "Which metric is most appropriate for imbalanced datasets?",
      options: [
        "Accuracy",
        "F1-score or AUC-PR",
        "Mean Squared Error",
        "R-squared",
      ],
      correctAnswer: 1,
      explanation:
        "F1-score and AUC-PR (Area Under Precision-Recall curve) are better for imbalanced datasets as they focus on the minority class performance.",
    },
    {
      question: "What is k-fold cross-validation?",
      options: [
        "Training k different models",
        "Splitting data into k folds, training on k-1 and testing on 1, repeated k times",
        "Using k different evaluation metrics",
        "Running the model k times with different random seeds",
      ],
      correctAnswer: 1,
      explanation:
        "K-fold cross-validation divides data into k subsets, uses k-1 for training and 1 for testing, repeating this process k times to get a robust performance estimate.",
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
              <h2 className="text-2xl font-bold">Model Evaluation Quiz</h2>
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
              <Target className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2 gradient-text">
                Model Evaluation Metrics: A Complete Guide to Measuring ML
                Performance
              </h1>
              <div className="flex gap-2">
                <Badge>Evaluation</Badge>
                <Badge>Metrics</Badge>
                <Badge>Model Performance</Badge>
              </div>
            </div>
          </div>

          <div className="bg-[#6A5ACD] dark:bg-[#6A5ACD]/20 p-6 rounded-lg mb-8">
            <p className="text-lg font-medium text-matrix-800 dark:text-matrix-200 mb-2">
              📚 Authored by Sripad Saraf & Akshith Aripirala
            </p>
            <p className="text-matrix-700 dark:text-matrix-300">
              Estimated reading time: 20-25 minutes | Difficulty: Intermediate
              to Advanced
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">Introduction</h2>
            <p className="text-lg leading-relaxed mb-6">
              Model evaluation stands as the cornerstone of successful machine
              learning projects, serving as the critical bridge between
              theoretical model development and practical real-world
              application. Without proper evaluation methodologies, even the
              most sophisticated algorithms can fail catastrophically when
              deployed, leading to poor business decisions, wasted resources,
              and potentially harmful outcomes.
            </p>

            <p className="text-lg leading-relaxed mb-8">
              The art and science of model evaluation encompasses far more than
              simply calculating accuracy scores. It requires a deep
              understanding of different metrics, their appropriate use cases,
              limitations, and the business context in which models operate.
              This comprehensive guide explores the full spectrum of evaluation
              techniques, from basic classification metrics to advanced
              cross-validation strategies and specialized approaches for
              different problem domains.
            </p>
          </div>

          <h2>The Foundation: Understanding the Confusion Matrix</h2>
          <p>
            The confusion matrix serves as the foundation for most
            classification evaluation metrics, providing a detailed breakdown of
            correct and incorrect predictions across all classes. For binary
            classification, the matrix consists of four key components that form
            the basis for all subsequent metric calculations.
          </p>

          <p>
            <strong>True Positives (TP):</strong> Correctly predicted positive
            cases - instances where the model correctly identified the positive
            class. These represent successful detections of the target
            condition.
          </p>

          <p>
            <strong>True Negatives (TN):</strong> Correctly predicted negative
            cases - instances where the model correctly identified the absence
            of the positive class. These represent successful rejections of
            non-target conditions.
          </p>

          <p>
            <strong>False Positives (FP):</strong> Incorrectly predicted
            positive cases - instances where the model predicted positive but
            the actual class was negative. Also known as Type I errors, these
            represent false alarms or incorrect detections.
          </p>

          <p>
            <strong>False Negatives (FN):</strong> Incorrectly predicted
            negative cases - instances where the model predicted negative but
            the actual class was positive. Also known as Type II errors, these
            represent missed detections or failures to identify positive cases.
          </p>

          <h2>Classification Metrics: Beyond Simple Accuracy</h2>

          <h3>Accuracy: The Starting Point</h3>
          <p>
            Accuracy represents the proportion of correct predictions among all
            predictions made, calculated as (TP + TN) / (TP + TN + FP + FN).
            While intuitive and easy to understand, accuracy can be misleading
            in several scenarios, particularly with imbalanced datasets where
            one class significantly outnumbers others.
          </p>

          <p>
            Consider a medical screening test for a rare disease affecting 1% of
            the population. A model that always predicts "no disease" would
            achieve 99% accuracy but would be completely useless for its
            intended purpose. This illustrates why accuracy alone is
            insufficient for comprehensive model evaluation.
          </p>

          <h3>Precision: Quality of Positive Predictions</h3>
          <p>
            Precision measures the accuracy of positive predictions, calculated
            as TP / (TP + FP). It answers the question: "Of all instances
            predicted as positive, how many were actually positive?" High
            precision indicates that when the model predicts a positive case,
            it's likely to be correct.
          </p>

          <p>
            Precision is crucial in scenarios where false positives are costly.
            For example, in email spam detection, high precision ensures that
            legitimate emails aren't incorrectly classified as spam, preventing
            important messages from being filtered out.
          </p>

          <h3>Recall (Sensitivity): Completeness of Positive Detection</h3>
          <p>
            Recall measures the proportion of actual positive cases that were
            correctly identified, calculated as TP / (TP + FN). It answers the
            question: "Of all actual positive instances, how many did the model
            correctly identify?" High recall indicates that the model
            successfully finds most positive cases.
          </p>

          <p>
            Recall is critical when missing positive cases has severe
            consequences. In medical diagnosis, high recall ensures that most
            patients with a condition are identified, even if it means some
            false positives. The cost of missing a serious disease typically
            outweighs the cost of additional testing.
          </p>

          <h3>The Precision-Recall Trade-off</h3>
          <p>
            Precision and recall often exist in tension with each other.
            Increasing the threshold for positive predictions typically
            increases precision but decreases recall, and vice versa.
            Understanding this trade-off is crucial for optimizing models
            according to business requirements.
          </p>

          <p>
            The F1-score provides a harmonic mean of precision and recall,
            calculated as 2 × (Precision × Recall) / (Precision + Recall). This
            metric is particularly useful when you need a single score that
            balances both precision and recall, especially in imbalanced
            datasets.
          </p>

          <h3>Specificity and the Complete Picture</h3>
          <p>
            Specificity measures the proportion of actual negative cases
            correctly identified, calculated as TN / (TN + FP). While often
            overlooked, specificity is crucial in medical testing and security
            applications where correctly identifying negative cases is
            important.
          </p>

          <h2>Advanced Classification Metrics</h2>

          <h3>ROC Curve and AUC</h3>
          <p>
            The Receiver Operating Characteristic (ROC) curve plots the true
            positive rate (recall) against the false positive rate (1 -
            specificity) across different classification thresholds. The Area
            Under the Curve (AUC) provides a single metric summarizing the
            model's performance across all thresholds.
          </p>

          <p>
            AUC-ROC is particularly useful for comparing models and
            understanding their discriminative ability. An AUC of 0.5 indicates
            random performance, while 1.0 represents perfect classification.
            Values above 0.8 are generally considered good, though the
            acceptable threshold depends on the application.
          </p>

          <h3>Precision-Recall Curve and AUC-PR</h3>
          <p>
            For imbalanced datasets, the Precision-Recall curve often provides
            more informative insights than the ROC curve. It plots precision
            against recall across different thresholds, with the Area Under the
            Precision-Recall curve (AUC-PR) serving as a summary metric.
          </p>

          <p>
            AUC-PR is particularly valuable when the positive class is rare, as
            it focuses on the model's ability to correctly identify positive
            cases without being influenced by the large number of true negatives
            that can make ROC curves overly optimistic.
          </p>

          <h3>Multi-class Classification Metrics</h3>
          <p>
            For problems with more than two classes, metrics can be calculated
            using different averaging strategies. Macro-averaging calculates
            metrics for each class independently and then takes the average,
            giving equal weight to all classes regardless of their frequency.
          </p>

          <p>
            Micro-averaging aggregates contributions from all classes to compute
            the average metric, effectively weighting by class frequency.
            Weighted averaging accounts for class imbalance by weighting each
            class's metric by its support (number of instances).
          </p>

          <h2>Regression Metrics: Measuring Continuous Predictions</h2>

          <h3>Mean Absolute Error (MAE)</h3>
          <p>
            MAE measures the average absolute difference between predicted and
            actual values, calculated as the mean of |y_true - y_pred|. It
            provides an intuitive measure of prediction error in the same units
            as the target variable and is robust to outliers.
          </p>

          <p>
            MAE is particularly useful when all errors are equally important and
            you want a metric that's easy to interpret. However, it doesn't
            penalize large errors more heavily than small ones, which might not
            align with business objectives in some cases.
          </p>

          <h3>Mean Squared Error (MSE) and Root Mean Squared Error (RMSE)</h3>
          <p>
            MSE calculates the average squared difference between predictions
            and actual values, while RMSE takes the square root of MSE to return
            the metric to the original scale. These metrics penalize larger
            errors more heavily due to the squaring operation.
          </p>

          <p>
            RMSE is widely used because it's in the same units as the target
            variable and gives higher weight to larger errors. This makes it
            suitable when large errors are particularly undesirable, though it
            can be sensitive to outliers.
          </p>

          <h3>Mean Absolute Percentage Error (MAPE)</h3>
          <p>
            MAPE expresses error as a percentage of the actual values,
            calculated as the mean of |y_true - y_pred| / |y_true| × 100. This
            scale-independent metric is useful for comparing model performance
            across different datasets or time periods.
          </p>

          <p>
            However, MAPE has limitations when actual values are close to zero,
            as it can produce extremely large or undefined values. It also tends
            to penalize negative errors more than positive errors of the same
            magnitude.
          </p>

          <h3>R-squared and Adjusted R-squared</h3>
          <p>
            R-squared measures the proportion of variance in the target variable
            explained by the model, ranging from 0 to 1 (or negative for very
            poor models). It provides insight into how well the model captures
            the underlying patterns in the data.
          </p>

          <p>
            Adjusted R-squared modifies R-squared to account for the number of
            predictors, penalizing models with many features that don't
            significantly improve performance. This helps prevent overfitting
            and provides a more realistic assessment of model quality.
          </p>

          <h2>Cross-Validation: Robust Performance Estimation</h2>

          <h3>K-Fold Cross-Validation</h3>
          <p>
            K-fold cross-validation divides the dataset into k equal-sized
            folds, training the model on k-1 folds and testing on the remaining
            fold. This process is repeated k times, with each fold serving as
            the test set once. The final performance estimate is the average
            across all folds.
          </p>

          <p>
            This approach provides a more robust estimate of model performance
            than a single train-test split, reducing the impact of data
            partitioning on results. Common values for k include 5 and 10,
            balancing computational cost with estimation quality.
          </p>

          <h3>Stratified Cross-Validation</h3>
          <p>
            Stratified cross-validation ensures that each fold maintains the
            same class distribution as the original dataset. This is
            particularly important for imbalanced datasets, where random
            splitting might create folds with very different class proportions.
          </p>

          <h3>Time Series Cross-Validation</h3>
          <p>
            Traditional cross-validation assumes independence between
            observations, which doesn't hold for time series data. Time series
            cross-validation uses a rolling or expanding window approach, where
            the model is trained on historical data and tested on future
            periods.
          </p>

          <p>
            This approach respects the temporal nature of the data and provides
            more realistic performance estimates for time-dependent problems. It
            helps identify issues like data leakage and concept drift that might
            not be apparent with traditional validation methods.
          </p>

          <h2>Specialized Evaluation Scenarios</h2>

          <h3>Imbalanced Datasets</h3>
          <p>
            Imbalanced datasets require special consideration in evaluation.
            Traditional metrics like accuracy can be misleading, while
            precision, recall, and F1-score provide more meaningful insights.
            Techniques like SMOTE for oversampling or cost-sensitive learning
            can help address imbalance.
          </p>

          <p>
            The choice of evaluation metric should align with business
            objectives. In fraud detection, missing fraudulent transactions (low
            recall) might be more costly than investigating false alarms (low
            precision), suggesting that recall should be prioritized.
          </p>

          <h3>Multi-label Classification</h3>
          <p>
            Multi-label problems, where instances can belong to multiple classes
            simultaneously, require specialized metrics. Hamming loss measures
            the fraction of incorrect labels, while subset accuracy requires all
            labels to be predicted correctly.
          </p>

          <p>
            Label-based metrics calculate traditional metrics for each label
            independently, while instance-based metrics evaluate performance for
            each instance across all its labels. The choice depends on whether
            label-level or instance-level performance is more important.
          </p>

          <h3>Ranking and Recommendation Systems</h3>
          <p>
            Ranking problems require metrics that consider the order of
            predictions. Mean Average Precision (MAP) evaluates the quality of
            ranked lists, while Normalized Discounted Cumulative Gain (NDCG)
            accounts for the position of relevant items in the ranking.
          </p>

          <p>
            For recommendation systems, metrics like precision@k and recall@k
            evaluate performance for the top k recommendations, which is often
            more relevant than overall performance across all possible
            recommendations.
          </p>

          <h2>Statistical Significance and Confidence Intervals</h2>
          <p>
            Understanding whether observed performance differences are
            statistically significant is crucial for making informed decisions
            about model selection. Bootstrap sampling can provide confidence
            intervals for performance metrics, helping quantify uncertainty in
            estimates.
          </p>

          <p>
            Paired statistical tests, such as the paired t-test or Wilcoxon
            signed-rank test, can determine whether performance differences
            between models are statistically significant. This is particularly
            important when comparing models with similar performance.
          </p>

          <h2>Business Metrics and Model Value</h2>
          <p>
            Technical metrics should ultimately connect to business value.
            Cost-benefit analysis can help translate model performance into
            financial terms, considering the costs of different types of errors
            and the benefits of correct predictions.
          </p>

          <p>
            For example, in customer churn prediction, the cost of retention
            efforts for false positives should be weighed against the revenue
            loss from false negatives. This business-centric view helps optimize
            models for real-world impact rather than just technical performance.
          </p>

          <h2>Model Interpretability and Explainability</h2>
          <p>
            Beyond performance metrics, understanding why models make specific
            predictions is increasingly important. Feature importance scores,
            SHAP values, and LIME explanations provide insights into model
            behavior and help build trust with stakeholders.
          </p>

          <p>
            Interpretability is particularly crucial in regulated industries
            like healthcare and finance, where model decisions must be
            explainable. The trade-off between model complexity and
            interpretability should be considered alongside performance metrics.
          </p>

          <h2>Monitoring and Evaluation in Production</h2>
          <p>
            Model evaluation doesn't end with deployment. Production monitoring
            should track both technical metrics and business outcomes to detect
            performance degradation, concept drift, and data quality issues.
          </p>

          <p>
            A/B testing can provide the gold standard for evaluating model
            impact in production, comparing business outcomes between
            model-driven and baseline approaches. This helps validate that
            improved technical metrics translate to real business value.
          </p>

          <h2>Common Pitfalls and Best Practices</h2>

          <h3>Data Leakage</h3>
          <p>
            Data leakage occurs when information from the future or target
            variable inadvertently influences model training, leading to overly
            optimistic performance estimates. Careful feature engineering and
            temporal validation can help prevent this issue.
          </p>

          <h3>Overfitting to Validation Sets</h3>
          <p>
            Repeatedly evaluating and adjusting models based on validation set
            performance can lead to overfitting to the validation set.
            Maintaining a separate holdout test set that's only used for final
            evaluation helps provide unbiased performance estimates.
          </p>

          <h3>Cherry-picking Metrics</h3>
          <p>
            Selecting evaluation metrics after seeing results can lead to
            misleading conclusions. Metrics should be chosen based on business
            requirements and problem characteristics before model development
            begins.
          </p>

          <h2>Future Directions in Model Evaluation</h2>
          <p>
            The field of model evaluation continues to evolve with advances in
            machine learning. Fairness metrics address bias and discrimination
            in model predictions, while uncertainty quantification helps
            understand prediction confidence.
          </p>

          <p>
            Automated machine learning (AutoML) systems are incorporating
            sophisticated evaluation strategies, while federated learning
            presents new challenges for evaluation across distributed datasets.
            The integration of causal inference with predictive modeling also
            opens new avenues for evaluation.
          </p>

          <h2>Conclusion</h2>
          <p>
            Effective model evaluation is both an art and a science, requiring
            technical expertise, business acumen, and careful consideration of
            the specific problem context. The choice of evaluation metrics and
            methodologies can significantly impact model development decisions
            and ultimately determine project success.
          </p>

          <p>
            As machine learning systems become more complex and consequential,
            rigorous evaluation becomes increasingly important. The principles
            and techniques outlined in this guide provide a foundation for
            making informed decisions about model performance and ensuring that
            machine learning projects deliver real value.
          </p>

          <p>
            Remember that evaluation is an iterative process that continues
            throughout the model lifecycle. By combining multiple metrics,
            validation strategies, and business considerations, practitioners
            can build confidence in their models and maximize their impact in
            real-world applications.
          </p>

          <div className="mt-12 p-6 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg">
            <h3 className="text-xl font-bold mb-4">Test Your Knowledge</h3>
            <p className="mb-4">
              Ready to test your understanding of model evaluation metrics? Take
              our comprehensive quiz to assess your grasp of the concepts,
              techniques, and best practices covered in this article.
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

export default ModelEvaluationArticle;
