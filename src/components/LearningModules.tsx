import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  BookOpen,
  Code,
  Target,
  CheckCircle,
  Clock,
  Users,
  TrendingUp,
  BarChart3,
  Brain,
  Database,
  LineChart,
  Zap,
  Copy,
  Play,
  Award,
  FileText,
  Globe,
  HelpCircle,
  Crown,
  Lock,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

interface LearningModule {
  id: string;
  title: string;
  summary: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  learningObjectives: string[];
  topics: string[];
  relatedProjects: string[];
  icon: React.ReactNode;
  color: string;
  detailedContent?: {
    articles: {
      title: string;
      content: string;
      codeExample?: string;
      realWorldApplication: string;
    }[];
    quiz: {
      question: string;
      options: string[];
      correctAnswer: number;
      explanation: string;
    }[];
  };
}

const LearningModules = () => {
  const navigate = useNavigate();
  const { hasPremiumAccess, user, submitQuizAttempt } = useAuth();
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(
    null,
  );
  const [activeTab, setActiveTab] = useState<"overview" | "content" | "quiz">(
    "overview",
  );
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: number }>({});
  const [showQuizResults, setShowQuizResults] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [isSubmittingQuiz, setIsSubmittingQuiz] = useState(false);
  const [quizStartTime, setQuizStartTime] = useState<Date | null>(null);

  const modules: LearningModule[] = [
    {
      id: "intro-data-statistics",
      title: "Introduction to Data & Statistics",
      summary:
        "Master the fundamentals of data types, statistical measures, and basic analysis techniques that form the foundation of data science.",
      difficulty: "Beginner",
      duration: "2-3 hours",
      learningObjectives: [
        "Distinguish between qualitative and quantitative data types",
        "Calculate and interpret descriptive statistics (mean, median, mode, variance, standard deviation)",
        "Understand the difference between population and sample",
        "Apply basic statistical functions using Python and R",
        "Identify appropriate statistical measures for different data types",
      ],
      topics: [
        "Data Types: Qualitative vs Quantitative",
        "Descriptive Statistics: Central Tendency",
        "Measures of Spread: Variance & Standard Deviation",
        "Population vs Sample Concepts",
        "Python/R Statistical Functions",
      ],
      relatedProjects: ["Sleep Trend Analyzer", "Basic Regression Analysis"],
      icon: <Database className="h-6 w-6" />,
      color: "from-blue-500 to-cyan-500",
      detailedContent: {
        articles: [
          {
            title: "Understanding Data Types: The Foundation of Analysis",
            content:
              "Data is the cornerstone of any statistical analysis, and understanding different data types is crucial for choosing appropriate analytical methods. Data can be broadly classified into two main categories: qualitative (categorical) and quantitative (numerical).\n\nQualitative data represents characteristics or attributes that cannot be measured numerically. This includes nominal data (like colors, gender, or brand names) where categories have no inherent order, and ordinal data (like satisfaction ratings or education levels) where categories have a meaningful sequence.\n\nQuantitative data, on the other hand, consists of numerical measurements that can be counted or measured. Discrete quantitative data represents countable items (like number of students in a class), while continuous quantitative data can take any value within a range (like height, weight, or temperature).\n\nUnderstanding these distinctions is vital because different data types require different statistical methods. For instance, you wouldn't calculate the mean of nominal data like favorite colors, but you would for continuous data like test scores. This foundational knowledge guides every subsequent analytical decision.",
            codeExample:
              "# Python example: Identifying data types\nimport pandas as pd\nimport numpy as np\n\n# Create sample dataset\ndata = {\n    'name': ['Alice', 'Bob', 'Charlie'],  # Nominal (qualitative)\n    'grade': ['A', 'B+', 'A-'],           # Ordinal (qualitative)\n    'age': [23, 25, 24],                  # Discrete (quantitative)\n    'gpa': [3.8, 3.2, 3.6]               # Continuous (quantitative)\n}\n\ndf = pd.DataFrame(data)\nprint(df.dtypes)\nprint(df.describe())  # Only works on numerical data",
            realWorldApplication:
              "In healthcare analytics, distinguishing data types is critical for patient outcome analysis. Patient ID numbers are nominal (no mathematical meaning), pain scales are ordinal (1-10 with meaningful order), number of hospital visits is discrete quantitative, and blood pressure readings are continuous quantitative. Misclassifying these could lead to inappropriate statistical tests and incorrect medical insights, potentially affecting patient care decisions.",
          },
          {
            title: "Descriptive Statistics: Summarizing Your Data",
            content:
              "Descriptive statistics provide a concise summary of data characteristics, helping us understand the central tendency, variability, and distribution shape. The three main measures of central tendency are mean, median, and mode, each telling a different story about your data.\n\nThe mean (arithmetic average) is calculated by summing all values and dividing by the count. It's sensitive to outliers and works best with symmetric distributions. The median is the middle value when data is ordered, making it robust against outliers and ideal for skewed distributions. The mode is the most frequently occurring value, useful for categorical data and identifying peaks in distributions.\n\nMeasures of spread include variance and standard deviation, which quantify how much data points deviate from the mean. Variance is the average of squared differences from the mean, while standard deviation is its square root, providing a measure in the original units. Range and interquartile range (IQR) offer additional perspectives on data spread.\n\nThese statistics form the foundation for more advanced analyses and help identify data quality issues, outliers, and distribution characteristics that influence analytical approach selection.",
            codeExample:
              "# Python: Calculating descriptive statistics\nimport numpy as np\nimport pandas as pd\nfrom scipy import stats\n\n# Sample data: test scores\nscores = [78, 85, 92, 88, 76, 95, 89, 82, 91, 87]\n\n# Central tendency\nmean_score = np.mean(scores)\nmedian_score = np.median(scores)\nmode_score = stats.mode(scores)\n\n# Measures of spread\nvariance = np.var(scores, ddof=1)  # Sample variance\nstd_dev = np.std(scores, ddof=1)   # Sample standard deviation\n\nprint(f'Mean: {mean_score:.2f}')\nprint(f'Median: {median_score}')\nprint(f'Standard Deviation: {std_dev:.2f}')",
            realWorldApplication:
              "E-commerce companies use descriptive statistics extensively for business intelligence. When analyzing customer purchase amounts, the mean reveals average order value for revenue projections, while the median shows typical customer spending (less affected by high-value outliers). Standard deviation indicates purchase variability, helping with inventory planning and marketing budget allocation. For instance, high standard deviation might suggest diverse customer segments requiring different marketing strategies.",
          },
          {
            title: "Population vs Sample: The Foundation of Inference",
            content:
              "Understanding the distinction between population and sample is fundamental to statistical inference and determines how we interpret results and make generalizations. A population represents the complete set of all individuals, objects, or measurements of interest in a study. A sample is a subset of the population that we actually observe and measure.\n\nIn most real-world scenarios, studying an entire population is impractical due to time, cost, or accessibility constraints. Instead, we collect samples and use them to make inferences about the population. This process requires careful consideration of sampling methods to ensure representativeness and minimize bias.\n\nPopulation parameters (like μ for mean, σ for standard deviation) are fixed but usually unknown values we want to estimate. Sample statistics (like x̄ for sample mean, s for sample standard deviation) are calculated from our data and serve as estimates of population parameters. The quality of these estimates depends on sample size and sampling methodology.\n\nSampling error—the difference between sample statistics and population parameters—is inevitable but can be quantified and controlled through proper statistical techniques. Understanding this concept is crucial for interpreting confidence intervals, hypothesis tests, and making valid conclusions from data.",
            codeExample:
              "# Python: Demonstrating sampling concepts\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom scipy import stats\n\n# Create a population (normal distribution)\nnp.random.seed(42)\npopulation = np.random.normal(100, 15, 10000)  # μ=100, σ=15\npop_mean = np.mean(population)\npop_std = np.std(population)\n\n# Take multiple samples\nsample_means = []\nfor i in range(100):\n    sample = np.random.choice(population, 30)\n    sample_means.append(np.mean(sample))\n\nprint(f'Population mean: {pop_mean:.2f}')\nprint(f'Average of sample means: {np.mean(sample_means):.2f}')\nprint(f'Standard error: {np.std(sample_means):.2f}')",
            realWorldApplication:
              "Political polling exemplifies population vs sample concepts perfectly. The population is all eligible voters, but pollsters can only survey a sample of 1,000-2,000 people. The sample must be representative (random, diverse demographics) to accurately estimate population voting preferences. Margin of error reflects sampling uncertainty—a 3% margin means the true population parameter likely falls within 3 percentage points of the sample statistic. Understanding this helps interpret poll results and election predictions accurately.",
          },
          {
            title: "Statistical Functions in Python and R",
            content:
              "Modern data science relies heavily on programming languages like Python and R, which provide powerful libraries for statistical analysis. Python's NumPy, Pandas, and SciPy libraries offer comprehensive statistical functions, while R provides built-in statistical capabilities with extensive specialized packages.\n\nIn Python, NumPy provides fundamental mathematical functions, Pandas excels at data manipulation and basic statistics, and SciPy offers advanced statistical tests and distributions. These libraries integrate seamlessly, allowing for efficient data workflows from import to analysis to visualization.\n\nR, designed specifically for statistical computing, offers intuitive syntax for statistical operations. Built-in functions handle most common statistical tasks, while packages like dplyr for data manipulation and ggplot2 for visualization extend capabilities significantly.\n\nBoth languages support vectorized operations, making calculations on large datasets efficient. Understanding how to leverage these tools effectively accelerates analysis and ensures reproducible results. The choice between Python and R often depends on project requirements, team expertise, and integration needs with other systems.",
            codeExample:
              "# Python statistical functions\nimport pandas as pd\nimport numpy as np\nfrom scipy import stats\n\n# Load and analyze data\ndata = pd.read_csv('data.csv')  # Hypothetical dataset\n\n# Basic statistics\nprint(data.describe())\nprint(data.corr())  # Correlation matrix\n\n# Hypothesis testing\nt_stat, p_value = stats.ttest_1samp(data['column'], 50)\nprint(f'T-statistic: {t_stat:.3f}, P-value: {p_value:.3f}')\n\n# R equivalent (for comparison)\n# summary(data)\n# cor(data)\n# t.test(data$column, mu=50)",
            realWorldApplication:
              "Financial institutions use Python and R extensively for risk analysis and algorithmic trading. Python's pandas library processes millions of transaction records efficiently, calculating rolling averages, volatility measures, and correlation matrices for portfolio optimization. R's specialized finance packages perform complex statistical models like GARCH for volatility forecasting and Monte Carlo simulations for risk assessment. These tools enable real-time decision making in high-frequency trading environments where milliseconds matter.",
          },
          {
            title: "Choosing Appropriate Statistical Measures",
            content:
              "Selecting the right statistical measures depends on data type, distribution characteristics, and analytical objectives. This decision-making process is crucial for meaningful analysis and valid conclusions. Different data types and distributions require different approaches to summarization and analysis.\n\nFor nominal data, mode and frequency distributions are most appropriate, while means are meaningless. Ordinal data allows for median calculations and percentile rankings, but arithmetic means may not be interpretable. Quantitative data supports the full range of statistical measures, but distribution shape influences which measures are most informative.\n\nSkewed distributions make median more representative than mean for central tendency, while symmetric distributions allow mean to provide valuable insights. Outliers significantly impact means and standard deviations but have minimal effect on medians and interquartile ranges.\n\nSample size also influences measure selection. Small samples may not reliably estimate population parameters, while large samples enable more sophisticated analyses. Understanding these relationships helps analysts choose appropriate methods and interpret results correctly, avoiding common pitfalls that lead to misleading conclusions.\n\nThe context and purpose of analysis further guide measure selection. Descriptive analysis might focus on summarizing current data, while inferential analysis aims to generalize findings to broader populations.",
            codeExample:
              "# Python: Choosing appropriate measures\nimport pandas as pd\nimport numpy as np\nfrom scipy import stats\n\n# Example with different data types\ndf = pd.DataFrame({\n    'satisfaction': ['Low', 'Medium', 'High', 'Medium', 'High'],  # Ordinal\n    'income': [45000, 52000, 48000, 150000, 51000],              # Quantitative (with outlier)\n    'department': ['Sales', 'IT', 'Sales', 'Finance', 'IT']      # Nominal\n})\n\n# Appropriate measures for each type\nprint('Satisfaction (ordinal) - Mode:', df['satisfaction'].mode()[0])\nprint('Income - Median (robust to outlier):', df['income'].median())\nprint('Income - Mean (affected by outlier):', df['income'].mean())\nprint('Department (nominal) - Frequency:')\nprint(df['department'].value_counts())",
            realWorldApplication:
              "Marketing analytics demonstrates the importance of choosing appropriate statistical measures. When analyzing customer satisfaction surveys (ordinal data), median satisfaction scores provide better insights than means, especially with skewed responses. For customer lifetime value (continuous data with outliers), median values guide typical customer strategies while means inform revenue projections. Product category preferences (nominal data) require frequency analysis rather than averages. Proper measure selection ensures marketing campaigns target the right segments with appropriate messaging and budget allocation.",
          },
        ],
        quiz: [
          {
            question:
              "Which type of data represents categories with no inherent order?",
            options: ["Ordinal", "Nominal", "Discrete", "Continuous"],
            correctAnswer: 1,
            explanation:
              "Nominal data represents categories without any inherent order or ranking, such as colors, gender, or brand names.",
          },
          {
            question:
              "When data is heavily skewed, which measure of central tendency is most appropriate?",
            options: ["Mean", "Median", "Mode", "Range"],
            correctAnswer: 1,
            explanation:
              "The median is less affected by outliers and extreme values, making it more representative of the center in skewed distributions.",
          },
          {
            question:
              "What is the main difference between a population and a sample?",
            options: [
              "Population is smaller than sample",
              "Sample includes all possible observations, population is a subset",
              "Population includes all observations of interest, sample is a subset",
              "There is no difference",
            ],
            correctAnswer: 2,
            explanation:
              "A population includes all individuals or observations of interest, while a sample is a subset of the population that we actually study.",
          },
          {
            question:
              "Which Python library is primarily used for basic statistical calculations?",
            options: ["Matplotlib", "NumPy", "Seaborn", "Requests"],
            correctAnswer: 1,
            explanation:
              "NumPy provides fundamental mathematical and statistical functions, serving as the foundation for most statistical calculations in Python.",
          },
          {
            question:
              "For nominal data like favorite colors, which statistical measure is most meaningful?",
            options: ["Mean", "Standard deviation", "Mode", "Median"],
            correctAnswer: 2,
            explanation:
              "Mode (most frequently occurring value) is the only measure of central tendency that makes sense for nominal data, as you cannot calculate means or medians for categories without numerical meaning.",
          },
          {
            question:
              "What type of data is 'customer satisfaction rating on a scale of 1-5'?",
            options: [
              "Nominal",
              "Ordinal",
              "Discrete quantitative",
              "Continuous quantitative",
            ],
            correctAnswer: 1,
            explanation:
              "Customer satisfaction ratings have a meaningful order (1 < 2 < 3 < 4 < 5) but the intervals between ratings may not be equal, making it ordinal data.",
          },
          {
            question: "Which measure of spread is most affected by outliers?",
            options: [
              "Interquartile Range (IQR)",
              "Range",
              "Standard Deviation",
              "Median Absolute Deviation",
            ],
            correctAnswer: 2,
            explanation:
              "Standard deviation uses squared differences from the mean, making it highly sensitive to outliers. Extreme values have a disproportionate impact on the calculation.",
          },
          {
            question:
              "In a normal distribution, approximately what percentage of data falls within one standard deviation of the mean?",
            options: ["50%", "68%", "95%", "99.7%"],
            correctAnswer: 1,
            explanation:
              "In a normal distribution, approximately 68% of data falls within one standard deviation of the mean (μ ± σ). This is part of the empirical rule.",
          },
          {
            question: "What does a variance of 0 indicate about a dataset?",
            options: [
              "The data is normally distributed",
              "All values are the same",
              "The mean equals the median",
              "There are no outliers",
            ],
            correctAnswer: 1,
            explanation:
              "A variance of 0 means there is no variability in the data - all values are identical to the mean, indicating all data points are the same.",
          },
          {
            question:
              "Which sampling method ensures every individual in the population has an equal chance of being selected?",
            options: [
              "Stratified sampling",
              "Cluster sampling",
              "Simple random sampling",
              "Systematic sampling",
            ],
            correctAnswer: 2,
            explanation:
              "Simple random sampling gives every individual in the population an equal probability of being selected, making it the most basic form of probability sampling.",
          },
          {
            question:
              "What is the relationship between sample size and sampling error?",
            options: [
              "They are unrelated",
              "Larger samples have larger sampling error",
              "Larger samples have smaller sampling error",
              "The relationship depends on the population size",
            ],
            correctAnswer: 2,
            explanation:
              "As sample size increases, sampling error decreases. This is because larger samples provide more information and better estimates of population parameters.",
          },
          {
            question:
              "In Python pandas, which function provides a quick summary of descriptive statistics?",
            options: [
              "df.info()",
              "df.describe()",
              "df.head()",
              "df.summary()",
            ],
            correctAnswer: 1,
            explanation:
              "The describe() function in pandas provides count, mean, std, min, 25%, 50%, 75%, and max for numerical columns, giving a comprehensive statistical summary.",
          },
          {
            question: "What type of data is 'number of children in a family'?",
            options: [
              "Nominal",
              "Ordinal",
              "Discrete quantitative",
              "Continuous quantitative",
            ],
            correctAnswer: 2,
            explanation:
              "Number of children is countable (0, 1, 2, 3...) and represents distinct, separate values, making it discrete quantitative data.",
          },
          {
            question:
              "Which measure is most appropriate for describing the center of a highly right-skewed distribution?",
            options: ["Mean", "Median", "Mode", "Midrange"],
            correctAnswer: 1,
            explanation:
              "In right-skewed distributions, the mean is pulled toward the tail by extreme values, making the median a more representative measure of the center.",
          },
          {
            question:
              "What does the Central Limit Theorem state about sample means?",
            options: [
              "Sample means are always normally distributed",
              "Sample means approach normal distribution as sample size increases",
              "Sample means equal population means",
              "Sample means have zero variance",
            ],
            correctAnswer: 1,
            explanation:
              "The Central Limit Theorem states that the distribution of sample means approaches a normal distribution as sample size increases, regardless of the population distribution shape.",
          },
          {
            question:
              "In descriptive statistics, what does 'bimodal' refer to?",
            options: [
              "Two different means",
              "Two peaks in the distribution",
              "Two standard deviations",
              "Two different samples",
            ],
            correctAnswer: 1,
            explanation:
              "A bimodal distribution has two distinct peaks or modes, indicating two different values that occur most frequently in the dataset.",
          },
          {
            question:
              "Which Python function calculates the sample standard deviation (with Bessel's correction)?",
            options: [
              "np.std(data)",
              "np.std(data, ddof=1)",
              "np.var(data)",
              "np.mean(data)",
            ],
            correctAnswer: 1,
            explanation:
              "Using ddof=1 (delta degrees of freedom) applies Bessel's correction, dividing by (n-1) instead of n, which gives the sample standard deviation.",
          },
          {
            question:
              "What is the primary advantage of using the median over the mean?",
            options: [
              "Easier to calculate",
              "Always larger than the mean",
              "Less affected by outliers",
              "Works with categorical data",
            ],
            correctAnswer: 2,
            explanation:
              "The median is robust to outliers because it only depends on the middle value(s) when data is ordered, unlike the mean which uses all values in its calculation.",
          },
          {
            question:
              "In a box plot, what do the 'whiskers' typically represent?",
            options: [
              "Mean ± standard deviation",
              "Data within 1.5 × IQR from quartiles",
              "Minimum and maximum values",
              "95% confidence interval",
            ],
            correctAnswer: 1,
            explanation:
              "Box plot whiskers typically extend to the furthest points that are within 1.5 × IQR from the first and third quartiles. Points beyond this are often shown as outliers.",
          },
          {
            question: "What does a correlation coefficient of -0.85 indicate?",
            options: [
              "Weak negative relationship",
              "Strong negative relationship",
              "No relationship",
              "Strong positive relationship",
            ],
            correctAnswer: 1,
            explanation:
              "A correlation coefficient of -0.85 indicates a strong negative linear relationship, as it's close to -1 and negative, meaning as one variable increases, the other tends to decrease.",
          },
          {
            question:
              "Which measure of central tendency is most appropriate for categorical data?",
            options: ["Mean", "Median", "Mode", "Range"],
            correctAnswer: 2,
            explanation:
              "Mode is the only measure of central tendency that can be used with categorical data, as it simply identifies the most frequently occurring category.",
          },
          {
            question:
              "What is the purpose of data standardization (z-score transformation)?",
            options: [
              "To remove outliers",
              "To make data normally distributed",
              "To scale data to have mean 0 and standard deviation 1",
              "To convert categorical to numerical data",
            ],
            correctAnswer: 2,
            explanation:
              "Standardization transforms data to have a mean of 0 and standard deviation of 1, allowing comparison of variables with different scales and units.",
          },
          {
            question: "In hypothesis testing, what does a p-value represent?",
            options: [
              "The probability that the null hypothesis is true",
              "The probability of observing the data given the null hypothesis is true",
              "The probability that the alternative hypothesis is true",
              "The confidence level of the test",
            ],
            correctAnswer: 1,
            explanation:
              "A p-value is the probability of observing the test statistic (or more extreme) assuming the null hypothesis is true. It's not the probability that the hypothesis itself is true.",
          },
          {
            question:
              "What is the difference between a parameter and a statistic?",
            options: [
              "Parameters are calculated, statistics are estimated",
              "Parameters describe populations, statistics describe samples",
              "Parameters are always larger than statistics",
              "There is no difference",
            ],
            correctAnswer: 1,
            explanation:
              "Parameters are numerical characteristics of populations (usually unknown), while statistics are numerical characteristics calculated from samples to estimate parameters.",
          },
          {
            question:
              "Which type of sampling might introduce bias if the population has a natural ordering?",
            options: [
              "Simple random sampling",
              "Stratified sampling",
              "Systematic sampling",
              "Cluster sampling",
            ],
            correctAnswer: 2,
            explanation:
              "Systematic sampling selects every kth element, which can introduce bias if there's a periodic pattern in the population that aligns with the sampling interval.",
          },
          {
            question: "What does the coefficient of variation measure?",
            options: [
              "Absolute variability",
              "Relative variability compared to the mean",
              "The relationship between two variables",
              "The shape of the distribution",
            ],
            correctAnswer: 1,
            explanation:
              "The coefficient of variation (CV = σ/μ) measures relative variability by expressing the standard deviation as a percentage of the mean, allowing comparison across different scales.",
          },
        ],
      },
    },
    {
      id: "data-visualization",
      title: "Data Visualization Fundamentals",
      summary:
        "Learn to create compelling visualizations that tell stories with data using Python libraries and best practices.",
      difficulty: "Beginner",
      duration: "3-4 hours",
      learningObjectives: [
        "Create effective charts and graphs using matplotlib and seaborn",
        "Choose appropriate visualization types for different data",
        "Apply design principles for clear data communication",
        "Build interactive visualizations with plotly",
        "Avoid common visualization pitfalls",
      ],
      topics: [
        "Chart Types and When to Use Them",
        "Matplotlib and Seaborn Basics",
        "Color Theory and Design Principles",
        "Interactive Visualizations with Plotly",
        "Dashboard Creation Fundamentals",
      ],
      relatedProjects: ["Sales Dashboard", "COVID-19 Data Explorer"],
      icon: <BarChart3 className="h-6 w-6" />,
      color: "from-green-500 to-emerald-500",
      detailedContent: {
        articles: [
          {
            title:
              "Chart Types and When to Use Them: The Foundation of Visual Communication",
            content:
              "Choosing the right chart type is fundamental to effective data visualization. Each chart type serves a specific purpose and is optimized for different kinds of data relationships and analytical questions. Understanding when to use each type ensures your visualizations communicate insights clearly and accurately.\n\nBar charts excel at comparing categorical data, making them perfect for showing sales by region or survey responses by category. Line charts are ideal for displaying trends over time, such as stock prices or website traffic patterns. Scatter plots reveal relationships between two continuous variables, helping identify correlations and outliers in datasets.\n\nHistograms show the distribution of a single continuous variable, revealing patterns like skewness or multiple peaks. Box plots provide a comprehensive view of data distribution, highlighting median, quartiles, and outliers simultaneously. Heatmaps are powerful for showing correlations between multiple variables or patterns in two-dimensional data.\n\nPie charts, while popular, should be used sparingly and only for showing parts of a whole with few categories (ideally 5 or fewer). For more complex compositions, stacked bar charts or treemaps often provide clearer insights. The key is matching your chart type to your data structure and the story you want to tell.",
            codeExample:
              "# Python: Creating different chart types with matplotlib and seaborn\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\nimport numpy as np\n\n# Sample data\ndata = pd.DataFrame({\n    'category': ['A', 'B', 'C', 'D'],\n    'values': [23, 45, 56, 78],\n    'time': pd.date_range('2024-01-01', periods=4, freq='M')\n})\n\n# Create subplots for different chart types\nfig, axes = plt.subplots(2, 2, figsize=(12, 10))\n\n# Bar chart\naxes[0,0].bar(data['category'], data['values'])\naxes[0,0].set_title('Bar Chart: Categories vs Values')\n\n# Line chart\naxes[0,1].plot(data['time'], data['values'], marker='o')\naxes[0,1].set_title('Line Chart: Values Over Time')\n\n# Histogram\nnp.random.seed(42)\nrandom_data = np.random.normal(50, 15, 1000)\naxes[1,0].hist(random_data, bins=30, alpha=0.7)\naxes[1,0].set_title('Histogram: Data Distribution')\n\n# Scatter plot\nx = np.random.randn(100)\ny = 2 * x + np.random.randn(100)\naxes[1,1].scatter(x, y, alpha=0.6)\naxes[1,1].set_title('Scatter Plot: X vs Y Relationship')\n\nplt.tight_layout()\nplt.show()",
            realWorldApplication:
              "Netflix uses sophisticated chart selection to optimize their user interface and business analytics. Their recommendation algorithms are visualized using heatmaps to show user-content interaction patterns, helping identify trending content and user preferences. Line charts track viewing metrics over time to detect seasonal patterns and content performance. Bar charts compare content performance across different regions and demographics. The company's A/B testing results are often displayed using box plots to compare user engagement metrics between different interface designs, directly impacting user experience and revenue optimization.",
          },
          {
            title: "Matplotlib and Seaborn: Your Python Visualization Toolkit",
            content:
              "Matplotlib serves as the foundational plotting library in Python, providing fine-grained control over every aspect of your visualizations. While powerful, it requires more code for complex plots. Seaborn builds on matplotlib, offering a higher-level interface with beautiful default styles and specialized statistical visualizations.\n\nMatplotlib's object-oriented approach gives you complete control over figure elements. You can customize colors, fonts, axes, legends, and annotations with precision. This flexibility makes it ideal for creating publication-ready figures and custom visualizations that match specific brand guidelines or academic requirements.\n\nSeaborn excels at statistical visualizations and works seamlessly with pandas DataFrames. It automatically handles many common tasks like grouping data, calculating statistics, and choosing appropriate color palettes. Built-in functions like sns.pairplot() and sns.heatmap() can create complex multi-panel visualizations with minimal code.\n\nBoth libraries integrate well with Jupyter notebooks and support interactive backends. Understanding when to use each library—matplotlib for custom control, seaborn for statistical elegance—will make you a more effective data visualizer. Many professionals use them together, leveraging seaborn for quick exploration and matplotlib for final customization.",
            codeExample:
              "# Comparing matplotlib and seaborn approaches\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\nimport numpy as np\n\n# Create sample dataset\nnp.random.seed(42)\ndata = pd.DataFrame({\n    'group': np.repeat(['A', 'B', 'C'], 100),\n    'value': np.concatenate([\n        np.random.normal(20, 5, 100),\n        np.random.normal(30, 7, 100),\n        np.random.normal(25, 4, 100)\n    ]),\n    'category': np.tile(['X', 'Y'], 150)\n})\n\n# Matplotlib approach (more control, more code)\nfig, (ax1, ax2) = plt.subplots(1, 2, figsize=(14, 6))\n\n# Manual grouping and plotting\nfor group in ['A', 'B', 'C']:\n    group_data = data[data['group'] == group]['value']\n    ax1.hist(group_data, alpha=0.7, label=f'Group {group}')\nax1.set_title('Matplotlib: Manual Histogram')\nax1.legend()\n\n# Seaborn approach (less code, automatic styling)\nsns.histplot(data=data, x='value', hue='group', ax=ax2, alpha=0.7)\nax2.set_title('Seaborn: Automatic Histogram')\n\nplt.tight_layout()\nplt.show()\n\n# Seaborn's statistical power\nsns.boxplot(data=data, x='group', y='value', hue='category')\nplt.title('Seaborn: Statistical Visualization')\nplt.show()",
            realWorldApplication:
              "Financial institutions like Goldman Sachs use matplotlib and seaborn extensively for risk analysis and client reporting. Matplotlib creates custom branded charts for client presentations, with precise control over colors, fonts, and layouts to match corporate identity. Seaborn generates statistical visualizations for internal risk assessment, including correlation heatmaps of asset classes, distribution plots of portfolio returns, and regression plots showing factor exposures. The combination allows analysts to quickly explore data with seaborn's statistical functions, then create polished client-ready visualizations with matplotlib's customization capabilities, supporting billions of dollars in investment decisions.",
          },
          {
            title:
              "Color Theory and Design Principles: Making Data Beautiful and Accessible",
            content:
              "Effective data visualization goes beyond choosing the right chart type—it requires understanding how color, typography, and layout work together to communicate insights clearly. Color theory provides the foundation for creating visualizations that are both aesthetically pleasing and functionally effective.\n\nColor serves multiple purposes in data visualization: encoding data values, grouping related elements, and directing attention to key insights. Sequential color schemes work best for ordered data like temperature or income levels, using gradients from light to dark. Diverging schemes are ideal for data with a meaningful center point, like survey responses ranging from strongly disagree to strongly agree. Categorical schemes use distinct colors for unordered groups.\n\nAccessibility is crucial—approximately 8% of men and 0.5% of women have some form of color vision deficiency. Using colorblind-friendly palettes and incorporating additional visual cues like patterns or shapes ensures your visualizations are inclusive. Tools like ColorBrewer and Seaborn's built-in palettes provide scientifically-tested color schemes.\n\nDesign principles like contrast, alignment, and white space enhance readability. High contrast between text and background improves legibility, while consistent alignment creates visual harmony. Strategic use of white space prevents cognitive overload and guides the viewer's attention to the most important elements of your visualization.",
            codeExample:
              "# Python: Implementing color theory and design principles\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nimport pandas as pd\nimport numpy as np\nfrom matplotlib.colors import LinearSegmentedColormap\n\n# Create sample data\nnp.random.seed(42)\ndata = pd.DataFrame({\n    'x': np.random.randn(100),\n    'y': np.random.randn(100),\n    'category': np.random.choice(['A', 'B', 'C', 'D'], 100),\n    'value': np.random.uniform(0, 100, 100)\n})\n\n# Set up the plotting style\nsns.set_style(\"whitegrid\")\nfig, axes = plt.subplots(2, 2, figsize=(15, 12))\n\n# 1. Colorblind-friendly categorical palette\ncolorblind_palette = sns.color_palette(\"colorblind\")\nsns.scatterplot(data=data, x='x', y='y', hue='category', \n                palette=colorblind_palette, ax=axes[0,0], s=60)\naxes[0,0].set_title('Colorblind-Friendly Categorical Colors', fontsize=14, pad=20)\n\n# 2. Sequential color scheme for continuous data\nsns.scatterplot(data=data, x='x', y='y', hue='value', \n                palette='viridis', ax=axes[0,1], s=60)\naxes[0,1].set_title('Sequential Colors for Continuous Data', fontsize=14, pad=20)\n\n# 3. Diverging color scheme\ndata['centered_value'] = data['value'] - data['value'].mean()\nsns.scatterplot(data=data, x='x', y='y', hue='centered_value', \n                palette='RdBu_r', ax=axes[1,0], s=60)\naxes[1,0].set_title('Diverging Colors for Centered Data', fontsize=14, pad=20)\n\n# 4. High contrast design with minimal colors\naxes[1,1].scatter(data['x'], data['y'], c='#2E86AB', alpha=0.7, s=60, edgecolors='white', linewidth=0.5)\naxes[1,1].set_facecolor('#F8F9FA')\naxes[1,1].grid(True, alpha=0.3)\naxes[1,1].set_title('High Contrast Minimal Design', fontsize=14, pad=20)\n\n# Apply consistent styling\nfor ax in axes.flat:\n    ax.spines['top'].set_visible(False)\n    ax.spines['right'].set_visible(False)\n    ax.tick_params(labelsize=10)\n\nplt.tight_layout(pad=3.0)\nplt.show()",
            realWorldApplication:
              "Spotify's data visualization team applies color theory principles across their platform to enhance user experience and drive engagement. Their \"Spotify Wrapped\" annual feature uses carefully chosen color palettes that reflect music genres and personal listening patterns—warm colors for energetic music, cool colors for calm genres. The company's internal analytics dashboards use colorblind-friendly palettes to ensure all employees can interpret streaming data, user engagement metrics, and market trends accurately. Their playlist cover art generation algorithm incorporates color psychology, using vibrant colors for workout playlists and muted tones for sleep music, directly influencing user behavior and playlist engagement rates.",
          },
          {
            title:
              "Interactive Visualizations with Plotly: Bringing Data to Life",
            content:
              "Interactive visualizations transform static charts into engaging, explorable experiences that allow users to discover insights through direct manipulation. Plotly, a powerful Python library, enables the creation of interactive plots that work seamlessly in web browsers, Jupyter notebooks, and standalone applications.\n\nInteractivity serves multiple purposes: it allows users to explore different aspects of data without creating multiple static charts, enables drill-down capabilities for hierarchical data, and provides immediate feedback through hover information and dynamic filtering. Features like zooming, panning, and brushing let users focus on specific data regions of interest.\n\nPlotly's strength lies in its ability to create publication-quality interactive visualizations with minimal code. Built-in interactions include hover tooltips, click events, and selection tools. Advanced features like crossfilter-style linked brushing and animated transitions can reveal temporal patterns and relationships that static visualizations cannot capture.\n\nThe library supports a wide range of chart types, from basic scatter plots to complex 3D surfaces and geographic maps. Integration with Dash allows you to build full-featured web applications around your visualizations, creating dashboards that stakeholders can use to explore data independently. This democratization of data exploration is particularly valuable in business environments where non-technical users need to interact with complex datasets.",
            codeExample:
              "# Python: Creating interactive visualizations with Plotly\nimport plotly.express as px\nimport plotly.graph_objects as go\nfrom plotly.subplots import make_subplots\nimport pandas as pd\nimport numpy as np\n\n# Create sample time series data\nnp.random.seed(42)\ndates = pd.date_range('2020-01-01', periods=365, freq='D')\ndata = pd.DataFrame({\n    'date': dates,\n    'sales': np.cumsum(np.random.randn(365)) + 100,\n    'marketing_spend': np.random.uniform(1000, 5000, 365),\n    'region': np.random.choice(['North', 'South', 'East', 'West'], 365),\n    'product': np.random.choice(['A', 'B', 'C'], 365)\n})\n\n# 1. Interactive time series with hover information\nfig1 = px.line(data, x='date', y='sales', \n               title='Interactive Sales Over Time',\n               hover_data=['marketing_spend', 'region'])\nfig1.update_layout(hovermode='x unified')\nfig1.show()\n\n# 2. Interactive scatter plot with animation\nfig2 = px.scatter(data, x='marketing_spend', y='sales', \n                  color='region', size='sales',\n                  animation_frame=data['date'].dt.month,\n                  title='Marketing Spend vs Sales by Region (Animated)',\n                  hover_name='product')\nfig2.show()\n\n# 3. Interactive subplot with crossfilter\nfig3 = make_subplots(rows=2, cols=1, \n                     subplot_titles=['Sales Trend', 'Marketing Spend Distribution'])\n\n# Add traces\nfig3.add_trace(go.Scatter(x=data['date'], y=data['sales'], \n                          name='Sales', mode='lines'), row=1, col=1)\nfig3.add_trace(go.Histogram(x=data['marketing_spend'], \n                            name='Marketing Spend'), row=2, col=1)\n\nfig3.update_layout(title='Interactive Dashboard with Multiple Views')\nfig3.show()",
            realWorldApplication:
              "Uber uses Plotly extensively for their real-time operational dashboards that monitor millions of rides globally. Their surge pricing algorithms are visualized through interactive heatmaps that show demand patterns across cities, allowing operations teams to predict and respond to demand spikes. Interactive time series charts track driver availability, ride completion rates, and customer satisfaction scores, with drill-down capabilities to analyze specific geographic regions or time periods. The company's data science teams use Plotly's animation features to visualize traffic flow patterns and optimize routing algorithms, directly impacting ride efficiency and reducing customer wait times across their global platform.",
          },
          {
            title:
              "Dashboard Creation Fundamentals: Designing for Decision Making",
            content:
              "Effective dashboards transform raw data into actionable insights by presenting key metrics in a clear, organized, and visually appealing format. The goal is not just to display data, but to facilitate quick decision-making and highlight trends, anomalies, and opportunities that require attention.\n\nDashboard design follows the principle of progressive disclosure—start with high-level KPIs and allow users to drill down into details as needed. The most critical metrics should be prominently displayed using large, clear visualizations, while supporting details can be shown in smaller charts or tables. Consistent layout and navigation patterns help users quickly find the information they need.\n\nColor coding and visual hierarchy guide attention to the most important information. Red typically indicates problems or alerts, green shows positive performance, and neutral colors present baseline information. Consistent use of these conventions across all dashboard elements creates an intuitive user experience.\n\nReal-time updates and interactivity are crucial for operational dashboards. Users should be able to filter data by time periods, regions, or other relevant dimensions. Responsive design ensures dashboards work effectively on different screen sizes, from large monitors in control rooms to mobile devices for executives on the go. The key is balancing information density with clarity—showing enough detail to be useful without overwhelming the user.",
            codeExample:
              "# Python: Creating a comprehensive dashboard with Plotly Dash\nimport dash\nfrom dash import dcc, html, Input, Output\nimport plotly.express as px\nimport plotly.graph_objects as go\nimport pandas as pd\nimport numpy as np\nfrom datetime import datetime, timedelta\n\n# Generate sample business data\nnp.random.seed(42)\ndate_range = pd.date_range(start='2023-01-01', end='2024-01-01', freq='D')\ndata = pd.DataFrame({\n    'date': date_range,\n    'revenue': np.cumsum(np.random.randn(len(date_range))) * 1000 + 50000,\n    'users': np.cumsum(np.random.randn(len(date_range))) * 100 + 10000,\n    'conversion_rate': np.random.uniform(0.02, 0.08, len(date_range)),\n    'region': np.random.choice(['North', 'South', 'East', 'West'], len(date_range))\n})\n\n# Initialize Dash app\napp = dash.Dash(__name__)\n\n# Define dashboard layout\napp.layout = html.Div([\n    # Header\n    html.Div([\n        html.H1('Business Performance Dashboard', \n                style={'textAlign': 'center', 'color': '#2E86AB', 'marginBottom': 30})\n    ]),\n    \n    # KPI Cards\n    html.Div([\n        html.Div([\n            html.H3(f\"${data['revenue'].iloc[-1]:,.0f}\", style={'color': '#28A745'}),\n            html.P('Current Revenue')\n        ], className='kpi-card', style={'width': '23%', 'display': 'inline-block', \n                                        'margin': '1%', 'padding': '20px', \n                                        'backgroundColor': '#F8F9FA', 'borderRadius': '10px'}),\n        \n        html.Div([\n            html.H3(f\"{data['users'].iloc[-1]:,.0f}\", style={'color': '#007BFF'}),\n            html.P('Active Users')\n        ], className='kpi-card', style={'width': '23%', 'display': 'inline-block', \n                                        'margin': '1%', 'padding': '20px',\n                                        'backgroundColor': '#F8F9FA', 'borderRadius': '10px'}),\n    ]),\n    \n    # Interactive filters\n    html.Div([\n        dcc.DatePickerRange(\n            id='date-picker',\n            start_date=data['date'].min(),\n            end_date=data['date'].max(),\n            display_format='YYYY-MM-DD'\n        ),\n        dcc.Dropdown(\n            id='region-dropdown',\n            options=[{'label': region, 'value': region} for region in data['region'].unique()],\n            value=data['region'].unique().tolist(),\n            multi=True\n        )\n    ], style={'margin': '20px'}),\n    \n    # Charts\n    html.Div([\n        dcc.Graph(id='revenue-chart'),\n        dcc.Graph(id='conversion-chart')\n    ])\n])\n\n# Callback for interactivity\n@app.callback(\n    [Output('revenue-chart', 'figure'),\n     Output('conversion-chart', 'figure')],\n    [Input('date-picker', 'start_date'),\n     Input('date-picker', 'end_date'),\n     Input('region-dropdown', 'value')]\n)\ndef update_charts(start_date, end_date, selected_regions):\n    filtered_data = data[\n        (data['date'] >= start_date) & \n        (data['date'] <= end_date) &\n        (data['region'].isin(selected_regions))\n    ]\n    \n    revenue_fig = px.line(filtered_data, x='date', y='revenue', \n                          title='Revenue Trend Over Time')\n    \n    conversion_fig = px.scatter(filtered_data, x='users', y='conversion_rate',\n                                color='region', title='Users vs Conversion Rate')\n    \n    return revenue_fig, conversion_fig\n\nif __name__ == '__main__':\n    app.run_server(debug=True)",
            realWorldApplication:
              "Tesla's manufacturing dashboards exemplify world-class dashboard design for operational excellence. Their Gigafactory dashboards display real-time production metrics, quality control data, and supply chain status across multiple facilities globally. Executive dashboards show high-level KPIs like daily production targets, delivery numbers, and energy efficiency metrics, while operational dashboards provide detailed machine-level data for factory floor managers. The dashboards use color-coded alerts to highlight production bottlenecks, quality issues, or supply chain disruptions, enabling rapid response to maintain their aggressive production schedules. Interactive filtering allows managers to drill down from global metrics to specific production lines, directly supporting Tesla's goal of scaling sustainable transportation worldwide.",
          },
        ],
        quiz: [
          {
            question:
              "Which chart type is most appropriate for showing the relationship between two continuous variables?",
            options: ["Bar chart", "Pie chart", "Scatter plot", "Histogram"],
            correctAnswer: 2,
            explanation:
              "Scatter plots are specifically designed to show relationships between two continuous variables, allowing you to identify correlations, clusters, and outliers in the data.",
          },
          {
            question:
              "What is the main advantage of using Seaborn over Matplotlib?",
            options: [
              "Seaborn is faster for large datasets",
              "Seaborn provides higher-level statistical visualizations with better default styling",
              "Seaborn works with more data formats",
              "Seaborn creates interactive plots by default",
            ],
            correctAnswer: 1,
            explanation:
              "Seaborn builds on Matplotlib to provide higher-level statistical visualizations with beautiful default styles, making it easier to create attractive and informative plots with less code.",
          },
          {
            question:
              "Which color scheme is best for representing ordered data like temperature or income levels?",
            options: ["Categorical", "Sequential", "Diverging", "Random"],
            correctAnswer: 1,
            explanation:
              "Sequential color schemes use gradients from light to dark (or vice versa) to represent ordered data, making it easy to perceive the progression of values.",
          },
          {
            question:
              "What percentage of men have some form of color vision deficiency?",
            options: ["2%", "5%", "8%", "12%"],
            correctAnswer: 2,
            explanation:
              "Approximately 8% of men and 0.5% of women have some form of color vision deficiency, making it important to use colorblind-friendly palettes in visualizations.",
          },
          {
            question:
              "Which Python library is best for creating interactive web-based visualizations?",
            options: ["Matplotlib", "Seaborn", "Plotly", "Pandas"],
            correctAnswer: 2,
            explanation:
              "Plotly excels at creating interactive visualizations that work in web browsers, with features like hover tooltips, zooming, and animation that enhance user engagement.",
          },
          {
            question: "When should you use a pie chart?",
            options: [
              "To show trends over time",
              "To compare many categories",
              "To show parts of a whole with few categories (≤5)",
              "To display correlation between variables",
            ],
            correctAnswer: 2,
            explanation:
              "Pie charts should be used sparingly and only for showing parts of a whole with few categories (ideally 5 or fewer) to maintain clarity and readability.",
          },
          {
            question:
              "What is the primary purpose of using white space in data visualizations?",
            options: [
              "To save ink when printing",
              "To prevent cognitive overload and guide attention",
              "To make charts look more professional",
              "To reduce file size",
            ],
            correctAnswer: 1,
            explanation:
              "Strategic use of white space prevents cognitive overload and guides the viewer's attention to the most important elements of your visualization, improving comprehension.",
          },
          {
            question:
              "Which chart type is best for showing the distribution of a single continuous variable?",
            options: ["Bar chart", "Line chart", "Histogram", "Scatter plot"],
            correctAnswer: 2,
            explanation:
              "Histograms are specifically designed to show the distribution of a single continuous variable, revealing patterns like skewness, multiple peaks, or outliers.",
          },
          {
            question: "What does the 'hue' parameter do in Seaborn plots?",
            options: [
              "Changes the brightness of colors",
              "Groups data by a categorical variable using different colors",
              "Adjusts the transparency of points",
              "Changes the size of plot elements",
            ],
            correctAnswer: 1,
            explanation:
              "The 'hue' parameter in Seaborn groups data by a categorical variable and assigns different colors to each group, making it easy to compare categories within the same plot.",
          },
          {
            question:
              "Which design principle suggests starting with high-level KPIs in dashboard design?",
            options: [
              "Progressive disclosure",
              "Color theory",
              "Responsive design",
              "Visual hierarchy",
            ],
            correctAnswer: 0,
            explanation:
              "Progressive disclosure is the principle of starting with high-level KPIs and allowing users to drill down into details as needed, preventing information overload.",
          },
          {
            question: "What is the main benefit of using box plots?",
            options: [
              "They show exact data values",
              "They provide a comprehensive view of data distribution including median, quartiles, and outliers",
              "They work well with categorical data",
              "They show trends over time",
            ],
            correctAnswer: 1,
            explanation:
              "Box plots provide a comprehensive view of data distribution, simultaneously showing the median, quartiles, and outliers, making them excellent for comparing distributions across groups.",
          },
          {
            question:
              "Which color typically indicates problems or alerts in dashboard design?",
            options: ["Blue", "Green", "Red", "Yellow"],
            correctAnswer: 2,
            explanation:
              "Red is universally recognized as indicating problems, alerts, or negative performance in dashboard design, following common color conventions.",
          },
          {
            question: "What is the advantage of using diverging color schemes?",
            options: [
              "They work well for categorical data",
              "They are colorblind-friendly",
              "They highlight deviations from a central value",
              "They show sequential progression",
            ],
            correctAnswer: 2,
            explanation:
              "Diverging color schemes are ideal for data with a meaningful center point, using contrasting colors to highlight deviations above and below the central value.",
          },
          {
            question:
              "Which Plotly feature allows you to show changes in data over time through animation?",
            options: [
              "Hover tooltips",
              "Animation frames",
              "Crossfilter",
              "Subplots",
            ],
            correctAnswer: 1,
            explanation:
              "Animation frames in Plotly allow you to create animated visualizations that show how data changes over time, revealing temporal patterns and trends.",
          },
          {
            question:
              "What is the recommended maximum number of categories for effective pie chart visualization?",
            options: ["3", "5", "7", "10"],
            correctAnswer: 1,
            explanation:
              "Pie charts should ideally have 5 or fewer categories to maintain clarity and readability. Too many categories make it difficult to distinguish between slices.",
          },
          {
            question: "Which matplotlib function is used to create subplots?",
            options: [
              "plt.subplot()",
              "plt.subplots()",
              "plt.figure()",
              "plt.plot()",
            ],
            correctAnswer: 1,
            explanation:
              "plt.subplots() is the recommended function for creating multiple subplots in matplotlib, returning both figure and axes objects for easy manipulation.",
          },
          {
            question:
              "What does 'responsive design' mean in the context of dashboards?",
            options: [
              "Dashboards that update in real-time",
              "Dashboards that work on different screen sizes",
              "Dashboards that respond to user clicks",
              "Dashboards that load quickly",
            ],
            correctAnswer: 1,
            explanation:
              "Responsive design ensures dashboards work effectively on different screen sizes, from large monitors to mobile devices, adapting layout and content appropriately.",
          },
          {
            question:
              "Which seaborn function is best for creating correlation heatmaps?",
            options: [
              "sns.scatterplot()",
              "sns.lineplot()",
              "sns.heatmap()",
              "sns.barplot()",
            ],
            correctAnswer: 2,
            explanation:
              "sns.heatmap() is specifically designed for creating heatmaps, including correlation matrices, with built-in color mapping and annotation features.",
          },
          {
            question:
              "What is the primary purpose of hover tooltips in interactive visualizations?",
            options: [
              "To make charts look more modern",
              "To provide additional context and details on demand",
              "To reduce chart clutter",
              "To improve loading speed",
            ],
            correctAnswer: 1,
            explanation:
              "Hover tooltips provide additional context and details on demand without cluttering the main visualization, allowing users to explore data points of interest.",
          },
          {
            question:
              "Which principle helps prevent cognitive overload in data visualization?",
            options: [
              "Using as many colors as possible",
              "Including all available data",
              "Strategic use of white space and visual hierarchy",
              "Making all text the same size",
            ],
            correctAnswer: 2,
            explanation:
              "Strategic use of white space and visual hierarchy helps prevent cognitive overload by organizing information clearly and guiding attention to the most important elements.",
          },
        ],
      },
    },
    {
      id: "machine-learning-basics",
      title: "Machine Learning Fundamentals",
      summary:
        "Understand core ML concepts, algorithms, and when to apply different techniques for solving real-world problems.",
      difficulty: "Intermediate",
      duration: "4-5 hours",
      learningObjectives: [
        "Understand supervised vs unsupervised learning",
        "Implement basic ML algorithms from scratch",
        "Evaluate model performance using appropriate metrics",
        "Handle overfitting and underfitting",
        "Prepare data for machine learning models",
      ],
      topics: [
        "Supervised vs Unsupervised Learning",
        "Linear and Logistic Regression",
        "Decision Trees and Random Forests",
        "Model Evaluation and Cross-Validation",
        "Feature Engineering Basics",
      ],
      relatedProjects: ["House Price Predictor", "Customer Segmentation"],
      icon: <Brain className="h-6 w-6" />,
      color: "from-purple-500 to-pink-500",
      detailedContent: {
        articles: [
          {
            title:
              "Supervised vs Unsupervised Learning: The Foundation of Machine Learning",
            content:
              "Machine learning algorithms are broadly categorized into two fundamental paradigms: supervised and unsupervised learning. Understanding this distinction is crucial for selecting the right approach for your data science problems.\n\nSupervised learning algorithms learn from labeled training data, where both input features and correct output labels are provided. The algorithm's goal is to learn a mapping function from inputs to outputs that can generalize to new, unseen data. Common supervised learning tasks include classification (predicting categories like spam/not spam emails) and regression (predicting continuous values like house prices).\n\nPopular supervised learning algorithms include linear regression for continuous predictions, logistic regression for binary classification, decision trees for interpretable models, and support vector machines for complex decision boundaries. The key advantage of supervised learning is that performance can be measured objectively by comparing predictions to known correct answers.\n\nUnsupervised learning, in contrast, works with unlabeled data where only input features are available. These algorithms must discover hidden patterns, structures, or relationships within the data without explicit guidance about what to look for. Common unsupervised tasks include clustering (grouping similar data points), dimensionality reduction (simplifying data while preserving important information), and association rule learning (finding relationships between variables).\n\nThe choice between supervised and unsupervised learning depends on your data availability and business objectives. If you have labeled examples of the outcome you want to predict, supervised learning is typically the way to go. If you're exploring data to understand its structure or segment customers without predefined categories, unsupervised learning provides valuable insights.",
            codeExample:
              "# Python: Supervised vs Unsupervised Learning Examples\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.cluster import KMeans\nfrom sklearn.datasets import make_classification, make_blobs\nimport numpy as np\nimport matplotlib.pyplot as plt\n\n# SUPERVISED LEARNING EXAMPLE\n# Generate sample data with labels\nX_supervised, y_supervised = make_classification(n_samples=1000, n_features=2, \n                                                n_redundant=0, n_informative=2,\n                                                random_state=42)\n\n# Split data into training and testing sets\nX_train, X_test, y_train, y_test = train_test_split(X_supervised, y_supervised, \n                                                    test_size=0.2, random_state=42)\n\n# Train a supervised model (Logistic Regression)\nfrom sklearn.linear_model import LogisticRegression\nsupervised_model = LogisticRegression()\nsupervised_model.fit(X_train, y_train)\n\n# Make predictions and evaluate\naccuracy = supervised_model.score(X_test, y_test)\nprint(f'Supervised Learning Accuracy: {accuracy:.3f}')\n\n# UNSUPERVISED LEARNING EXAMPLE\n# Generate sample data without labels\nX_unsupervised, _ = make_blobs(n_samples=300, centers=4, n_features=2,\n                               random_state=42, cluster_std=0.60)\n\n# Apply clustering (unsupervised)\nunsupervised_model = KMeans(n_clusters=4, random_state=42)\nclusters = unsupervised_model.fit_predict(X_unsupervised)\n\n# Visualize results\nplt.figure(figsize=(12, 5))\n\n# Plot supervised learning results\nplt.subplot(1, 2, 1)\nplt.scatter(X_test[:, 0], X_test[:, 1], c=y_test, cmap='viridis')\nplt.title('Supervised Learning: Known Labels')\nplt.xlabel('Feature 1')\nplt.ylabel('Feature 2')\n\n# Plot unsupervised learning results\nplt.subplot(1, 2, 2)\nplt.scatter(X_unsupervised[:, 0], X_unsupervised[:, 1], c=clusters, cmap='viridis')\nplt.title('Unsupervised Learning: Discovered Clusters')\nplt.xlabel('Feature 1')\nplt.ylabel('Feature 2')\n\nplt.tight_layout()\nplt.show()",
            realWorldApplication:
              "Netflix exemplifies the power of both supervised and unsupervised learning in their recommendation system. Their supervised learning models predict user ratings for movies based on historical viewing data and user preferences, using labeled examples where users have explicitly rated content. Meanwhile, their unsupervised learning algorithms cluster users with similar viewing patterns and group movies by genre or theme, discovering hidden relationships without predefined categories. This hybrid approach enables Netflix to recommend content that users are likely to enjoy while also introducing them to new genres they might not have considered, directly contributing to their 80% content discovery rate and billions in revenue retention.",
          },
          {
            title:
              "Linear and Logistic Regression: The Building Blocks of Predictive Modeling",
            content:
              "Linear and logistic regression form the foundation of predictive modeling in machine learning. These algorithms are not only powerful in their own right but also provide essential intuition for understanding more complex models.\n\nLinear regression predicts continuous numerical outcomes by finding the best-fitting line through data points. The algorithm learns a linear relationship between input features and the target variable, expressed as y = mx + b for simple cases or y = β₀ + β₁x₁ + β₂x₂ + ... + βₙxₙ for multiple features. The 'best fit' is determined by minimizing the sum of squared errors between predicted and actual values.\n\nKey assumptions of linear regression include linearity (relationship between features and target is linear), independence of observations, homoscedasticity (constant variance of errors), and normality of residuals. When these assumptions are met, linear regression provides interpretable coefficients that show how much the target variable changes for each unit change in a feature.\n\nLogistic regression extends these concepts to classification problems by using the logistic function (sigmoid curve) to map any real number to a value between 0 and 1, representing probabilities. Instead of predicting values directly, logistic regression predicts the probability that an instance belongs to a particular class. The decision boundary is typically set at 0.5 probability.\n\nBoth algorithms use maximum likelihood estimation or gradient descent for optimization. Linear regression minimizes mean squared error, while logistic regression maximizes the likelihood of observing the given data. Understanding these fundamentals is crucial because many advanced algorithms build upon these concepts, including neural networks which can be viewed as stacked logistic regression units.",
            codeExample:
              "# Python: Linear and Logistic Regression Implementation\nimport numpy as np\nimport pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LinearRegression, LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.metrics import mean_squared_error, accuracy_score, classification_report\nimport matplotlib.pyplot as plt\n\n# LINEAR REGRESSION EXAMPLE\n# Generate sample data for house prices\nnp.random.seed(42)\nn_samples = 1000\nhouse_size = np.random.normal(2000, 500, n_samples)  # Square feet\nbedrooms = np.random.poisson(3, n_samples)  # Number of bedrooms\nage = np.random.uniform(0, 50, n_samples)  # House age\n\n# Create realistic price relationship\nprice = (house_size * 150 + bedrooms * 10000 - age * 1000 + \n         np.random.normal(0, 20000, n_samples))\n\n# Prepare data\nX_linear = np.column_stack([house_size, bedrooms, age])\ny_linear = price\n\n# Split and train\nX_train_lin, X_test_lin, y_train_lin, y_test_lin = train_test_split(\n    X_linear, y_linear, test_size=0.2, random_state=42)\n\n# Train linear regression\nlinear_model = LinearRegression()\nlinear_model.fit(X_train_lin, y_train_lin)\n\n# Make predictions\ny_pred_lin = linear_model.predict(X_test_lin)\nmse = mean_squared_error(y_test_lin, y_pred_lin)\n\nprint('LINEAR REGRESSION RESULTS:')\nprint(f'Mean Squared Error: ${mse:,.2f}')\nprint(f'Coefficients: Size={linear_model.coef_[0]:.2f}, Bedrooms={linear_model.coef_[1]:.2f}, Age={linear_model.coef_[2]:.2f}')\nprint(f'Intercept: ${linear_model.intercept_:.2f}')\n\n# LOGISTIC REGRESSION EXAMPLE\n# Generate sample data for email classification\nnp.random.seed(42)\nn_emails = 1000\n\n# Features: word counts, email length, sender reputation\nword_count_urgent = np.random.poisson(5, n_emails)\nemail_length = np.random.normal(200, 100, n_emails)\nsender_reputation = np.random.uniform(0, 10, n_emails)\n\n# Create spam probability (higher urgent words + longer emails + low reputation = more likely spam)\nspam_probability = (word_count_urgent * 0.3 + email_length * 0.001 - sender_reputation * 0.2)\nspam_labels = (spam_probability + np.random.normal(0, 1, n_emails)) > 2\n\n# Prepare data\nX_logistic = np.column_stack([word_count_urgent, email_length, sender_reputation])\ny_logistic = spam_labels.astype(int)\n\n# Split and scale data\nX_train_log, X_test_log, y_train_log, y_test_log = train_test_split(\n    X_logistic, y_logistic, test_size=0.2, random_state=42)\n\nscaler = StandardScaler()\nX_train_log_scaled = scaler.fit_transform(X_train_log)\nX_test_log_scaled = scaler.transform(X_test_log)\n\n# Train logistic regression\nlogistic_model = LogisticRegression(random_state=42)\nlogistic_model.fit(X_train_log_scaled, y_train_log)\n\n# Make predictions\ny_pred_log = logistic_model.predict(X_test_log_scaled)\ny_pred_proba = logistic_model.predict_proba(X_test_log_scaled)[:, 1]\n\naccuracy = accuracy_score(y_test_log, y_pred_log)\n\nprint('\nLOGISTIC REGRESSION RESULTS:')\nprint(f'Accuracy: {accuracy:.3f}')\nprint(f'Sample Predictions (Probability of Spam):')\nfor i in range(5):\n    print(f'Email {i+1}: {y_pred_proba[i]:.3f} -> {\"Spam\" if y_pred_log[i] else \"Not Spam\"}')\n\n# Visualize linear regression results\nplt.figure(figsize=(12, 5))\n\nplt.subplot(1, 2, 1)\nplt.scatter(y_test_lin, y_pred_lin, alpha=0.6)\nplt.plot([y_test_lin.min(), y_test_lin.max()], [y_test_lin.min(), y_test_lin.max()], 'r--', lw=2)\nplt.xlabel('Actual Price')\nplt.ylabel('Predicted Price')\nplt.title('Linear Regression: Actual vs Predicted')\n\nplt.subplot(1, 2, 2)\nplt.hist(y_pred_proba[y_test_log == 0], alpha=0.7, label='Not Spam', bins=20)\nplt.hist(y_pred_proba[y_test_log == 1], alpha=0.7, label='Spam', bins=20)\nplt.xlabel('Predicted Probability of Spam')\nplt.ylabel('Frequency')\nplt.title('Logistic Regression: Probability Distribution')\nplt.legend()\n\nplt.tight_layout()\nplt.show()",
            realWorldApplication:
              "Credit card companies like American Express use linear and logistic regression extensively for risk assessment and fraud detection. Linear regression models predict customer spending patterns and credit limits based on income, credit history, and demographic factors, helping determine appropriate credit lines. Logistic regression models analyze transaction patterns in real-time to predict fraud probability—considering factors like transaction amount, location, time, and merchant type. When a transaction has a high fraud probability (>0.8), it's automatically flagged for review or blocked. These models process millions of transactions daily, with logistic regression's interpretability allowing compliance teams to explain decisions to regulators, while linear regression's simplicity enables quick recalibration as economic conditions change.",
          },
          {
            title:
              "Decision Trees and Random Forests: Interpretable and Powerful Ensemble Learning",
            content:
              "Decision trees and random forests represent a powerful class of machine learning algorithms that combine interpretability with high performance. These tree-based methods make decisions by asking a series of yes/no questions about the data, creating a flowchart-like structure that's easy to understand and explain.\n\nA decision tree works by recursively splitting the data based on feature values that best separate the target classes or reduce prediction error. At each node, the algorithm selects the feature and threshold that maximizes information gain (for classification) or minimizes variance (for regression). This process continues until stopping criteria are met, such as maximum depth, minimum samples per leaf, or insufficient improvement.\n\nThe beauty of decision trees lies in their interpretability—you can trace exactly how a prediction was made by following the path from root to leaf. However, individual trees are prone to overfitting, especially with complex datasets. They can memorize training data rather than learning generalizable patterns, leading to poor performance on new data.\n\nRandom forests address these limitations through ensemble learning, combining multiple decision trees to create a more robust and accurate model. The 'random' aspect comes from two sources: each tree is trained on a random subset of the data (bootstrap sampling), and at each split, only a random subset of features is considered. This randomness reduces overfitting and improves generalization.\n\nRandom forests provide several advantages: they handle missing values well, are relatively insensitive to outliers, can capture non-linear relationships, and provide feature importance scores. The algorithm also includes built-in cross-validation through out-of-bag (OOB) error estimation, using data points not included in each tree's training set to evaluate performance.",
            codeExample:
              "# Python: Decision Trees and Random Forests Implementation\nfrom sklearn.tree import DecisionTreeClassifier, plot_tree\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split, cross_val_score\nfrom sklearn.datasets import make_classification\nfrom sklearn.metrics import accuracy_score, classification_report\nimport matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\n# Generate sample dataset for customer churn prediction\nnp.random.seed(42)\nn_customers = 1000\n\n# Create realistic customer features\nage = np.random.normal(40, 15, n_customers)\nmonthly_charges = np.random.normal(70, 25, n_customers)\ntotal_charges = monthly_charges * np.random.uniform(1, 60, n_customers)  # 1-60 months\nsupport_calls = np.random.poisson(2, n_customers)\ncontract_length = np.random.choice([1, 12, 24], n_customers, p=[0.3, 0.4, 0.3])\n\n# Create churn probability based on realistic factors\nchurn_probability = (\n    (monthly_charges > 80) * 0.3 +  # High charges increase churn\n    (support_calls > 3) * 0.4 +      # Many support calls increase churn\n    (contract_length == 1) * 0.3 +   # Month-to-month contracts increase churn\n    (age < 30) * 0.2 +               # Younger customers more likely to churn\n    np.random.normal(0, 0.1, n_customers)  # Add some noise\n)\n\nchurn = (churn_probability > 0.5).astype(int)\n\n# Create DataFrame\ndata = pd.DataFrame({\n    'age': age,\n    'monthly_charges': monthly_charges,\n    'total_charges': total_charges,\n    'support_calls': support_calls,\n    'contract_length': contract_length,\n    'churn': churn\n})\n\n# Prepare features and target\nX = data.drop('churn', axis=1)\ny = data['churn']\n\n# Split the data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# DECISION TREE\nprint('DECISION TREE ANALYSIS:')\ndt_model = DecisionTreeClassifier(max_depth=4, min_samples_split=50, random_state=42)\ndt_model.fit(X_train, y_train)\n\n# Predictions\ny_pred_dt = dt_model.predict(X_test)\ndt_accuracy = accuracy_score(y_test, y_pred_dt)\n\nprint(f'Decision Tree Accuracy: {dt_accuracy:.3f}')\nprint('Feature Importance (Decision Tree):')\nfor feature, importance in zip(X.columns, dt_model.feature_importances_):\n    print(f'  {feature}: {importance:.3f}')\n\n# RANDOM FOREST\nprint('\nRANDOM FOREST ANALYSIS:')\nrf_model = RandomForestClassifier(n_estimators=100, max_depth=6, \n                                  min_samples_split=20, random_state=42)\nrf_model.fit(X_train, y_train)\n\n# Predictions\ny_pred_rf = rf_model.predict(X_test)\nrf_accuracy = accuracy_score(y_test, y_pred_rf)\n\nprint(f'Random Forest Accuracy: {rf_accuracy:.3f}')\nprint(f'Out-of-Bag Score: {rf_model.oob_score_:.3f}')\nprint('Feature Importance (Random Forest):')\nfor feature, importance in zip(X.columns, rf_model.feature_importances_):\n    print(f'  {feature}: {importance:.3f}')\n\n# Cross-validation comparison\ndt_cv_scores = cross_val_score(dt_model, X, y, cv=5)\nrf_cv_scores = cross_val_score(rf_model, X, y, cv=5)\n\nprint(f'\nCross-Validation Results:')\nprint(f'Decision Tree CV Score: {dt_cv_scores.mean():.3f} (+/- {dt_cv_scores.std() * 2:.3f})')\nprint(f'Random Forest CV Score: {rf_cv_scores.mean():.3f} (+/- {rf_cv_scores.std() * 2:.3f})')\n\n# Visualize decision tree (first few levels)\nplt.figure(figsize=(15, 10))\nplot_tree(dt_model, feature_names=X.columns, class_names=['No Churn', 'Churn'], \n          filled=True, rounded=True, fontsize=10)\nplt.title('Decision Tree Visualization (Customer Churn Prediction)')\nplt.show()\n\n# Feature importance comparison\nplt.figure(figsize=(12, 6))\n\nplt.subplot(1, 2, 1)\nplt.barh(X.columns, dt_model.feature_importances_)\nplt.title('Decision Tree Feature Importance')\nplt.xlabel('Importance')\n\nplt.subplot(1, 2, 2)\nplt.barh(X.columns, rf_model.feature_importances_)\nplt.title('Random Forest Feature Importance')\nplt.xlabel('Importance')\n\nplt.tight_layout()\nplt.show()\n\n# Example prediction explanation\nsample_customer = X_test.iloc[0:1]\nprint(f'\nSample Customer Prediction:')\nprint(f'Customer features: {sample_customer.values[0]}')\nprint(f'Decision Tree Prediction: {\"Churn\" if dt_model.predict(sample_customer)[0] else \"No Churn\"}')\nprint(f'Random Forest Prediction: {\"Churn\" if rf_model.predict(sample_customer)[0] else \"No Churn\"}')\nprint(f'Random Forest Probability: {rf_model.predict_proba(sample_customer)[0][1]:.3f}')",
            realWorldApplication:
              "Amazon uses decision trees and random forests extensively in their recommendation engine and supply chain optimization. Their product recommendation system employs random forests to predict customer purchase likelihood based on browsing history, previous purchases, seasonal patterns, and demographic data. The interpretability of decision trees helps Amazon's business teams understand why certain products are recommended, enabling them to adjust inventory and marketing strategies. In their fulfillment centers, random forests predict demand for products at different locations, considering factors like local events, weather patterns, and historical sales data. This enables Amazon to pre-position inventory closer to customers, reducing delivery times from days to hours while minimizing storage costs across their global network of warehouses.",
          },
          {
            title:
              "Model Evaluation and Cross-Validation: Ensuring Reliable Performance",
            content:
              "Model evaluation and cross-validation are critical components of machine learning that determine whether your model will perform well on new, unseen data. Proper evaluation techniques help you avoid overfitting, select the best model, and provide realistic performance estimates for stakeholders.\n\nThe fundamental principle of model evaluation is the train-test split, where you reserve a portion of your data (typically 20-30%) for final testing. This test set should never be used during model development or hyperparameter tuning to ensure unbiased performance estimates. However, using only a single train-test split can be unreliable, especially with small datasets.\n\nCross-validation addresses this limitation by systematically using different portions of your data for training and validation. K-fold cross-validation divides the data into k equal parts, training on k-1 parts and validating on the remaining part, repeating this process k times. This provides k performance estimates that can be averaged for a more robust evaluation.\n\nChoosing appropriate evaluation metrics is crucial and depends on your problem type and business objectives. For classification, accuracy is intuitive but can be misleading with imbalanced datasets. Precision measures the proportion of positive predictions that are correct, while recall measures the proportion of actual positives that are correctly identified. The F1-score balances precision and recall, and ROC-AUC evaluates performance across all classification thresholds.\n\nFor regression problems, Mean Squared Error (MSE) penalizes large errors more heavily, while Mean Absolute Error (MAE) treats all errors equally. R-squared indicates the proportion of variance explained by the model. Understanding these metrics helps you select models that align with your specific business needs and constraints.",
            codeExample:
              "# Python: Comprehensive Model Evaluation and Cross-Validation\nfrom sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold\nfrom sklearn.model_selection import GridSearchCV, validation_curve\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score\nfrom sklearn.metrics import confusion_matrix, classification_report, roc_auc_score, roc_curve\nfrom sklearn.datasets import make_classification\nimport matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\nfrom sklearn.preprocessing import StandardScaler\n\n# Generate imbalanced dataset to demonstrate evaluation challenges\nX, y = make_classification(n_samples=1000, n_features=10, n_informative=5,\n                          n_redundant=2, n_clusters_per_class=1, \n                          weights=[0.8, 0.2], random_state=42)\n\n# Split data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, \n                                                    random_state=42, stratify=y)\n\n# Scale features\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\n# Initialize models\nmodels = {\n    'Logistic Regression': LogisticRegression(random_state=42),\n    'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),\n    'SVM': SVC(probability=True, random_state=42)\n}\n\nprint('MODEL EVALUATION COMPARISON:')\nprint('=' * 50)\n\n# Store results for comparison\nresults = {}\n\nfor name, model in models.items():\n    print(f'\n{name}:')\n    \n    # Fit model\n    if name == 'SVM':\n        model.fit(X_train_scaled, y_train)\n        y_pred = model.predict(X_test_scaled)\n        y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]\n    else:\n        model.fit(X_train, y_train)\n        y_pred = model.predict(X_test)\n        y_pred_proba = model.predict_proba(X_test)[:, 1]\n    \n    # Calculate metrics\n    accuracy = accuracy_score(y_test, y_pred)\n    precision = precision_score(y_test, y_pred)\n    recall = recall_score(y_test, y_pred)\n    f1 = f1_score(y_test, y_pred)\n    auc = roc_auc_score(y_test, y_pred_proba)\n    \n    # Store results\n    results[name] = {\n        'accuracy': accuracy,\n        'precision': precision,\n        'recall': recall,\n        'f1': f1,\n        'auc': auc,\n        'y_pred_proba': y_pred_proba\n    }\n    \n    print(f'  Accuracy:  {accuracy:.3f}')\n    print(f'  Precision: {precision:.3f}')\n    print(f'  Recall:    {recall:.3f}')\n    print(f'  F1-Score:  {f1:.3f}')\n    print(f'  ROC-AUC:   {auc:.3f}')\n\n# CROSS-VALIDATION ANALYSIS\nprint('\n\nCROSS-VALIDATION ANALYSIS:')\nprint('=' * 50)\n\n# Perform stratified k-fold cross-validation\nskf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)\n\nfor name, model in models.items():\n    if name == 'SVM':\n        cv_scores = cross_val_score(model, X_train_scaled, y_train, cv=skf, scoring='roc_auc')\n    else:\n        cv_scores = cross_val_score(model, X_train, y_train, cv=skf, scoring='roc_auc')\n    \n    print(f'{name}:')\n    print(f'  CV ROC-AUC: {cv_scores.mean():.3f} (+/- {cv_scores.std() * 2:.3f})')\n    print(f'  Individual folds: {cv_scores}')\n\n# HYPERPARAMETER TUNING WITH CROSS-VALIDATION\nprint('\n\nHYPERPARAMETER TUNING:')\nprint('=' * 50)\n\n# Grid search for Random Forest\nparam_grid = {\n    'n_estimators': [50, 100, 200],\n    'max_depth': [3, 5, 7, None],\n    'min_samples_split': [2, 5, 10]\n}\n\ngrid_search = GridSearchCV(RandomForestClassifier(random_state=42), \n                          param_grid, cv=5, scoring='roc_auc', n_jobs=-1)\ngrid_search.fit(X_train, y_train)\n\nprint(f'Best parameters: {grid_search.best_params_}')\nprint(f'Best CV score: {grid_search.best_score_:.3f}')\n\n# Test best model\nbest_model = grid_search.best_estimator_\ny_pred_best = best_model.predict(X_test)\ny_pred_proba_best = best_model.predict_proba(X_test)[:, 1]\n\nprint(f'Test set performance:')\nprint(f'  Accuracy: {accuracy_score(y_test, y_pred_best):.3f}')\nprint(f'  ROC-AUC: {roc_auc_score(y_test, y_pred_proba_best):.3f}')\n\n# VISUALIZATION\nfig, axes = plt.subplots(2, 2, figsize=(15, 12))\n\n# ROC Curves\naxes[0, 0].plot([0, 1], [0, 1], 'k--', label='Random Classifier')\nfor name, result in results.items():\n    fpr, tpr, _ = roc_curve(y_test, result['y_pred_proba'])\n    axes[0, 0].plot(fpr, tpr, label=f'{name} (AUC = {result[\"auc\"]:.3f})')\naxes[0, 0].set_xlabel('False Positive Rate')\naxes[0, 0].set_ylabel('True Positive Rate')\naxes[0, 0].set_title('ROC Curves Comparison')\naxes[0, 0].legend()\naxes[0, 0].grid(True)\n\n# Metrics Comparison\nmetrics = ['accuracy', 'precision', 'recall', 'f1', 'auc']\nmodel_names = list(results.keys())\nmetric_values = np.array([[results[model][metric] for metric in metrics] for model in model_names])\n\nx = np.arange(len(metrics))\nwidth = 0.25\n\nfor i, model in enumerate(model_names):\n    axes[0, 1].bar(x + i*width, metric_values[i], width, label=model)\n\naxes[0, 1].set_xlabel('Metrics')\naxes[0, 1].set_ylabel('Score')\naxes[0, 1].set_title('Model Performance Comparison')\naxes[0, 1].set_xticks(x + width)\naxes[0, 1].set_xticklabels(metrics)\naxes[0, 1].legend()\naxes[0, 1].grid(True, alpha=0.3)\n\n# Confusion Matrix for best model\nfrom sklearn.metrics import ConfusionMatrixDisplay\nConfusionMatrixDisplay.from_predictions(y_test, y_pred_best, ax=axes[1, 0])\naxes[1, 0].set_title('Confusion Matrix (Best Model)')\n\n# Validation Curve\ntrain_scores, val_scores = validation_curve(\n    RandomForestClassifier(random_state=42), X_train, y_train,\n    param_name='n_estimators', param_range=[10, 50, 100, 200, 500],\n    cv=5, scoring='roc_auc', n_jobs=-1\n)\n\ntrain_mean = train_scores.mean(axis=1)\ntrain_std = train_scores.std(axis=1)\nval_mean = val_scores.mean(axis=1)\nval_std = val_scores.std(axis=1)\n\nparam_range = [10, 50, 100, 200, 500]\naxes[1, 1].plot(param_range, train_mean, 'o-', color='blue', label='Training Score')\naxes[1, 1].fill_between(param_range, train_mean - train_std, train_mean + train_std, alpha=0.1, color='blue')\naxes[1, 1].plot(param_range, val_mean, 'o-', color='red', label='Validation Score')\naxes[1, 1].fill_between(param_range, val_mean - val_std, val_mean + val_std, alpha=0.1, color='red')\naxes[1, 1].set_xlabel('Number of Estimators')\naxes[1, 1].set_ylabel('ROC-AUC Score')\naxes[1, 1].set_title('Validation Curve (Random Forest)')\naxes[1, 1].legend()\naxes[1, 1].grid(True)\n\nplt.tight_layout()\nplt.show()\n\nprint('\n\nKEY INSIGHTS:')\nprint('- Cross-validation provides more reliable performance estimates')\nprint('- Different metrics highlight different aspects of model performance')\nprint('- Hyperparameter tuning can significantly improve model performance')\nprint('- Validation curves help identify overfitting and optimal complexity')",
            realWorldApplication:
              "Google's search ranking algorithm relies heavily on sophisticated model evaluation and cross-validation techniques to ensure search results remain relevant and high-quality. Their machine learning models, which process billions of queries daily, undergo rigorous evaluation using custom metrics that balance relevance, diversity, and user satisfaction. Google uses temporal cross-validation, where models are trained on historical data and validated on future time periods, ensuring the algorithm performs well as user behavior and web content evolve. A/B testing serves as their ultimate validation method, where different model versions are deployed to small user segments, and metrics like click-through rates, time spent on results, and user satisfaction scores are compared. This comprehensive evaluation framework enables Google to continuously improve search quality while maintaining the reliability that billions of users depend on daily.",
          },
          {
            title:
              "Feature Engineering and Data Preparation: The Foundation of Successful Models",
            content:
              "Feature engineering is often considered the most important aspect of machine learning, as the quality of your features directly determines the upper bound of your model's performance. Even the most sophisticated algorithms cannot extract meaningful patterns from poorly prepared data, making data preparation and feature engineering critical skills for any data scientist.\n\nData preparation begins with understanding your dataset's structure, quality, and limitations. This includes handling missing values through imputation strategies (mean/median for numerical data, mode for categorical data, or more sophisticated methods like KNN imputation), detecting and treating outliers that could skew your model, and ensuring data types are appropriate for analysis.\n\nFeature scaling is crucial for many algorithms, particularly those that rely on distance calculations like SVM, KNN, and neural networks. Standardization (z-score normalization) transforms features to have zero mean and unit variance, while min-max scaling transforms features to a fixed range (typically 0-1). The choice depends on your data distribution and algorithm requirements.\n\nCategorical variable encoding transforms non-numerical categories into numerical representations. One-hot encoding creates binary columns for each category, suitable for nominal variables with few categories. Label encoding assigns numerical values to categories, appropriate for ordinal variables. For high-cardinality categorical variables, techniques like target encoding or embedding can be more effective.\n\nFeature creation involves generating new variables that better capture underlying patterns. This might include polynomial features for capturing non-linear relationships, interaction terms for capturing feature combinations, date-time features (day of week, month, season) for temporal data, or domain-specific transformations based on business knowledge. The key is balancing feature richness with model complexity to avoid overfitting.",
            codeExample:
              "# Python: Comprehensive Feature Engineering Pipeline\nimport pandas as pd\nimport numpy as np\nfrom sklearn.preprocessing import StandardScaler, MinMaxScaler, LabelEncoder, OneHotEncoder\nfrom sklearn.impute import SimpleImputer, KNNImputer\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestRegressor\nfrom sklearn.metrics import mean_squared_error, r2_score\nimport matplotlib.pyplot as plt\nimport seaborn as sns\nfrom datetime import datetime, timedelta\n\n# Create a realistic dataset with various data quality issues\nnp.random.seed(42)\nn_samples = 1000\n\n# Generate sample e-commerce data\ndata = pd.DataFrame({\n    # Numerical features with missing values and outliers\n    'age': np.random.normal(35, 12, n_samples),\n    'income': np.random.lognormal(10.5, 0.5, n_samples),\n    'purchase_amount': np.random.gamma(2, 50, n_samples),\n    'days_since_last_purchase': np.random.exponential(30, n_samples),\n    \n    # Categorical features\n    'gender': np.random.choice(['M', 'F', 'Other'], n_samples, p=[0.45, 0.45, 0.1]),\n    'city': np.random.choice(['NYC', 'LA', 'Chicago', 'Houston', 'Phoenix', 'Other'], \n                            n_samples, p=[0.2, 0.15, 0.1, 0.1, 0.05, 0.4]),\n    'membership_tier': np.random.choice(['Bronze', 'Silver', 'Gold', 'Platinum'], \n                                       n_samples, p=[0.4, 0.3, 0.2, 0.1]),\n    \n    # Date feature\n    'registration_date': [datetime(2020, 1, 1) + timedelta(days=int(x)) \n                         for x in np.random.uniform(0, 1095, n_samples)],\n    \n    # Text feature (simplified)\n    'product_category': np.random.choice(['Electronics', 'Clothing', 'Books', 'Home', 'Sports'],\n                                        n_samples)\n})\n\n# Introduce missing values\nmissing_indices = np.random.choice(n_samples, size=int(0.1 * n_samples), replace=False)\ndata.loc[missing_indices, 'income'] = np.nan\n\nmissing_indices = np.random.choice(n_samples, size=int(0.05 * n_samples), replace=False)\ndata.loc[missing_indices, 'age'] = np.nan\n\n# Introduce outliers\noutlier_indices = np.random.choice(n_samples, size=int(0.02 * n_samples), replace=False)\ndata.loc[outlier_indices, 'purchase_amount'] *= 10  # Extreme purchases\n\n# Create target variable (customer lifetime value)\ndata['customer_lifetime_value'] = (\n    data['purchase_amount'] * 12 +  # Annualized purchase\n    data['income'] * 0.01 +         # Income factor\n    (data['membership_tier'] == 'Platinum') * 500 +\n    (data['membership_tier'] == 'Gold') * 200 +\n    (data['membership_tier'] == 'Silver') * 50 +\n    np.random.normal(0, 100, n_samples)  # Noise\n)\n\nprint('ORIGINAL DATA OVERVIEW:')\nprint('=' * 50)\nprint(f'Dataset shape: {data.shape}')\nprint(f'Missing values per column:')\nprint(data.isnull().sum())\nprint(f'\nData types:')\nprint(data.dtypes)\nprint(f'\nBasic statistics:')\nprint(data.describe())\n\n# FEATURE ENGINEERING PIPELINE\nprint('\n\nFEATURE ENGINEERING PIPELINE:')\nprint('=' * 50)\n\n# Separate features and target\nX = data.drop('customer_lifetime_value', axis=1)\ny = data['customer_lifetime_value']\n\n# Split data early to prevent data leakage\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# 1. DATE FEATURE ENGINEERING\ndef engineer_date_features(df):\n    df = df.copy()\n    df['registration_year'] = df['registration_date'].dt.year\n    df['registration_month'] = df['registration_date'].dt.month\n    df['registration_day_of_week'] = df['registration_date'].dt.dayofweek\n    df['days_since_registration'] = (datetime.now() - df['registration_date']).dt.days\n    df = df.drop('registration_date', axis=1)\n    return df\n\nX_train_engineered = engineer_date_features(X_train)\nX_test_engineered = engineer_date_features(X_test)\n\nprint('Date features engineered: registration_year, registration_month, registration_day_of_week, days_since_registration')\n\n# 2. OUTLIER DETECTION AND TREATMENT\ndef handle_outliers(df, columns, method='iqr'):\n    df = df.copy()\n    for col in columns:\n        if method == 'iqr':\n            Q1 = df[col].quantile(0.25)\n            Q3 = df[col].quantile(0.75)\n            IQR = Q3 - Q1\n            lower_bound = Q1 - 1.5 * IQR\n            upper_bound = Q3 + 1.5 * IQR\n            df[col] = df[col].clip(lower=lower_bound, upper=upper_bound)\n    return df\n\noutlier_columns = ['purchase_amount', 'income', 'days_since_last_purchase']\nX_train_engineered = handle_outliers(X_train_engineered, outlier_columns)\n\nprint(f'Outliers handled for columns: {outlier_columns}')\n\n# 3. FEATURE CREATION\ndef create_interaction_features(df):\n    df = df.copy()\n    # Create interaction features\n    df['income_age_ratio'] = df['income'] / (df['age'] + 1)  # +1 to avoid division by zero\n    df['purchase_frequency'] = 365 / (df['days_since_last_purchase'] + 1)\n    df['income_bracket'] = pd.cut(df['income'], bins=5, labels=['Low', 'Medium-Low', 'Medium', 'Medium-High', 'High'])\n    return df\n\nX_train_engineered = create_interaction_features(X_train_engineered)\nX_test_engineered = create_interaction_features(X_test_engineered)\n\nprint('Interaction features created: income_age_ratio, purchase_frequency, income_bracket')\n\n# 4. PREPROCESSING PIPELINE\n# Identify column types\nnumeric_features = X_train_engineered.select_dtypes(include=[np.number]).columns.tolist()\ncategorical_features = X_train_engineered.select_dtypes(include=['object', 'category']).columns.tolist()\n\nprint(f'\nNumeric features ({len(numeric_features)}): {numeric_features}')\nprint(f'Categorical features ({len(categorical_features)}): {categorical_features}')\n\n# Create preprocessing pipelines\nnumeric_transformer = Pipeline(steps=[\n    ('imputer', KNNImputer(n_neighbors=5)),\n    ('scaler', StandardScaler())\n])\n\ncategorical_transformer = Pipeline(steps=[\n    ('imputer', SimpleImputer(strategy='constant', fill_value='missing')),\n    ('onehot', OneHotEncoder(drop='first', sparse_output=False, handle_unknown='ignore'))\n])\n\n# Combine preprocessing steps\npreprocessor = ColumnTransformer(\n    transformers=[\n        ('num', numeric_transformer, numeric_features),\n        ('cat', categorical_transformer, categorical_features)\n    ]\n)\n\n# 5. COMPLETE PIPELINE WITH MODEL\nfull_pipeline = Pipeline(steps=[\n    ('preprocessor', preprocessor),\n    ('regressor', RandomForestRegressor(n_estimators=100, random_state=42))\n])\n\n# Fit the pipeline\nprint('\nFitting complete pipeline...')\nfull_pipeline.fit(X_train_engineered, y_train)\n\n# Make predictions\ny_pred = full_pipeline.predict(X_test_engineered)\n\n# Evaluate model\nmse = mean_squared_error(y_test, y_pred)\nr2 = r2_score(y_test, y_pred)\n\nprint(f'\nMODEL PERFORMANCE:')\nprint(f'Mean Squared Error: {mse:.2f}')\nprint(f'R² Score: {r2:.3f}')\nprint(f'RMSE: {np.sqrt(mse):.2f}')\n\n# FEATURE IMPORTANCE ANALYSIS\nfeature_names = (numeric_features + \n                list(full_pipeline.named_steps['preprocessor']\n                    .named_transformers_['cat']\n                    .named_steps['onehot']\n                    .get_feature_names_out(categorical_features)))\n\nfeature_importance = full_pipeline.named_steps['regressor'].feature_importances_\n\n# Create feature importance DataFrame\nfeature_importance_df = pd.DataFrame({\n    'feature': feature_names,\n    'importance': feature_importance\n}).sort_values('importance', ascending=False)\n\nprint(f'\nTOP 10 MOST IMPORTANT FEATURES:')\nprint(feature_importance_df.head(10))\n\n# VISUALIZATION\nfig, axes = plt.subplots(2, 2, figsize=(15, 12))\n\n# Feature importance plot\naxes[0, 0].barh(feature_importance_df.head(10)['feature'], \n                feature_importance_df.head(10)['importance'])\naxes[0, 0].set_title('Top 10 Feature Importance')\naxes[0, 0].set_xlabel('Importance')\n\n# Actual vs Predicted\naxes[0, 1].scatter(y_test, y_pred, alpha=0.6)\naxes[0, 1].plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], 'r--', lw=2)\naxes[0, 1].set_xlabel('Actual CLV')\naxes[0, 1].set_ylabel('Predicted CLV')\naxes[0, 1].set_title(f'Actual vs Predicted (R² = {r2:.3f})')\n\n# Residuals plot\nresiduals = y_test - y_pred\naxes[1, 0].scatter(y_pred, residuals, alpha=0.6)\naxes[1, 0].axhline(y=0, color='r', linestyle='--')\naxes[1, 0].set_xlabel('Predicted CLV')\naxes[1, 0].set_ylabel('Residuals')\naxes[1, 0].set_title('Residuals Plot')\n\n# Distribution of target variable\naxes[1, 1].hist(y_train, bins=30, alpha=0.7, label='Training')\naxes[1, 1].hist(y_test, bins=30, alpha=0.7, label='Testing')\naxes[1, 1].set_xlabel('Customer Lifetime Value')\naxes[1, 1].set_ylabel('Frequency')\naxes[1, 1].set_title('Target Variable Distribution')\naxes[1, 1].legend()\n\nplt.tight_layout()\nplt.show()\n\nprint('\n\nFEATURE ENGINEERING BEST PRACTICES:')\nprint('- Handle missing values before feature creation')\nprint('- Create domain-specific features based on business knowledge')\nprint('- Use cross-validation to evaluate feature engineering choices')\nprint('- Monitor for data leakage when creating time-based features')\nprint('- Consider feature interactions and polynomial terms')\nprint('- Scale features appropriately for your chosen algorithm')",
            realWorldApplication:
              "Airbnb's pricing recommendation system demonstrates world-class feature engineering in action. Their machine learning models process over 100 features to suggest optimal pricing for hosts, including engineered features like 'neighborhood demand score' (combining local event calendars, seasonal patterns, and historical booking rates), 'property uniqueness index' (derived from text analysis of descriptions and amenity combinations), and 'host responsiveness score' (calculated from message response times and booking acceptance rates). Time-based features capture weekly and seasonal patterns, while interaction features combine property characteristics with local market conditions. This sophisticated feature engineering enables Airbnb to provide pricing recommendations that increase booking rates by 13% while maximizing host revenue, directly contributing to billions in platform transactions annually.",
          },
        ],
        quiz: [
          {
            question:
              "What is the main difference between supervised and unsupervised learning?",
            options: [
              "Supervised learning uses more data than unsupervised learning",
              "Supervised learning uses labeled data, unsupervised learning uses unlabeled data",
              "Supervised learning is faster than unsupervised learning",
              "Supervised learning only works with numerical data",
            ],
            correctAnswer: 1,
            explanation:
              "Supervised learning algorithms learn from labeled training data where both input features and correct output labels are provided, while unsupervised learning works with unlabeled data to discover hidden patterns and structures.",
          },
          {
            question:
              "Which algorithm would be most appropriate for predicting house prices based on features like size, location, and age?",
            options: [
              "K-means clustering",
              "Linear regression",
              "Association rule mining",
              "Principal component analysis",
            ],
            correctAnswer: 1,
            explanation:
              "Linear regression is ideal for predicting continuous numerical outcomes like house prices based on input features. It learns the relationship between features and the target variable to make predictions on new data.",
          },
          {
            question:
              "What is the primary advantage of Random Forest over a single Decision Tree?",
            options: [
              "Random Forest is always faster to train",
              "Random Forest reduces overfitting and improves generalization",
              "Random Forest uses less memory",
              "Random Forest only works with categorical data",
            ],
            correctAnswer: 1,
            explanation:
              "Random Forest combines multiple decision trees trained on different subsets of data and features, which reduces overfitting and typically provides better generalization performance compared to a single decision tree.",
          },
          {
            question: "Why is cross-validation important in machine learning?",
            options: [
              "It makes models train faster",
              "It provides more reliable performance estimates and helps detect overfitting",
              "It reduces the amount of data needed",
              "It automatically selects the best features",
            ],
            correctAnswer: 1,
            explanation:
              "Cross-validation provides more robust performance estimates by testing the model on multiple different subsets of data, helping to detect overfitting and giving a better indication of how the model will perform on unseen data.",
          },
          {
            question:
              "What does feature scaling accomplish in machine learning?",
            options: [
              "It removes outliers from the data",
              "It ensures all features have similar ranges/scales",
              "It creates new features automatically",
              "It reduces the number of features",
            ],
            correctAnswer: 1,
            explanation:
              "Feature scaling transforms features to have similar ranges or scales, which is important for algorithms that are sensitive to the magnitude of features, such as SVM, KNN, and neural networks.",
          },
          {
            question:
              "Which evaluation metric is most appropriate for a highly imbalanced binary classification problem?",
            options: [
              "Accuracy",
              "F1-score or ROC-AUC",
              "Mean squared error",
              "R-squared",
            ],
            correctAnswer: 1,
            explanation:
              "For imbalanced datasets, accuracy can be misleading. F1-score balances precision and recall, while ROC-AUC evaluates performance across all classification thresholds, making them more appropriate for imbalanced problems.",
          },
          {
            question:
              "What is the purpose of the train-test split in machine learning?",
            options: [
              "To make training faster",
              "To evaluate model performance on unseen data",
              "To reduce overfitting during training",
              "To select the best features",
            ],
            correctAnswer: 1,
            explanation:
              "The train-test split reserves a portion of data for final evaluation, providing an unbiased estimate of how the model will perform on new, unseen data that wasn't used during training.",
          },
          {
            question:
              "Which of the following is an example of feature engineering?",
            options: [
              "Splitting data into train and test sets",
              "Creating a 'day of week' feature from a date column",
              "Choosing between different algorithms",
              "Setting hyperparameters",
            ],
            correctAnswer: 1,
            explanation:
              "Feature engineering involves creating new features from existing data. Extracting 'day of week' from a date column is a common example that can help capture weekly patterns in the data.",
          },
          {
            question: "What does overfitting mean in machine learning?",
            options: [
              "The model is too simple",
              "The model memorizes training data but performs poorly on new data",
              "The model trains too quickly",
              "The model uses too few features",
            ],
            correctAnswer: 1,
            explanation:
              "Overfitting occurs when a model learns the training data too well, including noise and specific patterns that don't generalize, resulting in poor performance on new, unseen data.",
          },
          {
            question:
              "Which preprocessing step is typically applied to categorical variables?",
            options: [
              "Standardization",
              "One-hot encoding",
              "Normalization",
              "Principal component analysis",
            ],
            correctAnswer: 1,
            explanation:
              "One-hot encoding converts categorical variables into binary columns, creating a numerical representation that machine learning algorithms can process while preserving the categorical nature of the data.",
          },
          {
            question: "What is the main purpose of hyperparameter tuning?",
            options: [
              "To create new features",
              "To optimize model performance by finding the best parameter values",
              "To split the data",
              "To handle missing values",
            ],
            correctAnswer: 1,
            explanation:
              "Hyperparameter tuning involves systematically searching for the optimal values of model parameters (like learning rate, tree depth, etc.) that are not learned during training but significantly affect model performance.",
          },
          {
            question:
              "Which algorithm is best suited for finding groups or clusters in unlabeled data?",
            options: [
              "Linear regression",
              "K-means clustering",
              "Logistic regression",
              "Decision tree",
            ],
            correctAnswer: 1,
            explanation:
              "K-means clustering is an unsupervised learning algorithm specifically designed to find groups or clusters in unlabeled data by grouping similar data points together.",
          },
          {
            question:
              "What does the R-squared metric measure in regression problems?",
            options: [
              "The number of features used",
              "The proportion of variance in the target variable explained by the model",
              "The training time",
              "The number of outliers",
            ],
            correctAnswer: 1,
            explanation:
              "R-squared measures how much of the variance in the target variable is explained by the model, with values closer to 1 indicating better model performance in explaining the data's variability.",
          },
          {
            question:
              "Why might you choose logistic regression over linear regression?",
            options: [
              "When you want to predict continuous values",
              "When you want to predict probabilities or classify into categories",
              "When you have too much data",
              "When you want to reduce dimensionality",
            ],
            correctAnswer: 1,
            explanation:
              "Logistic regression is used for classification problems where you want to predict probabilities or classify data into categories, while linear regression is used for predicting continuous numerical values.",
          },
          {
            question:
              "What is the main benefit of using ensemble methods like Random Forest?",
            options: [
              "They always train faster",
              "They combine multiple models to improve accuracy and reduce overfitting",
              "They require less data",
              "They work only with categorical features",
            ],
            correctAnswer: 1,
            explanation:
              "Ensemble methods combine predictions from multiple models, which typically results in better accuracy and reduced overfitting compared to individual models, following the principle that diverse models can compensate for each other's weaknesses.",
          },
        ],
      },
    },
    {
      id: "deep-learning-intro",
      title: "Introduction to Deep Learning",
      summary:
        "Dive into neural networks, understand how they work, and build your first deep learning models.",
      difficulty: "Advanced",
      duration: "5-6 hours",
      learningObjectives: [
        "Understand neural network architecture and components",
        "Implement feedforward and backpropagation algorithms",
        "Build CNNs for image classification",
        "Create RNNs for sequence data",
        "Use transfer learning for practical applications",
      ],
      topics: [
        "Neural Network Fundamentals",
        "Convolutional Neural Networks (CNNs)",
        "Recurrent Neural Networks (RNNs)",
        "Transfer Learning and Pre-trained Models",
        "Deep Learning Frameworks (TensorFlow/PyTorch)",
      ],
      relatedProjects: ["LSTM Stock Predictor", "Image Classifier"],
      icon: <Zap className="h-6 w-6" />,
      color: "from-orange-500 to-red-500",
      detailedContent: {
        articles: [
          {
            title:
              "Neural Network Architecture and Components: The Building Blocks of AI",
            content:
              "Neural networks are computational models inspired by the human brain's structure and function. Understanding their architecture is fundamental to grasping how deep learning works and why it's so powerful for solving complex problems.\n\nAt its core, a neural network consists of interconnected nodes called neurons, organized in layers. The input layer receives data, hidden layers process information through weighted connections and activation functions, and the output layer produces predictions or classifications. Each connection has a weight that determines the strength of the signal passed between neurons.\n\nThe power of neural networks lies in their ability to learn complex, non-linear relationships through multiple layers of abstraction. Each layer learns increasingly sophisticated features—early layers might detect edges in images, while deeper layers recognize shapes, objects, and eventually complex concepts. This hierarchical feature learning is what makes deep learning so effective.\n\nActivation functions introduce non-linearity into the network, enabling it to model complex patterns. Common functions include ReLU (Rectified Linear Unit), which outputs the input if positive and zero otherwise, sigmoid for probability outputs, and tanh for normalized outputs. The choice of activation function significantly impacts the network's learning capability and training stability.\n\nWeights and biases are the learnable parameters that the network adjusts during training. Weights control the strength of connections between neurons, while biases allow neurons to activate even when all inputs are zero. The initialization and optimization of these parameters are crucial for successful training and avoiding issues like vanishing or exploding gradients.",
            codeExample:
              '# Python: Building a Neural Network from Scratch\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\nclass NeuralNetwork:\n    def __init__(self, input_size, hidden_size, output_size, learning_rate=0.01):\n        # Initialize weights and biases\n        self.W1 = np.random.randn(input_size, hidden_size) * 0.01\n        self.b1 = np.zeros((1, hidden_size))\n        self.W2 = np.random.randn(hidden_size, output_size) * 0.01\n        self.b2 = np.zeros((1, output_size))\n        self.learning_rate = learning_rate\n        \n    def relu(self, x):\n        """ReLU activation function"""\n        return np.maximum(0, x)\n    \n    def relu_derivative(self, x):\n        """Derivative of ReLU"""\n        return (x > 0).astype(float)\n    \n    def sigmoid(self, x):\n        """Sigmoid activation function"""\n        return 1 / (1 + np.exp(-np.clip(x, -250, 250)))  # Clip to prevent overflow\n    \n    def forward(self, X):\n        """Forward propagation"""\n        # Hidden layer\n        self.z1 = np.dot(X, self.W1) + self.b1\n        self.a1 = self.relu(self.z1)\n        \n        # Output layer\n        self.z2 = np.dot(self.a1, self.W2) + self.b2\n        self.a2 = self.sigmoid(self.z2)\n        \n        return self.a2\n    \n    def backward(self, X, y, output):\n        """Backward propagation"""\n        m = X.shape[0]\n        \n        # Calculate gradients for output layer\n        dz2 = output - y\n        dW2 = (1/m) * np.dot(self.a1.T, dz2)\n        db2 = (1/m) * np.sum(dz2, axis=0, keepdims=True)\n        \n        # Calculate gradients for hidden layer\n        da1 = np.dot(dz2, self.W2.T)\n        dz1 = da1 * self.relu_derivative(self.z1)\n        dW1 = (1/m) * np.dot(X.T, dz1)\n        db1 = (1/m) * np.sum(dz1, axis=0, keepdims=True)\n        \n        # Update weights and biases\n        self.W2 -= self.learning_rate * dW2\n        self.b2 -= self.learning_rate * db2\n        self.W1 -= self.learning_rate * dW1\n        self.b1 -= self.learning_rate * db1\n    \n    def train(self, X, y, epochs=1000):\n        """Train the neural network"""\n        losses = []\n        \n        for epoch in range(epochs):\n            # Forward propagation\n            output = self.forward(X)\n            \n            # Calculate loss (binary cross-entropy)\n            loss = -np.mean(y * np.log(output + 1e-8) + (1 - y) * np.log(1 - output + 1e-8))\n            losses.append(loss)\n            \n            # Backward propagation\n            self.backward(X, y, output)\n            \n            if epoch % 100 == 0:\n                print(f\'Epoch {epoch}, Loss: {loss:.4f}\')\n        \n        return losses\n    \n    def predict(self, X):\n        """Make predictions"""\n        output = self.forward(X)\n        return (output > 0.5).astype(int)\n\n# Generate sample data\nX, y = make_classification(n_samples=1000, n_features=10, n_informative=5, \n                          n_redundant=2, n_clusters_per_class=1, random_state=42)\ny = y.reshape(-1, 1)  # Reshape for compatibility\n\n# Split and scale data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\n# Create and train neural network\nnn = NeuralNetwork(input_size=10, hidden_size=8, output_size=1, learning_rate=0.1)\nlosses = nn.train(X_train_scaled, y_train, epochs=1000)\n\n# Make predictions\ntrain_predictions = nn.predict(X_train_scaled)\ntest_predictions = nn.predict(X_test_scaled)\n\n# Calculate accuracy\ntrain_accuracy = np.mean(train_predictions == y_train)\ntest_accuracy = np.mean(test_predictions == y_test)\n\nprint(f\'\nTraining Accuracy: {train_accuracy:.3f}\')\nprint(f\'Test Accuracy: {test_accuracy:.3f}\')\n\n# Plot training loss\nplt.figure(figsize=(10, 6))\nplt.plot(losses)\nplt.title(\'Training Loss Over Time\')\nplt.xlabel(\'Epoch\')\nplt.ylabel(\'Loss\')\nplt.grid(True)\nplt.show()\n\n# Visualize network architecture\nprint(\'\nNetwork Architecture:\')\nprint(f\'Input Layer: {X_train_scaled.shape[1]} neurons\')\nprint(f\'Hidden Layer: {nn.W1.shape[1]} neurons (ReLU activation)\')\nprint(f\'Output Layer: {nn.W2.shape[1]} neuron (Sigmoid activation)\')\nprint(f\'Total Parameters: {nn.W1.size + nn.b1.size + nn.W2.size + nn.b2.size}\')',
            realWorldApplication:
              "Google's search algorithm uses massive neural networks to understand and rank web pages, processing billions of queries daily. Their BERT model, with 340 million parameters across 24 layers, revolutionized natural language understanding by learning contextual relationships between words. Each layer in BERT learns increasingly complex linguistic patterns—from basic word relationships in early layers to sophisticated semantic understanding in deeper layers. This hierarchical learning enables Google to understand search intent, handle ambiguous queries, and provide relevant results even for never-before-seen questions. The network's architecture, with attention mechanisms connecting every word to every other word, allows it to understand context and meaning at a level that transformed how we interact with search engines, directly impacting billions of users worldwide.",
          },
          {
            title:
              "Feedforward and Backpropagation: The Learning Engine of Neural Networks",
            content:
              "Feedforward and backpropagation form the core learning mechanism of neural networks. Understanding these processes is essential for grasping how networks learn from data and improve their performance over time.\n\nFeedforward propagation is the process of passing input data through the network to generate predictions. Data flows from the input layer through hidden layers to the output layer, with each layer applying linear transformations (weighted sums) followed by non-linear activation functions. This forward pass transforms raw input into meaningful predictions through learned feature representations.\n\nThe mathematical foundation involves matrix operations where each layer computes: output = activation(weights × input + bias). The choice of activation function determines how information flows and what patterns the network can learn. ReLU activations help with gradient flow, while sigmoid and softmax are used for probability outputs.\n\nBackpropagation is the algorithm that enables learning by computing gradients of the loss function with respect to each parameter in the network. It uses the chain rule of calculus to efficiently propagate error signals backward through the network, determining how much each weight and bias contributed to the final error.\n\nThe process starts by computing the loss between predicted and actual outputs, then calculates gradients layer by layer, moving backward through the network. These gradients indicate the direction and magnitude of parameter updates needed to reduce the loss. The learning rate controls how large these updates are, balancing learning speed with stability.\n\nGradient descent optimization uses these computed gradients to update network parameters iteratively. Variants like Adam, RMSprop, and SGD with momentum improve convergence by adapting learning rates, accumulating momentum, or using exponential moving averages of gradients to navigate the complex loss landscape more effectively.",
            codeExample:
              '# Python: Detailed Feedforward and Backpropagation Implementation\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.datasets import make_regression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import train_test_split\n\nclass DetailedNeuralNetwork:\n    def __init__(self, layers, learning_rate=0.01):\n        """\n        Initialize neural network with specified architecture\n        layers: list of integers representing neurons in each layer\n        """\n        self.layers = layers\n        self.learning_rate = learning_rate\n        self.weights = []\n        self.biases = []\n        self.activations = []\n        self.z_values = []  # Store pre-activation values for backprop\n        \n        # Initialize weights and biases using Xavier initialization\n        for i in range(len(layers) - 1):\n            w = np.random.randn(layers[i], layers[i+1]) * np.sqrt(2.0 / layers[i])\n            b = np.zeros((1, layers[i+1]))\n            self.weights.append(w)\n            self.biases.append(b)\n    \n    def relu(self, x):\n        """ReLU activation function"""\n        return np.maximum(0, x)\n    \n    def relu_derivative(self, x):\n        """Derivative of ReLU"""\n        return (x > 0).astype(float)\n    \n    def linear(self, x):\n        """Linear activation (for output layer in regression)"""\n        return x\n    \n    def linear_derivative(self, x):\n        """Derivative of linear activation"""\n        return np.ones_like(x)\n    \n    def feedforward(self, X):\n        """\n        Perform feedforward propagation\n        Returns: final output of the network\n        """\n        self.activations = [X]  # Store input as first activation\n        self.z_values = []\n        \n        current_input = X\n        \n        # Forward pass through all layers\n        for i in range(len(self.weights)):\n            # Linear transformation: z = W*a + b\n            z = np.dot(current_input, self.weights[i]) + self.biases[i]\n            self.z_values.append(z)\n            \n            # Apply activation function\n            if i == len(self.weights) - 1:  # Output layer (linear for regression)\n                a = self.linear(z)\n            else:  # Hidden layers (ReLU)\n                a = self.relu(z)\n            \n            self.activations.append(a)\n            current_input = a\n        \n        return self.activations[-1]\n    \n    def compute_loss(self, y_true, y_pred):\n        """Compute mean squared error loss"""\n        return np.mean((y_true - y_pred) ** 2)\n    \n    def backpropagation(self, X, y):\n        """\n        Perform backpropagation to compute gradients\n        """\n        m = X.shape[0]  # Number of samples\n        \n        # Initialize gradient storage\n        dW = [np.zeros_like(w) for w in self.weights]\n        db = [np.zeros_like(b) for b in self.biases]\n        \n        # Start with output layer error\n        # For MSE loss: dL/da = 2(a - y)\n        delta = 2 * (self.activations[-1] - y) / m\n        \n        # Backpropagate through all layers\n        for i in reversed(range(len(self.weights))):\n            # Compute gradients for current layer\n            dW[i] = np.dot(self.activations[i].T, delta)\n            db[i] = np.sum(delta, axis=0, keepdims=True)\n            \n            # Compute delta for previous layer (if not input layer)\n            if i > 0:\n                # delta_prev = delta_curr * W.T * activation_derivative\n                delta_prev = np.dot(delta, self.weights[i].T)\n                \n                # Apply activation derivative\n                if i > 0:  # Hidden layers use ReLU\n                    delta = delta_prev * self.relu_derivative(self.z_values[i-1])\n        \n        return dW, db\n    \n    def update_parameters(self, dW, db):\n        """Update weights and biases using computed gradients"""\n        for i in range(len(self.weights)):\n            self.weights[i] -= self.learning_rate * dW[i]\n            self.biases[i] -= self.learning_rate * db[i]\n    \n    def train(self, X, y, epochs=1000, verbose=True):\n        """Train the neural network"""\n        losses = []\n        \n        for epoch in range(epochs):\n            # Forward pass\n            y_pred = self.feedforward(X)\n            \n            # Compute loss\n            loss = self.compute_loss(y, y_pred)\n            losses.append(loss)\n            \n            # Backward pass\n            dW, db = self.backpropagation(X, y)\n            \n            # Update parameters\n            self.update_parameters(dW, db)\n            \n            # Print progress\n            if verbose and epoch % 100 == 0:\n                print(f\'Epoch {epoch:4d}, Loss: {loss:.6f}\')\n        \n        return losses\n    \n    def predict(self, X):\n        """Make predictions on new data"""\n        return self.feedforward(X)\n\n# Generate regression dataset\nX, y = make_regression(n_samples=1000, n_features=5, noise=0.1, random_state=42)\ny = y.reshape(-1, 1)  # Reshape for compatibility\n\n# Split and scale data\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nscaler_X = StandardScaler()\nscaler_y = StandardScaler()\n\nX_train_scaled = scaler_X.fit_transform(X_train)\nX_test_scaled = scaler_X.transform(X_test)\ny_train_scaled = scaler_y.fit_transform(y_train)\ny_test_scaled = scaler_y.transform(y_test)\n\n# Create neural network: 5 inputs -> 10 hidden -> 5 hidden -> 1 output\nnn = DetailedNeuralNetwork([5, 10, 5, 1], learning_rate=0.01)\n\nprint(\'Training Neural Network...\')\nprint(\'Architecture:\', \' -> \'.join(map(str, nn.layers)))\nprint(f\'Total parameters: {sum(w.size + b.size for w, b in zip(nn.weights, nn.biases))}\')\nprint()\n\n# Train the network\nlosses = nn.train(X_train_scaled, y_train_scaled, epochs=1000)\n\n# Make predictions\ny_train_pred = nn.predict(X_train_scaled)\ny_test_pred = nn.predict(X_test_scaled)\n\n# Transform predictions back to original scale\ny_train_pred_orig = scaler_y.inverse_transform(y_train_pred)\ny_test_pred_orig = scaler_y.inverse_transform(y_test_pred)\n\n# Calculate R² score\nfrom sklearn.metrics import r2_score\ntrain_r2 = r2_score(y_train, y_train_pred_orig)\ntest_r2 = r2_score(y_test, y_test_pred_orig)\n\nprint(f\'\nFinal Results:\')\nprint(f\'Training R²: {train_r2:.4f}\')\nprint(f\'Test R²: {test_r2:.4f}\')\n\n# Visualize training progress and results\nfig, axes = plt.subplots(1, 3, figsize=(15, 5))\n\n# Plot 1: Training loss\naxes[0].plot(losses)\naxes[0].set_title(\'Training Loss\')\naxes[0].set_xlabel(\'Epoch\')\naxes[0].set_ylabel(\'Mean Squared Error\')\naxes[0].grid(True)\n\n# Plot 2: Training predictions\naxes[1].scatter(y_train, y_train_pred_orig, alpha=0.6)\naxes[1].plot([y_train.min(), y_train.max()], [y_train.min(), y_train.max()], \'r--\', lw=2)\naxes[1].set_xlabel(\'Actual Values\')\naxes[1].set_ylabel(\'Predicted Values\')\naxes[1].set_title(f\'Training Set (R² = {train_r2:.3f})\')\naxes[1].grid(True)\n\n# Plot 3: Test predictions\naxes[2].scatter(y_test, y_test_pred_orig, alpha=0.6)\naxes[2].plot([y_test.min(), y_test.max()], [y_test.min(), y_test.max()], \'r--\', lw=2)\naxes[2].set_xlabel(\'Actual Values\')\naxes[2].set_ylabel(\'Predicted Values\')\naxes[2].set_title(f\'Test Set (R² = {test_r2:.3f})\')\naxes[2].grid(True)\n\nplt.tight_layout()\nplt.show()\n\nprint(\'\nKey Concepts Demonstrated:\')\nprint(\'1. Feedforward: Data flows through layers with matrix operations\')\nprint(\'2. Backpropagation: Gradients computed using chain rule\')\nprint(\'3. Parameter updates: Weights adjusted based on gradients\')\nprint(\'4. Loss minimization: Network learns to reduce prediction error\')',
            realWorldApplication:
              "Tesla's Autopilot system relies on sophisticated feedforward and backpropagation algorithms to process real-time sensor data and make driving decisions. Their neural networks process inputs from 8 cameras, radar, and ultrasonic sensors through multiple layers, with each layer learning increasingly complex driving patterns—from detecting lane lines and traffic signs to understanding complex traffic scenarios and predicting other vehicles' behavior. The backpropagation algorithm continuously learns from millions of miles of driving data, with gradients computed across the entire network to improve decision-making. When the system encounters a challenging scenario, the error signals propagate backward through the network, adjusting thousands of parameters to better handle similar situations in the future. This continuous learning process, powered by feedforward prediction and backpropagation learning, enables Tesla vehicles to navigate complex real-world driving scenarios with increasing sophistication.",
          },
          {
            title:
              "Convolutional Neural Networks (CNNs): Mastering Visual Pattern Recognition",
            content:
              "Convolutional Neural Networks represent a breakthrough in computer vision, designed specifically to process grid-like data such as images. CNNs have revolutionized fields from medical imaging to autonomous vehicles by automatically learning hierarchical visual features without manual feature engineering.\n\nThe core innovation of CNNs lies in the convolutional layer, which applies learnable filters (kernels) across the input image. These filters detect local patterns like edges, textures, and shapes through convolution operations. Unlike fully connected layers, convolutions preserve spatial relationships and share parameters across the image, making them translation-invariant and computationally efficient.\n\nPooling layers reduce spatial dimensions while retaining important features, typically using max pooling to select the strongest activations in each region. This creates translation invariance and reduces computational requirements. The combination of convolution and pooling creates a hierarchical feature extraction system where early layers detect simple patterns and deeper layers combine these into complex objects.\n\nCNN architectures typically follow a pattern: convolution → activation → pooling, repeated multiple times, followed by fully connected layers for final classification. Modern architectures like ResNet, VGG, and EfficientNet have pushed the boundaries of what's possible, with some networks containing hundreds of layers and millions of parameters.\n\nThe power of CNNs comes from their ability to learn spatial hierarchies automatically. Early layers might learn to detect edges and corners, middle layers combine these into shapes and textures, and deep layers recognize complete objects and scenes. This hierarchical learning mirrors how the human visual system processes information, making CNNs incredibly effective for visual tasks.",
            codeExample:
              "# Python: Building a CNN for Image Classification with TensorFlow/Keras\nimport tensorflow as tf\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.metrics import classification_report, confusion_matrix\nimport seaborn as sns\n\n# Set random seeds for reproducibility\nnp.random.seed(42)\ntf.random.set_seed(42)\n\n# Load and preprocess CIFAR-10 dataset\nprint('Loading CIFAR-10 dataset...')\n(x_train, y_train), (x_test, y_test) = keras.datasets.cifar10.load_data()\n\n# Class names for CIFAR-10\nclass_names = ['airplane', 'automobile', 'bird', 'cat', 'deer', \n               'dog', 'frog', 'horse', 'ship', 'truck']\n\nprint(f'Training data shape: {x_train.shape}')\nprint(f'Test data shape: {x_test.shape}')\nprint(f'Number of classes: {len(class_names)}')\n\n# Normalize pixel values to [0, 1]\nx_train = x_train.astype('float32') / 255.0\nx_test = x_test.astype('float32') / 255.0\n\n# Convert labels to categorical\ny_train = keras.utils.to_categorical(y_train, 10)\ny_test = keras.utils.to_categorical(y_test, 10)\n\n# Build CNN architecture\ndef create_cnn_model():\n    model = keras.Sequential([\n        # First Convolutional Block\n        layers.Conv2D(32, (3, 3), activation='relu', input_shape=(32, 32, 3)),\n        layers.BatchNormalization(),\n        layers.Conv2D(32, (3, 3), activation='relu'),\n        layers.MaxPooling2D((2, 2)),\n        layers.Dropout(0.25),\n        \n        # Second Convolutional Block\n        layers.Conv2D(64, (3, 3), activation='relu'),\n        layers.BatchNormalization(),\n        layers.Conv2D(64, (3, 3), activation='relu'),\n        layers.MaxPooling2D((2, 2)),\n        layers.Dropout(0.25),\n        \n        # Third Convolutional Block\n        layers.Conv2D(128, (3, 3), activation='relu'),\n        layers.BatchNormalization(),\n        layers.Dropout(0.25),\n        \n        # Fully Connected Layers\n        layers.Flatten(),\n        layers.Dense(512, activation='relu'),\n        layers.BatchNormalization(),\n        layers.Dropout(0.5),\n        layers.Dense(10, activation='softmax')  # 10 classes\n    ])\n    \n    return model\n\n# Create and compile model\nmodel = create_cnn_model()\n\nmodel.compile(\n    optimizer='adam',\n    loss='categorical_crossentropy',\n    metrics=['accuracy']\n)\n\n# Display model architecture\nprint('\nCNN Architecture:')\nmodel.summary()\n\n# Calculate total parameters\ntotal_params = model.count_params()\nprint(f'\nTotal trainable parameters: {total_params:,}')\n\n# Data augmentation for better generalization\ndatagen = keras.preprocessing.image.ImageDataGenerator(\n    rotation_range=15,\n    width_shift_range=0.1,\n    height_shift_range=0.1,\n    horizontal_flip=True,\n    zoom_range=0.1\n)\n\ndatagen.fit(x_train)\n\n# Training callbacks\ncallbacks = [\n    keras.callbacks.EarlyStopping(patience=5, restore_best_weights=True),\n    keras.callbacks.ReduceLROnPlateau(factor=0.5, patience=3)\n]\n\n# Train the model\nprint('\nTraining CNN...')\nhistory = model.fit(\n    datagen.flow(x_train, y_train, batch_size=32),\n    steps_per_epoch=len(x_train) // 32,\n    epochs=20,  # Reduced for demo\n    validation_data=(x_test, y_test),\n    callbacks=callbacks,\n    verbose=1\n)\n\n# Evaluate model\ntest_loss, test_accuracy = model.evaluate(x_test, y_test, verbose=0)\nprint(f'\nTest Accuracy: {test_accuracy:.4f}')\nprint(f'Test Loss: {test_loss:.4f}')\n\n# Make predictions\ny_pred = model.predict(x_test)\ny_pred_classes = np.argmax(y_pred, axis=1)\ny_true_classes = np.argmax(y_test, axis=1)\n\n# Classification report\nprint('\nClassification Report:')\nprint(classification_report(y_true_classes, y_pred_classes, \n                          target_names=class_names))\n\n# Visualize training history\nfig, axes = plt.subplots(2, 2, figsize=(15, 10))\n\n# Training & Validation Accuracy\naxes[0, 0].plot(history.history['accuracy'], label='Training Accuracy')\naxes[0, 0].plot(history.history['val_accuracy'], label='Validation Accuracy')\naxes[0, 0].set_title('Model Accuracy')\naxes[0, 0].set_xlabel('Epoch')\naxes[0, 0].set_ylabel('Accuracy')\naxes[0, 0].legend()\naxes[0, 0].grid(True)\n\n# Training & Validation Loss\naxes[0, 1].plot(history.history['loss'], label='Training Loss')\naxes[0, 1].plot(history.history['val_loss'], label='Validation Loss')\naxes[0, 1].set_title('Model Loss')\naxes[0, 1].set_xlabel('Epoch')\naxes[0, 1].set_ylabel('Loss')\naxes[0, 1].legend()\naxes[0, 1].grid(True)\n\n# Confusion Matrix\ncm = confusion_matrix(y_true_classes, y_pred_classes)\nsns.heatmap(cm, annot=True, fmt='d', cmap='Blues', \n            xticklabels=class_names, yticklabels=class_names, ax=axes[1, 0])\naxes[1, 0].set_title('Confusion Matrix')\naxes[1, 0].set_xlabel('Predicted')\naxes[1, 0].set_ylabel('Actual')\n\n# Sample predictions\nindices = np.random.choice(len(x_test), 6, replace=False)\nfor i, idx in enumerate(indices[:6]):\n    if i < 6:\n        row = i // 3\n        col = i % 3\n        if i == 0:\n            axes[1, 1].axis('off')\n            # Create subplot for sample images\n            fig2, axes2 = plt.subplots(2, 3, figsize=(12, 8))\n            fig2.suptitle('Sample Predictions')\n        \n        ax = axes2[row, col] if i < 6 else None\n        if ax is not None:\n            ax.imshow(x_test[idx])\n            predicted_class = class_names[y_pred_classes[idx]]\n            true_class = class_names[y_true_classes[idx]]\n            confidence = np.max(y_pred[idx])\n            \n            color = 'green' if predicted_class == true_class else 'red'\n            ax.set_title(f'True: {true_class}\\nPred: {predicted_class}\\nConf: {confidence:.2f}', \n                        color=color)\n            ax.axis('off')\n\nplt.tight_layout()\nplt.show()\n\nif 'fig2' in locals():\n    plt.figure(fig2.number)\n    plt.tight_layout()\n    plt.show()\n\n# Visualize learned filters (first convolutional layer)\nfirst_layer_weights = model.layers[0].get_weights()[0]\nprint(f'\nFirst layer filter shape: {first_layer_weights.shape}')\n\n# Plot some filters\nfig, axes = plt.subplots(4, 8, figsize=(16, 8))\nfig.suptitle('Learned Filters (First Convolutional Layer)')\n\nfor i in range(32):\n    if i < 32:\n        row = i // 8\n        col = i % 8\n        filter_img = first_layer_weights[:, :, :, i]\n        # Normalize for visualization\n        filter_img = (filter_img - filter_img.min()) / (filter_img.max() - filter_img.min())\n        axes[row, col].imshow(filter_img)\n        axes[row, col].set_title(f'Filter {i+1}')\n        axes[row, col].axis('off')\n\nplt.tight_layout()\nplt.show()\n\nprint('\nCNN Key Concepts Demonstrated:')\nprint('1. Convolutional layers: Learn spatial features with shared parameters')\nprint('2. Pooling layers: Reduce spatial dimensions while preserving features')\nprint('3. Hierarchical learning: Simple to complex feature extraction')\nprint('4. Data augmentation: Improve generalization with transformed images')\nprint('5. Batch normalization: Stabilize training and improve convergence')",
            realWorldApplication:
              "Facebook's content moderation system processes over 3 billion images daily using advanced CNN architectures to automatically detect and remove harmful content. Their models, trained on massive datasets, can identify violence, hate symbols, nudity, and other policy violations with human-level accuracy. The CNN architecture learns hierarchical visual features—early layers detect edges and textures, middle layers recognize shapes and patterns, and deep layers understand complex scenes and contexts. Facebook's system combines multiple specialized CNNs: one for detecting faces and people, another for identifying objects and scenes, and specialized networks for detecting specific types of harmful content. This multi-layered approach, powered by CNNs processing millions of images per hour, helps maintain platform safety while allowing legitimate content to flourish, directly impacting the experience of billions of users worldwide.",
          },
          {
            title:
              "Recurrent Neural Networks (RNNs): Understanding Sequential Data and Memory",
            content:
              "Recurrent Neural Networks are designed to handle sequential data where the order of information matters, such as text, speech, time series, and video. Unlike feedforward networks, RNNs have memory that allows them to use information from previous time steps to inform current predictions.\n\nThe key innovation of RNNs is their recurrent connection, where the hidden state from the previous time step is fed back as input to the current time step. This creates a form of memory that allows the network to maintain information about what it has seen before. The hidden state acts as the network's memory, encoding information from the entire sequence up to the current point.\n\nTraditional RNNs suffer from the vanishing gradient problem, where gradients become exponentially small as they propagate back through time, making it difficult to learn long-term dependencies. This limitation led to the development of more sophisticated architectures like Long Short-Term Memory (LSTM) and Gated Recurrent Units (GRU).\n\nLSTMs solve the vanishing gradient problem through a gating mechanism that controls information flow. The forget gate decides what information to discard, the input gate determines what new information to store, and the output gate controls what parts of the cell state to output. This architecture allows LSTMs to selectively remember and forget information over long sequences.\n\nRNNs excel at tasks requiring sequential understanding: language modeling, machine translation, sentiment analysis, speech recognition, and time series forecasting. They can handle variable-length sequences and can be configured for one-to-one, one-to-many, many-to-one, or many-to-many mappings, making them incredibly versatile for sequence-to-sequence tasks.",
            codeExample:
              "# Python: Building RNN/LSTM for Time Series Prediction\nimport numpy as np\nimport pandas as pd\nimport matplotlib.pyplot as plt\nfrom sklearn.preprocessing import MinMaxScaler\nfrom sklearn.metrics import mean_squared_error, mean_absolute_error\nimport tensorflow as tf\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nimport warnings\nwarnings.filterwarnings('ignore')\n\n# Set random seeds\nnp.random.seed(42)\ntf.random.set_seed(42)\n\n# Generate synthetic time series data (stock price-like)\ndef generate_time_series(n_points=1000):\n    \"\"\"Generate synthetic time series with trend, seasonality, and noise\"\"\"\n    time = np.arange(n_points)\n    \n    # Trend component\n    trend = 0.02 * time\n    \n    # Seasonal components\n    seasonal1 = 10 * np.sin(2 * np.pi * time / 50)  # Short-term cycle\n    seasonal2 = 5 * np.sin(2 * np.pi * time / 200)   # Long-term cycle\n    \n    # Random walk component\n    random_walk = np.cumsum(np.random.randn(n_points) * 0.5)\n    \n    # Combine components\n    series = 100 + trend + seasonal1 + seasonal2 + random_walk\n    \n    return series\n\n# Create dataset\nprint('Generating time series data...')\ndata = generate_time_series(1200)\ntime_index = pd.date_range('2020-01-01', periods=len(data), freq='D')\ndf = pd.DataFrame({'value': data}, index=time_index)\n\nprint(f'Dataset shape: {df.shape}')\nprint(f'Date range: {df.index[0]} to {df.index[-1]}')\n\n# Visualize the data\nplt.figure(figsize=(15, 6))\nplt.plot(df.index, df['value'])\nplt.title('Generated Time Series Data')\nplt.xlabel('Date')\nplt.ylabel('Value')\nplt.grid(True)\nplt.show()\n\n# Prepare data for RNN\ndef create_sequences(data, sequence_length):\n    \"\"\"Create input-output sequences for RNN training\"\"\"\n    X, y = [], []\n    for i in range(len(data) - sequence_length):\n        X.append(data[i:(i + sequence_length)])\n        y.append(data[i + sequence_length])\n    return np.array(X), np.array(y)\n\n# Normalize the data\nscaler = MinMaxScaler()\nscaled_data = scaler.fit_transform(df[['value']])\n\n# Create sequences\nsequence_length = 60  # Use 60 days to predict next day\nX, y = create_sequences(scaled_data.flatten(), sequence_length)\n\nprint(f'Sequence shape: X={X.shape}, y={y.shape}')\n\n# Split into train/test sets\ntrain_size = int(0.8 * len(X))\nX_train, X_test = X[:train_size], X[train_size:]\ny_train, y_test = y[:train_size], y[train_size:]\n\n# Reshape for RNN (samples, time_steps, features)\nX_train = X_train.reshape((X_train.shape[0], X_train.shape[1], 1))\nX_test = X_test.reshape((X_test.shape[0], X_test.shape[1], 1))\n\nprint(f'Training data: X_train={X_train.shape}, y_train={y_train.shape}')\nprint(f'Test data: X_test={X_test.shape}, y_test={y_test.shape}')\n\n# Build RNN models\ndef create_simple_rnn():\n    \"\"\"Simple RNN model\"\"\"\n    model = keras.Sequential([\n        layers.SimpleRNN(50, return_sequences=True, input_shape=(sequence_length, 1)),\n        layers.Dropout(0.2),\n        layers.SimpleRNN(50),\n        layers.Dropout(0.2),\n        layers.Dense(1)\n    ])\n    return model\n\ndef create_lstm_model():\n    \"\"\"LSTM model\"\"\"\n    model = keras.Sequential([\n        layers.LSTM(50, return_sequences=True, input_shape=(sequence_length, 1)),\n        layers.Dropout(0.2),\n        layers.LSTM(50, return_sequences=True),\n        layers.Dropout(0.2),\n        layers.LSTM(50),\n        layers.Dropout(0.2),\n        layers.Dense(1)\n    ])\n    return model\n\ndef create_gru_model():\n    \"\"\"GRU model\"\"\"\n    model = keras.Sequential([\n        layers.GRU(50, return_sequences=True, input_shape=(sequence_length, 1)),\n        layers.Dropout(0.2),\n        layers.GRU(50),\n        layers.Dropout(0.2),\n        layers.Dense(1)\n    ])\n    return model\n\n# Train and compare models\nmodels = {\n    'Simple RNN': create_simple_rnn(),\n    'LSTM': create_lstm_model(),\n    'GRU': create_gru_model()\n}\n\nresults = {}\n\nfor name, model in models.items():\n    print(f'\nTraining {name}...')\n    \n    # Compile model\n    model.compile(optimizer='adam', loss='mse', metrics=['mae'])\n    \n    # Train model\n    history = model.fit(\n        X_train, y_train,\n        epochs=50,\n        batch_size=32,\n        validation_split=0.2,\n        verbose=0,\n        callbacks=[keras.callbacks.EarlyStopping(patience=10, restore_best_weights=True)]\n    )\n    \n    # Make predictions\n    train_pred = model.predict(X_train, verbose=0)\n    test_pred = model.predict(X_test, verbose=0)\n    \n    # Inverse transform predictions\n    train_pred_orig = scaler.inverse_transform(train_pred)\n    test_pred_orig = scaler.inverse_transform(test_pred)\n    y_train_orig = scaler.inverse_transform(y_train.reshape(-1, 1))\n    y_test_orig = scaler.inverse_transform(y_test.reshape(-1, 1))\n    \n    # Calculate metrics\n    train_rmse = np.sqrt(mean_squared_error(y_train_orig, train_pred_orig))\n    test_rmse = np.sqrt(mean_squared_error(y_test_orig, test_pred_orig))\n    train_mae = mean_absolute_error(y_train_orig, train_pred_orig)\n    test_mae = mean_absolute_error(y_test_orig, test_pred_orig)\n    \n    results[name] = {\n        'model': model,\n        'history': history,\n        'train_rmse': train_rmse,\n        'test_rmse': test_rmse,\n        'train_mae': train_mae,\n        'test_mae': test_mae,\n        'test_pred': test_pred_orig,\n        'y_test': y_test_orig\n    }\n    \n    print(f'{name} - Train RMSE: {train_rmse:.4f}, Test RMSE: {test_rmse:.4f}')\n\n# Compare results\nprint('\nModel Comparison:')\nprint('=' * 60)\nfor name, result in results.items():\n    print(f'{name:12} | Train RMSE: {result[\"train_rmse\"]:.4f} | Test RMSE: {result[\"test_rmse\"]:.4f}')\n\n# Visualize results\nfig, axes = plt.subplots(2, 2, figsize=(16, 12))\n\n# Plot 1: Training history comparison\nfor name, result in results.items():\n    axes[0, 0].plot(result['history'].history['loss'], label=f'{name} Train')\n    axes[0, 0].plot(result['history'].history['val_loss'], label=f'{name} Val', linestyle='--')\naxes[0, 0].set_title('Training Loss Comparison')\naxes[0, 0].set_xlabel('Epoch')\naxes[0, 0].set_ylabel('Loss')\naxes[0, 0].legend()\naxes[0, 0].grid(True)\n\n# Plot 2: RMSE comparison\nmodel_names = list(results.keys())\ntrain_rmses = [results[name]['train_rmse'] for name in model_names]\ntest_rmses = [results[name]['test_rmse'] for name in model_names]\n\nx = np.arange(len(model_names))\nwidth = 0.35\n\naxes[0, 1].bar(x - width/2, train_rmses, width, label='Train RMSE')\naxes[0, 1].bar(x + width/2, test_rmses, width, label='Test RMSE')\naxes[0, 1].set_xlabel('Model')\naxes[0, 1].set_ylabel('RMSE')\naxes[0, 1].set_title('RMSE Comparison')\naxes[0, 1].set_xticks(x)\naxes[0, 1].set_xticklabels(model_names)\naxes[0, 1].legend()\naxes[0, 1].grid(True, alpha=0.3)\n\n# Plot 3: Best model predictions\nbest_model_name = min(results.keys(), key=lambda x: results[x]['test_rmse'])\nbest_result = results[best_model_name]\n\n# Plot last 200 points for clarity\nplot_points = 200\ntest_dates = df.index[train_size + sequence_length:train_size + sequence_length + len(best_result['y_test'])]\n\naxes[1, 0].plot(test_dates[-plot_points:], best_result['y_test'][-plot_points:], \n                label='Actual', linewidth=2)\naxes[1, 0].plot(test_dates[-plot_points:], best_result['test_pred'][-plot_points:], \n                label='Predicted', linewidth=2)\naxes[1, 0].set_title(f'Best Model Predictions ({best_model_name})')\naxes[1, 0].set_xlabel('Date')\naxes[1, 0].set_ylabel('Value')\naxes[1, 0].legend()\naxes[1, 0].grid(True)\n\n# Plot 4: Prediction errors\nerrors = best_result['y_test'] - best_result['test_pred']\naxes[1, 1].hist(errors, bins=30, alpha=0.7, edgecolor='black')\naxes[1, 1].set_title('Prediction Errors Distribution')\naxes[1, 1].set_xlabel('Error')\naxes[1, 1].set_ylabel('Frequency')\naxes[1, 1].grid(True, alpha=0.3)\n\nplt.tight_layout()\nplt.show()\n\nprint(f'\nBest performing model: {best_model_name}')\nprint(f'Test RMSE: {results[best_model_name][\"test_rmse\"]:.4f}')\nprint(f'Test MAE: {results[best_model_name][\"test_mae\"]:.4f}')\n\nprint('\nRNN Key Concepts Demonstrated:')\nprint('1. Sequential processing: Networks process data step by step')\nprint('2. Memory mechanism: Hidden states carry information across time steps')\nprint('3. LSTM gates: Control information flow to handle long sequences')\nprint('4. Time series forecasting: Predict future values from historical patterns')\nprint('5. Model comparison: Different architectures for different sequence tasks')",
            realWorldApplication:
              "Google Translate processes over 100 billion words daily using advanced RNN architectures, particularly Transformer models that evolved from RNN concepts. Their neural machine translation system uses encoder-decoder RNN architectures where the encoder RNN processes the source language sentence word by word, building up a representation of its meaning, while the decoder RNN generates the target language translation step by step. The attention mechanism, originally developed for RNNs, allows the model to focus on relevant parts of the source sentence when generating each target word. This sequential processing capability enables Google Translate to handle complex linguistic phenomena like word order differences, idiomatic expressions, and contextual meaning across 100+ languages. The system's ability to maintain context across long sentences and understand sequential dependencies in language has revolutionized global communication, breaking down language barriers for billions of users worldwide.",
          },
          {
            title:
              "Transfer Learning and Pre-trained Models: Standing on the Shoulders of Giants",
            content:
              "Transfer learning represents one of the most practical and powerful techniques in modern deep learning, allowing practitioners to leverage pre-trained models and adapt them to new tasks with limited data and computational resources. This approach has democratized deep learning by making state-of-the-art performance accessible without requiring massive datasets or computational infrastructure.\n\nThe fundamental principle behind transfer learning is that features learned on one task can be useful for related tasks. Pre-trained models, typically trained on large datasets like ImageNet (millions of images) or Common Crawl (billions of text tokens), learn general-purpose features that transfer well to specific domains. Lower layers learn basic features (edges, textures, basic language patterns), while higher layers learn task-specific features.\n\nThere are several approaches to transfer learning: feature extraction freezes the pre-trained layers and only trains new classifier layers, fine-tuning allows gradual unfreezing and retraining of pre-trained layers with lower learning rates, and domain adaptation specifically addresses differences between source and target domains. The choice depends on dataset size, similarity to the original task, and computational constraints.\n\nPre-trained models have become the foundation of modern AI applications. In computer vision, models like ResNet, EfficientNet, and Vision Transformers provide excellent starting points for image classification, object detection, and segmentation. In natural language processing, models like BERT, GPT, and T5 have revolutionized text understanding and generation tasks.\n\nThe benefits of transfer learning are substantial: dramatically reduced training time, improved performance with limited data, lower computational requirements, and faster experimentation cycles. This has enabled small teams and organizations to build sophisticated AI applications that would have been impossible to develop from scratch, accelerating innovation across industries.",
            codeExample:
              "# Python: Transfer Learning with Pre-trained Models\nimport tensorflow as tf\nfrom tensorflow import keras\nfrom tensorflow.keras import layers\nfrom tensorflow.keras.applications import VGG16, ResNet50, EfficientNetB0\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.metrics import classification_report\nimport os\nfrom PIL import Image\nimport requests\nfrom io import BytesIO\n\n# Set random seeds\nnp.random.seed(42)\ntf.random.set_seed(42)\n\n# Create a custom dataset (simulating a specific domain)\ndef create_custom_dataset():\n    \"\"\"Create a small custom dataset for demonstration\"\"\"\n    # For demo purposes, we'll use a subset of CIFAR-10\n    (x_train, y_train), (x_test, y_test) = keras.datasets.cifar10.load_data()\n    \n    # Select only 3 classes: cats (3), dogs (5), horses (7)\n    selected_classes = [3, 5, 7]\n    class_names = ['cat', 'dog', 'horse']\n    \n    # Filter data\n    train_mask = np.isin(y_train.flatten(), selected_classes)\n    test_mask = np.isin(y_test.flatten(), selected_classes)\n    \n    x_train_filtered = x_train[train_mask]\n    y_train_filtered = y_train[train_mask]\n    x_test_filtered = x_test[test_mask]\n    y_test_filtered = y_test[test_mask]\n    \n    # Remap labels to 0, 1, 2\n    label_map = {3: 0, 5: 1, 7: 2}\n    y_train_remapped = np.array([label_map[label[0]] for label in y_train_filtered])\n    y_test_remapped = np.array([label_map[label[0]] for label in y_test_filtered])\n    \n    # Take only a small subset to simulate limited data\n    n_train_per_class = 500\n    n_test_per_class = 100\n    \n    x_train_small, y_train_small = [], []\n    x_test_small, y_test_small = [], []\n    \n    for class_idx in range(3):\n        # Training data\n        class_mask = y_train_remapped == class_idx\n        class_data = x_train_filtered[class_mask][:n_train_per_class]\n        class_labels = y_train_remapped[class_mask][:n_train_per_class]\n        x_train_small.extend(class_data)\n        y_train_small.extend(class_labels)\n        \n        # Test data\n        class_mask = y_test_remapped == class_idx\n        class_data = x_test_filtered[class_mask][:n_test_per_class]\n        class_labels = y_test_remapped[class_mask][:n_test_per_class]\n        x_test_small.extend(class_data)\n        y_test_small.extend(class_labels)\n    \n    return (np.array(x_train_small), np.array(y_train_small)), \\\n           (np.array(x_test_small), np.array(y_test_small)), class_names\n\n# Load custom dataset\nprint('Creating custom dataset...')\n(x_train, y_train), (x_test, y_test), class_names = create_custom_dataset()\n\nprint(f'Training data: {x_train.shape}')\nprint(f'Test data: {x_test.shape}')\nprint(f'Classes: {class_names}')\n\n# Preprocess data\nx_train = x_train.astype('float32') / 255.0\nx_test = x_test.astype('float32') / 255.0\n\n# Resize images to 224x224 for pre-trained models\nx_train_resized = tf.image.resize(x_train, [224, 224])\nx_test_resized = tf.image.resize(x_test, [224, 224])\n\n# Convert labels to categorical\ny_train_cat = keras.utils.to_categorical(y_train, 3)\ny_test_cat = keras.utils.to_categorical(y_test, 3)\n\n# Define transfer learning approaches\ndef create_model_from_scratch():\n    \"\"\"Create a simple CNN from scratch for comparison\"\"\"\n    model = keras.Sequential([\n        layers.Conv2D(32, 3, activation='relu', input_shape=(224, 224, 3)),\n        layers.MaxPooling2D(),\n        layers.Conv2D(64, 3, activation='relu'),\n        layers.MaxPooling2D(),\n        layers.Conv2D(128, 3, activation='relu'),\n        layers.MaxPooling2D(),\n        layers.Flatten(),\n        layers.Dense(128, activation='relu'),\n        layers.Dropout(0.5),\n        layers.Dense(3, activation='softmax')\n    ])\n    return model\n\ndef create_transfer_model_feature_extraction(base_model_name='VGG16'):\n    \"\"\"Create transfer learning model with feature extraction\"\"\"\n    # Load pre-trained model\n    if base_model_name == 'VGG16':\n        base_model = VGG16(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n    elif base_model_name == 'ResNet50':\n        base_model = ResNet50(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n    elif base_model_name == 'EfficientNetB0':\n        base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n    \n    # Freeze base model\n    base_model.trainable = False\n    \n    # Add custom classifier\n    model = keras.Sequential([\n        base_model,\n        layers.GlobalAveragePooling2D(),\n        layers.Dense(128, activation='relu'),\n        layers.Dropout(0.5),\n        layers.Dense(3, activation='softmax')\n    ])\n    \n    return model\n\ndef create_transfer_model_fine_tuning(base_model_name='VGG16'):\n    \"\"\"Create transfer learning model with fine-tuning\"\"\"\n    # Load pre-trained model\n    if base_model_name == 'VGG16':\n        base_model = VGG16(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n        unfreeze_from = 15  # Unfreeze last few layers\n    elif base_model_name == 'ResNet50':\n        base_model = ResNet50(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n        unfreeze_from = 140\n    elif base_model_name == 'EfficientNetB0':\n        base_model = EfficientNetB0(weights='imagenet', include_top=False, input_shape=(224, 224, 3))\n        unfreeze_from = 200\n    \n    # Initially freeze all layers\n    base_model.trainable = False\n    \n    # Add custom classifier\n    model = keras.Sequential([\n        base_model,\n        layers.GlobalAveragePooling2D(),\n        layers.Dense(128, activation='relu'),\n        layers.Dropout(0.5),\n        layers.Dense(3, activation='softmax')\n    ])\n    \n    # Compile and train with frozen base\n    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])\n    \n    # Train for a few epochs\n    model.fit(x_train_resized, y_train_cat, epochs=5, validation_split=0.2, verbose=0)\n    \n    # Unfreeze top layers for fine-tuning\n    base_model.trainable = True\n    for layer in base_model.layers[:unfreeze_from]:\n        layer.trainable = False\n    \n    # Recompile with lower learning rate\n    model.compile(optimizer=keras.optimizers.Adam(1e-5), \n                  loss='categorical_crossentropy', metrics=['accuracy'])\n    \n    return model\n\n# Train and compare different approaches\nmodels_to_compare = {\n    'From Scratch': create_model_from_scratch(),\n    'VGG16 Feature Extraction': create_transfer_model_feature_extraction('VGG16'),\n    'ResNet50 Feature Extraction': create_transfer_model_feature_extraction('ResNet50'),\n    'VGG16 Fine-tuning': create_transfer_model_fine_tuning('VGG16')\n}\n\nresults = {}\n\nfor name, model in models_to_compare.items():\n    print(f'\nTraining {name}...')\n    \n    # Compile model (if not already compiled)\n    if not model.optimizer:\n        if 'Fine-tuning' in name:\n            model.compile(optimizer=keras.optimizers.Adam(1e-5), \n                         loss='categorical_crossentropy', metrics=['accuracy'])\n        else:\n            model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])\n    \n    # Train model\n    epochs = 10 if 'From Scratch' in name else 5\n    history = model.fit(\n        x_train_resized, y_train_cat,\n        epochs=epochs,\n        batch_size=32,\n        validation_split=0.2,\n        verbose=0\n    )\n    \n    # Evaluate model\n    test_loss, test_accuracy = model.evaluate(x_test_resized, y_test_cat, verbose=0)\n    \n    # Make predictions\n    y_pred = model.predict(x_test_resized, verbose=0)\n    y_pred_classes = np.argmax(y_pred, axis=1)\n    \n    results[name] = {\n        'model': model,\n        'history': history,\n        'test_accuracy': test_accuracy,\n        'test_loss': test_loss,\n        'y_pred_classes': y_pred_classes,\n        'trainable_params': model.count_params()\n    }\n    \n    print(f'{name} - Test Accuracy: {test_accuracy:.4f}, Trainable Params: {model.count_params():,}')\n\n# Compare results\nprint('\nModel Comparison Summary:')\nprint('=' * 80)\nprint(f'{\"\": <25} | {\"\": <12} | {\"\": <15} | {\"\": <15}')\nprint(f'{\"\": <25} | {\"\": <12} | {\"\": <15} | {\"\": <15}')\nprint('-' * 80)\n\nfor name, result in results.items():\n    print(f'{name: <25} | {result[\"test_accuracy\"]:.4f}       | {result[\"test_loss\"]:.4f}          | {result[\"trainable_params\"]:,}')\n\n# Visualize results\nfig, axes = plt.subplots(2, 2, figsize=(16, 12))\n\n# Plot 1: Test accuracy comparison\nmodel_names = list(results.keys())\naccuracies = [results[name]['test_accuracy'] for name in model_names]\ncolors = ['red', 'blue', 'green', 'orange']\n\naxes[0, 0].bar(range(len(model_names)), accuracies, color=colors)\naxes[0, 0].set_xlabel('Model')\naxes[0, 0].set_ylabel('Test Accuracy')\naxes[0, 0].set_title('Test Accuracy Comparison')\naxes[0, 0].set_xticks(range(len(model_names)))\naxes[0, 0].set_xticklabels(model_names, rotation=45, ha='right')\naxes[0, 0].grid(True, alpha=0.3)\n\n# Add accuracy values on bars\nfor i, acc in enumerate(accuracies):\n    axes[0, 0].text(i, acc + 0.01, f'{acc:.3f}', ha='center', va='bottom')\n\n# Plot 2: Training history for best models\nbest_models = ['VGG16 Feature Extraction', 'VGG16 Fine-tuning']\nfor name in best_models:\n    if name in results:\n        history = results[name]['history']\n        axes[0, 1].plot(history.history['accuracy'], label=f'{name} Train')\n        axes[0, 1].plot(history.history['val_accuracy'], label=f'{name} Val', linestyle='--')\n\naxes[0, 1].set_xlabel('Epoch')\naxes[0, 1].set_ylabel('Accuracy')\naxes[0, 1].set_title('Training History (Best Models)')\naxes[0, 1].legend()\naxes[0, 1].grid(True)\n\n# Plot 3: Parameter count comparison\nparams = [results[name]['trainable_params'] for name in model_names]\naxes[1, 0].bar(range(len(model_names)), params, color=colors)\naxes[1, 0].set_xlabel('Model')\naxes[1, 0].set_ylabel('Trainable Parameters')\naxes[1, 0].set_title('Model Complexity Comparison')\naxes[1, 0].set_xticks(range(len(model_names)))\naxes[1, 0].set_xticklabels(model_names, rotation=45, ha='right')\naxes[1, 0].set_yscale('log')\naxes[1, 0].grid(True, alpha=0.3)\n\n# Plot 4: Sample predictions from best model\nbest_model_name = max(results.keys(), key=lambda x: results[x]['test_accuracy'])\nbest_predictions = results[best_model_name]['y_pred_classes']\n\n# Show some sample predictions\nsample_indices = np.random.choice(len(x_test), 6, replace=False)\nfor i, idx in enumerate(sample_indices):\n    row = i // 3\n    col = i % 3\n    if i < 6:\n        if i == 0:\n            axes[1, 1].axis('off')\n            # Create new figure for sample predictions\n            fig2, axes2 = plt.subplots(2, 3, figsize=(12, 8))\n            fig2.suptitle(f'Sample Predictions - {best_model_name}')\n        \n        ax = axes2[row, col]\n        ax.imshow(x_test[idx])\n        predicted_class = class_names[best_predictions[idx]]\n        true_class = class_names[y_test[idx]]\n        \n        color = 'green' if predicted_class == true_class else 'red'\n        ax.set_title(f'True: {true_class}\\nPred: {predicted_class}', color=color)\n        ax.axis('off')\n\nplt.tight_layout()\nplt.show()\n\nif 'fig2' in locals():\n    plt.figure(fig2.number)\n    plt.tight_layout()\n    plt.show()\n\n# Print detailed classification report for best model\nprint(f'\nDetailed Results for Best Model ({best_model_name}):')\nprint(classification_report(y_test, best_predictions, target_names=class_names))\n\nprint('\nTransfer Learning Key Concepts Demonstrated:')\nprint('1. Feature extraction: Use pre-trained features with new classifier')\nprint('2. Fine-tuning: Gradually unfreeze and retrain pre-trained layers')\nprint('3. Efficiency: Achieve better results with less data and training time')\nprint('4. Model comparison: Different architectures for different performance needs')\nprint('5. Practical application: Leverage existing models for new domains')",
            realWorldApplication:
              "Medical imaging company PathAI uses transfer learning to revolutionize cancer diagnosis, starting with models pre-trained on ImageNet and adapting them to analyze pathology slides. Their approach begins with convolutional networks trained on millions of natural images, then fine-tunes these models on hundreds of thousands of annotated medical images. The pre-trained features that recognize edges, textures, and patterns in natural images prove remarkably effective at identifying cellular structures, tissue patterns, and abnormalities in medical scans. This transfer learning approach allows PathAI to achieve expert-level accuracy in detecting various cancers while requiring significantly less medical training data than training from scratch. Their models now assist pathologists in hospitals worldwide, reducing diagnosis time from hours to minutes while improving accuracy, directly impacting patient outcomes and healthcare efficiency. The success demonstrates how transfer learning democratizes AI development, enabling specialized applications with limited domain-specific data.",
          },
        ],
        quiz: [
          {
            question:
              "What is the primary advantage of neural networks over traditional machine learning algorithms?",
            options: [
              "They always train faster",
              "They can automatically learn complex, non-linear feature representations",
              "They require less data",
              "They are easier to interpret",
            ],
            correctAnswer: 1,
            explanation:
              "Neural networks excel at automatically learning hierarchical, non-linear feature representations from raw data, eliminating the need for manual feature engineering that traditional algorithms require.",
          },
          {
            question:
              "What role do activation functions play in neural networks?",
            options: [
              "They determine the learning rate",
              "They introduce non-linearity and determine neuron output",
              "They initialize the weights",
              "They prevent overfitting",
            ],
            correctAnswer: 1,
            explanation:
              "Activation functions introduce non-linearity into the network, allowing it to learn complex patterns, and determine whether and how strongly a neuron should be activated based on its input.",
          },
          {
            question: "What is backpropagation?",
            options: [
              "A method to initialize weights",
              "An algorithm that computes gradients to update network parameters",
              "A technique to prevent overfitting",
              "A way to visualize neural networks",
            ],
            correctAnswer: 1,
            explanation:
              "Backpropagation is the algorithm that computes gradients of the loss function with respect to each parameter in the network, enabling the network to learn by updating weights in the direction that reduces error.",
          },
          {
            question:
              "What makes CNNs particularly effective for image processing?",
            options: [
              "They use more layers than other networks",
              "They preserve spatial relationships and share parameters across the image",
              "They train faster on images",
              "They require less memory",
            ],
            correctAnswer: 1,
            explanation:
              "CNNs use convolutional layers that preserve spatial relationships in images and share parameters (filters) across different regions, making them translation-invariant and efficient for visual pattern recognition.",
          },
          {
            question:
              "What problem do LSTM networks solve that traditional RNNs struggle with?",
            options: [
              "Processing images",
              "The vanishing gradient problem in long sequences",
              "Overfitting",
              "Slow training speed",
            ],
            correctAnswer: 1,
            explanation:
              "LSTMs solve the vanishing gradient problem through gating mechanisms that control information flow, allowing them to learn long-term dependencies in sequences that traditional RNNs cannot capture effectively.",
          },
          {
            question:
              "In transfer learning, what does 'feature extraction' mean?",
            options: [
              "Creating new features from scratch",
              "Freezing pre-trained layers and only training new classifier layers",
              "Removing unnecessary features",
              "Converting images to features",
            ],
            correctAnswer: 1,
            explanation:
              "Feature extraction in transfer learning involves freezing the weights of pre-trained layers (using them as fixed feature extractors) and only training new classifier layers on top, leveraging learned representations without modifying them.",
          },
          {
            question: "What is the main purpose of pooling layers in CNNs?",
            options: [
              "To increase the number of parameters",
              "To reduce spatial dimensions while retaining important features",
              "To add non-linearity",
              "To prevent overfitting",
            ],
            correctAnswer: 1,
            explanation:
              "Pooling layers reduce the spatial dimensions of feature maps while retaining the most important information, creating translation invariance and reducing computational requirements.",
          },
          {
            question:
              "What distinguishes RNNs from feedforward neural networks?",
            options: [
              "RNNs have more layers",
              "RNNs have recurrent connections that create memory",
              "RNNs use different activation functions",
              "RNNs are only used for images",
            ],
            correctAnswer: 1,
            explanation:
              "RNNs have recurrent connections where the hidden state from previous time steps is fed back as input, creating a form of memory that allows them to process sequential data and maintain context.",
          },
          {
            question:
              "Why is transfer learning particularly valuable for small datasets?",
            options: [
              "It makes training faster",
              "It leverages features learned from large datasets, reducing the need for extensive training data",
              "It prevents overfitting automatically",
              "It requires less computational power",
            ],
            correctAnswer: 1,
            explanation:
              "Transfer learning allows you to leverage features learned from large datasets (like ImageNet), providing a strong starting point that requires less domain-specific training data to achieve good performance.",
          },
          {
            question: "What is the vanishing gradient problem?",
            options: [
              "When gradients become too large",
              "When gradients become exponentially small in deep networks, hindering learning",
              "When the network stops learning",
              "When weights become zero",
            ],
            correctAnswer: 1,
            explanation:
              "The vanishing gradient problem occurs when gradients become exponentially smaller as they propagate backward through deep networks, making it difficult for early layers to learn and limiting the network's ability to capture long-term dependencies.",
          },
          {
            question: "What is the purpose of the sigmoid activation function?",
            options: [
              "To speed up training",
              "To map any input to a value between 0 and 1, useful for probabilities",
              "To prevent overfitting",
              "To initialize weights",
            ],
            correctAnswer: 1,
            explanation:
              "The sigmoid function maps any real number to a value between 0 and 1, making it useful for binary classification problems and situations where you need probability-like outputs.",
          },
          {
            question:
              "In fine-tuning, why do we typically use a lower learning rate?",
            options: [
              "To speed up convergence",
              "To make small adjustments to pre-trained features without destroying them",
              "To prevent overfitting",
              "To reduce computational cost",
            ],
            correctAnswer: 1,
            explanation:
              "Lower learning rates in fine-tuning ensure that we make small, careful adjustments to the pre-trained features rather than drastically changing them, preserving the valuable representations learned on the original task.",
          },
          {
            question: "What is the main advantage of using pre-trained models?",
            options: [
              "They are always more accurate",
              "They provide a strong starting point with learned features, reducing training time and data requirements",
              "They are smaller in size",
              "They work only with images",
            ],
            correctAnswer: 1,
            explanation:
              "Pre-trained models provide a strong foundation with features learned from large datasets, significantly reducing the amount of training data and time needed to achieve good performance on new tasks.",
          },
          {
            question: "What does 'end-to-end learning' mean in deep learning?",
            options: [
              "Training only the last layer",
              "Learning the entire mapping from input to output without manual feature engineering",
              "Using pre-trained models",
              "Training for a fixed number of epochs",
            ],
            correctAnswer: 1,
            explanation:
              "End-to-end learning means the neural network learns the complete mapping from raw input to final output automatically, without requiring manual feature engineering or intermediate processing steps.",
          },
          {
            question: "What is the purpose of dropout in neural networks?",
            options: [
              "To speed up training",
              "To prevent overfitting by randomly setting some neurons to zero during training",
              "To initialize weights",
              "To add non-linearity",
            ],
            correctAnswer: 1,
            explanation:
              "Dropout prevents overfitting by randomly setting a fraction of neurons to zero during training, forcing the network to not rely too heavily on any single neuron and improving generalization.",
          },
        ],
      },
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-500";
      case "Intermediate":
        return "bg-yellow-500";
      case "Advanced":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleModuleClick = (module: LearningModule) => {
    // Check if this is the deep learning module and user doesn't have premium access
    if (module.id === "deep-learning-intro" && !hasPremiumAccess) {
      navigate("/pricing");
      return;
    }
    setSelectedModule(module);
  };

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionIndex]: answerIndex }));
  };

  const calculateQuizScore = () => {
    if (!selectedModule?.detailedContent?.quiz) return 0;
    const correct = selectedModule.detailedContent.quiz.filter(
      (q, index) => quizAnswers[index] === q.correctAnswer,
    ).length;
    return Math.round(
      (correct / selectedModule.detailedContent.quiz.length) * 100,
    );
  };

  const handleQuizSubmit = async () => {
    if (!selectedModule?.detailedContent?.quiz || !user) {
      console.error("Cannot submit quiz: missing module, quiz data, or user");
      return;
    }

    setIsSubmittingQuiz(true);

    try {
      const score = calculateQuizScore();
      const correctAnswers = selectedModule.detailedContent.quiz.filter(
        (q, index) => quizAnswers[index] === q.correctAnswer,
      ).length;
      const totalQuestions = selectedModule.detailedContent.quiz.length;

      // Calculate time spent (in minutes)
      const timeSpent = quizStartTime
        ? Math.round(
            (new Date().getTime() - quizStartTime.getTime()) / (1000 * 60),
          )
        : 5; // Default to 5 minutes if start time not tracked

      // Submit quiz attempt to database
      await submitQuizAttempt({
        moduleId: selectedModule.id,
        moduleName: selectedModule.title,
        score,
        totalQuestions,
        correctAnswers,
        timeSpent: Math.max(1, timeSpent), // Ensure at least 1 minute
        difficulty: selectedModule.difficulty,
      });

      console.log("Quiz attempt submitted successfully:", {
        moduleId: selectedModule.id,
        moduleName: selectedModule.title,
        score,
        correctAnswers,
        totalQuestions,
        timeSpent,
      });

      setShowQuizResults(true);
    } catch (error) {
      console.error("Error submitting quiz attempt:", error);
      // Still show results even if submission fails
      setShowQuizResults(true);
    } finally {
      setIsSubmittingQuiz(false);
    }
  };

  if (selectedModule) {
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

        <div className="max-w-6xl mx-auto p-8 relative z-10">
          <Button
            variant="ghost"
            onClick={() => setSelectedModule(null)}
            className="mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Modules
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Module Header */}
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`w-16 h-16 bg-gradient-to-r ${selectedModule.color} rounded-xl flex items-center justify-center`}
              >
                {selectedModule.icon}
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2 gradient-text">
                  {selectedModule.title}
                </h1>
                <div className="flex gap-2">
                  <Badge
                    className={getDifficultyColor(selectedModule.difficulty)}
                  >
                    {selectedModule.difficulty}
                  </Badge>
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {selectedModule.duration}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 mb-8 p-1 bg-muted/20 rounded-lg">
              <Button
                variant={activeTab === "overview" ? "default" : "ghost"}
                onClick={() => setActiveTab("overview")}
                className="flex-1"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Overview
              </Button>
              <Button
                variant={activeTab === "content" ? "default" : "ghost"}
                onClick={() => setActiveTab("content")}
                className="flex-1"
              >
                <FileText className="h-4 w-4 mr-2" />
                Content
              </Button>
              <Button
                variant={activeTab === "quiz" ? "default" : "ghost"}
                onClick={() => setActiveTab("quiz")}
                className="flex-1"
              >
                <HelpCircle className="h-4 w-4 mr-2" />
                Quiz
              </Button>
            </div>

            {/* Tab Content */}
            {activeTab === "overview" && (
              <div className="space-y-8">
                {/* Module Summary */}
                <Card className="border-l-4 border-l-blue-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      Module Overview
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {selectedModule.summary}
                    </p>
                  </CardContent>
                </Card>

                {/* Learning Objectives */}
                <Card className="border-l-4 border-l-green-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5" />
                      Learning Objectives
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {selectedModule.learningObjectives.map(
                        (objective, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 p-3 bg-green-50/10 rounded-lg border border-green-200/20"
                          >
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <p className="leading-relaxed">{objective}</p>
                          </div>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Topics Covered */}
                <Card className="border-l-4 border-l-purple-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="h-5 w-5" />
                      Topics Covered
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedModule.topics.map((topic, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-4 bg-purple-50/10 rounded-lg border border-purple-200/20 hover:bg-purple-50/20 transition-colors"
                        >
                          <div className="w-3 h-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"></div>
                          <span className="font-medium">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Related Projects */}
                <Card className="border-l-4 border-l-orange-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5" />
                      Related Projects
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {selectedModule.relatedProjects.map((project, index) => (
                        <div
                          key={index}
                          className="p-4 border rounded-lg hover:bg-orange-50/10 transition-colors cursor-pointer border-orange-200/20 hover:border-orange-300/40"
                        >
                          <h4 className="font-semibold text-orange-300">
                            {project}
                          </h4>
                          <p className="text-sm text-muted-foreground mt-2">
                            Apply concepts from this module in a hands-on
                            project
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Content Tab */}
            {activeTab === "content" && selectedModule.detailedContent && (
              <div className="space-y-8">
                {selectedModule.detailedContent.articles.map(
                  (article, index) => (
                    <Card key={index} className="border-l-4 border-l-cyan-500">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-xl">
                          <FileText className="h-6 w-6" />
                          {article.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Article Content */}
                        <div className="prose prose-invert max-w-none">
                          {article.content
                            .split("\n\n")
                            .map((paragraph, pIndex) => (
                              <p
                                key={pIndex}
                                className="text-muted-foreground leading-relaxed mb-4"
                              >
                                {paragraph}
                              </p>
                            ))}
                        </div>

                        {/* Code Example */}
                        {article.codeExample && (
                          <div className="bg-slate-900/50 rounded-lg border border-slate-700">
                            <div className="flex items-center justify-between p-3 border-b border-slate-700">
                              <div className="flex items-center gap-2">
                                <Code className="h-4 w-4 text-green-400" />
                                <span className="text-sm font-medium text-green-400">
                                  Code Example
                                </span>
                              </div>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  copyToClipboard(
                                    article.codeExample!,
                                    `code-${index}`,
                                  )
                                }
                                className="text-xs"
                              >
                                {copiedCode === `code-${index}` ? (
                                  <CheckCircle className="h-4 w-4 text-green-400" />
                                ) : (
                                  <Copy className="h-4 w-4" />
                                )}
                                {copiedCode === `code-${index}`
                                  ? "Copied!"
                                  : "Copy"}
                              </Button>
                            </div>
                            <pre className="p-4 overflow-x-auto">
                              <code className="text-sm text-green-300 font-mono">
                                {article.codeExample}
                              </code>
                            </pre>
                          </div>
                        )}

                        {/* Real World Application */}
                        <div className="bg-blue-50/10 border border-blue-200/20 rounded-lg p-4">
                          <div className="flex items-center gap-2 mb-3">
                            <Globe className="h-5 w-5 text-blue-400" />
                            <h4 className="font-semibold text-blue-400">
                              Real-World Application
                            </h4>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {article.realWorldApplication}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  ),
                )}
              </div>
            )}

            {/* Quiz Tab */}
            {activeTab === "quiz" && selectedModule.detailedContent && (
              <div className="space-y-6">
                <Card className="border-l-4 border-l-yellow-500">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Award className="h-6 w-6" />
                      Knowledge Check Quiz
                    </CardTitle>
                    <p className="text-muted-foreground mt-2">
                      Test your understanding of the key concepts from this
                      module.{" "}
                      {user
                        ? "Your results will be saved to your account."
                        : "Sign in to save your progress."}
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {selectedModule.detailedContent.quiz.map(
                      (question, qIndex) => (
                        <div
                          key={qIndex}
                          className="p-4 bg-muted/20 rounded-lg border"
                        >
                          <h4 className="font-semibold mb-4 text-lg">
                            {qIndex + 1}. {question.question}
                          </h4>
                          <div className="space-y-2">
                            {question.options.map((option, oIndex) => (
                              <label
                                key={oIndex}
                                className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                                  quizAnswers[qIndex] === oIndex
                                    ? "bg-blue-500/20 border border-blue-500/50"
                                    : "bg-muted/30 hover:bg-muted/50 border border-transparent"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${qIndex}`}
                                  value={oIndex}
                                  checked={quizAnswers[qIndex] === oIndex}
                                  onChange={() =>
                                    handleQuizAnswer(qIndex, oIndex)
                                  }
                                  className="sr-only"
                                />
                                <div
                                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                                    quizAnswers[qIndex] === oIndex
                                      ? "border-blue-500 bg-blue-500"
                                      : "border-muted-foreground"
                                  }`}
                                >
                                  {quizAnswers[qIndex] === oIndex && (
                                    <div className="w-2 h-2 bg-white rounded-full" />
                                  )}
                                </div>
                                <span>{option}</span>
                              </label>
                            ))}
                          </div>
                          {showQuizResults && (
                            <div
                              className={`mt-4 p-3 rounded-lg ${
                                quizAnswers[qIndex] === question.correctAnswer
                                  ? "bg-green-500/20 border border-green-500/50"
                                  : "bg-red-500/20 border border-red-500/50"
                              }`}
                            >
                              <div className="flex items-center gap-2 mb-2">
                                {quizAnswers[qIndex] ===
                                question.correctAnswer ? (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                ) : (
                                  <div className="h-5 w-5 rounded-full bg-red-500 flex items-center justify-center">
                                    <span className="text-white text-xs font-bold">
                                      ✕
                                    </span>
                                  </div>
                                )}
                                <span
                                  className={`font-semibold ${
                                    quizAnswers[qIndex] ===
                                    question.correctAnswer
                                      ? "text-green-400"
                                      : "text-red-400"
                                  }`}
                                >
                                  {quizAnswers[qIndex] ===
                                  question.correctAnswer
                                    ? "Correct!"
                                    : "Incorrect"}
                                </span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {question.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      ),
                    )}

                    <div className="flex gap-4 justify-center pt-4">
                      {!showQuizResults ? (
                        <Button
                          onClick={handleQuizSubmit}
                          disabled={
                            Object.keys(quizAnswers).length <
                              selectedModule.detailedContent!.quiz.length ||
                            isSubmittingQuiz
                          }
                          className="bg-gradient-to-r from-yellow-500 to-orange-500"
                        >
                          {isSubmittingQuiz ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                              Submitting...
                            </>
                          ) : (
                            "Submit Quiz"
                          )}
                        </Button>
                      ) : (
                        <div className="text-center">
                          <div className="text-2xl font-bold mb-2">
                            Score: {calculateQuizScore()}%
                          </div>
                          <p className="text-muted-foreground mb-4">
                            {calculateQuizScore() >= 80
                              ? "Excellent work! 🎉"
                              : calculateQuizScore() >= 60
                                ? "Good job! Keep learning! 📚"
                                : "Review the content and try again! 💪"}
                          </p>
                          {user && (
                            <p className="text-sm text-cyan-400 mb-4">
                              ✅ Quiz results saved to your account!
                            </p>
                          )}
                          <div className="flex gap-2 justify-center">
                            <Button
                              onClick={() => {
                                setShowQuizResults(false);
                                setQuizAnswers({});
                                setQuizStartTime(new Date()); // Reset timer for retake
                              }}
                              variant="outline"
                            >
                              Retake Quiz
                            </Button>
                            <Button
                              onClick={() => navigate("/quiz-dashboard")}
                              className="bg-gradient-to-r from-cyan-500 to-purple-500"
                            >
                              View Dashboard
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Action Buttons */}
            {activeTab === "overview" && (
              <div className="flex gap-4 justify-center mt-8">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                  onClick={() => setActiveTab("content")}
                >
                  <Play className="h-4 w-4 mr-2" />
                  Start Learning
                </Button>
                <Button variant="outline" size="lg">
                  Download Resources
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="particle absolute top-1/4 left-1/4"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="particle absolute top-1/3 right-1/3"
          style={{ animationDelay: "5s" }}
        ></div>
        <div
          className="particle absolute bottom-1/4 left-1/3"
          style={{ animationDelay: "10s" }}
        ></div>
        <div
          className="particle absolute bottom-1/3 right-1/4"
          style={{ animationDelay: "15s" }}
        ></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-neon-pulse"></div>
        <div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-neon-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div className="absolute inset-0 bg-cyber-grid opacity-30"></div>
        <div className="scanlines absolute inset-0 pointer-events-none"></div>
      </div>

      <div className="max-w-7xl mx-auto p-8 relative z-10">
        <Button variant="ghost" onClick={() => navigate("/")} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Home
        </Button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-cyber font-bold tracking-tight mb-6 neon-text animate-neon-pulse">
            <span className="glitch-text" data-text="LEARNING MODULES">
              LEARNING MODULES
            </span>
          </h1>
          <p className="text-xl text-cyan-200/80 mb-4 max-w-3xl mx-auto font-mono">
            Structured learning paths to master data science from fundamentals
            to advanced techniques
          </p>
          <div className="hologram p-4 rounded-xl border border-cyan-400/30 mb-8 cyber-glow inline-block">
            <p className="text-cyan-100 font-semibold font-mono">
              🎓 Comprehensive curriculum designed by{" "}
              <span className="text-cyan-300 neon-text">Sripad Saraf</span> and{" "}
              <span className="text-purple-300 neon-text">
                Akshith Aripirala
              </span>
            </p>
          </div>
        </motion.div>

        {/* Learning Path Overview */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-cyan-300 font-cyber mb-6 text-center">
            Your Data Science Journey
          </h2>
          <div className="flex justify-center items-center gap-4 mb-8">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm font-mono">Beginner</span>
            </div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-green-500 to-yellow-500"></div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-sm font-mono">Intermediate</span>
            </div>
            <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-500 to-red-500"></div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm font-mono">Advanced</span>
            </div>
          </div>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card
                className={`h-full hover:scale-105 transition-all duration-300 cursor-pointer cyber-glow relative ${
                  module.id === "deep-learning-intro" && !hasPremiumAccess
                    ? "opacity-75"
                    : ""
                }`}
                onClick={() => handleModuleClick(module)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 bg-gradient-to-r ${module.color} rounded-lg flex items-center justify-center relative`}
                    >
                      {module.icon}
                      {module.id === "deep-learning-intro" &&
                        !hasPremiumAccess && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center">
                            <Lock className="h-3 w-3 text-white" />
                          </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-1">
                      <Badge className={getDifficultyColor(module.difficulty)}>
                        {module.difficulty}
                      </Badge>
                      {module.id === "deep-learning-intro" &&
                        !hasPremiumAccess && (
                          <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs">
                            <Crown className="h-3 w-3 mr-1" />
                            Premium
                          </Badge>
                        )}
                    </div>
                  </div>
                  <CardTitle className="text-xl mb-2">{module.title}</CardTitle>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{module.duration}</span>
                    <Users className="h-4 w-4 ml-2" />
                    <span>Self-paced</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {module.id === "deep-learning-intro" && !hasPremiumAccess
                      ? "Unlock advanced deep learning concepts with premium access. Learn neural networks, CNNs, RNNs, and more."
                      : module.summary}
                  </p>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm">Key Topics:</h4>
                    <div className="flex flex-wrap gap-1">
                      {module.topics.slice(0, 3).map((topic, topicIndex) => (
                        <Badge
                          key={topicIndex}
                          variant="secondary"
                          className="text-xs"
                        >
                          {topic.split(":")[0]}
                        </Badge>
                      ))}
                      {module.topics.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{module.topics.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  {module.id === "deep-learning-intro" && !hasPremiumAccess && (
                    <div className="mt-4 p-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-400/30 rounded-lg">
                      <div className="flex items-center gap-2 text-amber-300 text-sm font-semibold">
                        <Crown className="h-4 w-4" />
                        Premium Required
                      </div>
                      <p className="text-xs text-amber-200/80 mt-1">
                        Upgrade to access advanced deep learning content
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-2xl font-bold text-cyan-300 font-cyber mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-cyan-200/80 mb-6 font-mono">
            Begin with our foundational modules and progress at your own pace
          </p>
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 font-cyber"
            onClick={() => setSelectedModule(modules[0])}
          >
            Start with Fundamentals
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LearningModules;
