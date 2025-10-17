import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  ExternalLink,
  ChevronRight,
  ChevronLeft,
  CheckCircle,
  Code,
  BookOpen,
  Play,
  Home,
  Download,
  Share2,
  HelpCircle,
  Upload,
  Copy,
  MessageSquare,
  Trophy,
  Star,
  Github,
  Lightbulb,
  FileText,
  BarChart3,
  Zap,
  Clock,
  Bot,
  Calculator,
  Brain,
  Search,
  Award,
  Target,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import AIChat from "./AIChat";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

// Function to get default project based on ID
const getDefaultProject = () => {
  const projects = {
    "1": {
      id: "1",
      title: "LSTM Stock Price Predictor",
      description:
        "Learn how to build a deep learning model to predict stock prices using LSTM neural networks.",
      difficulty: "Advanced" as const,
      isPremium: false,
      technologies: ["AI & ML"],
      totalSteps: 7,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "lstm-quiz",
        question: "What is the main advantage of LSTM over traditional RNNs?",
        options: [
          "Faster training speed",
          "Better handling of long-term dependencies",
          "Smaller model size",
          "Lower computational cost",
        ],
        correctAnswer: 1,
        explanation:
          "LSTMs can better handle long-term dependencies through their gating mechanisms, which help prevent the vanishing gradient problem.",
      },
      codeCells: [
        {
          id: "1",
          title: "Imports and Hyperparameters",
          explanation:
            "This cell handles all the essential imports from various Python libraries required for data processing, machine learning, and visualization. It imports tools for data manipulation (like pandas and numpy), deep learning frameworks (TensorFlow and Keras for building LSTM networks), model evaluation metrics, plotting libraries (matplotlib), and external APIs/libraries for stock data retrieval (yfinance), advanced boosting algorithms (XGBoost), and a user interface library (Gradio). Additionally, it defines a dictionary containing the best hyperparameters, which control aspects of the model such as the number of LSTM units, dropout rate to prevent overfitting, learning rate for the optimizer, batch size for training, number of epochs, look-back window size for time series input, and noise factor used during training for data augmentation",
          code: "import pandas as pd\nimport numpy as np\nimport tensorflow as tf\nimport matplotlib.pyplot as plt\nfrom tensorflow.keras.models import Sequential, Model\nfrom tensorflow.keras.layers import LSTM, Dense, Dropout, Input\nfrom sklearn.preprocessing import MinMaxScaler\nfrom sklearn.metrics import mean_squared_error\nfrom math import sqrt\nimport gradio as gr\nimport yfinance as yf\nimport xgboost as xgb\n\nbest_hyperparams = {'lstm_units': 50,'dropout_rate': 0.2,'learning_rate': 0.001,'batch_size': 64,'epochs': 100,'look_back': 60,'noise_factor': 0.02}\n\n",
          completed: false,
          concepts: ["Time Series", "Moving Average", "Financial Data"],
          theorySection:
            "Time series data represents observations collected over time. Moving averages help smooth out short-term fluctuations to identify trends.",
        },
        {
          id: "2",
          title: "Data Loading and Dataset Creation",
          explanation:
            "This cell defines two important functions. The first downloads historical stock data for a given symbol using the yfinance API, computes some technical indicators (20-day and 50-day moving averages, daily returns), removes any missing data, and applies a log transformation to the closing price to stabilize variance. The second function transforms the continuous stock price data into sequences suitable for training the time series model. Specifically, it creates input-output pairs where each input sequence contains a specified number of past time steps (look-back window), and the output is the immediate next value. This prepares the data for sequential modeling like LSTM.",
          code: "def load_data(stock_symbol):\n    df = yf.download(stock_symbol, start='2010-01-01', end='2025-07-31')\n    df['MA_20'] = df['Close'].rolling(window=20).mean()\n    df['MA_50'] = df['Close'].rolling(window=50).mean()\n    df['Daily_Return'] = df['Close'].pct_change()\n    df.dropna(inplace=True)\n    df['Close_log'] = np.log1p(df['Close'])\n    return df\n\ndef create_dataset(dataset, look_back):\n    X, Y = [], []\n    for i in range(len(dataset) - look_back):\n        X.append(dataset[i:(i + look_back), 0])\n        Y.append(dataset[i + look_back, 0])\n    return np.array(X), np.array(Y)\n\n",
          completed: false,
        },
        {
          id: "3",
          title: "Model Building",
          explanation:
            "Here, a neural network architecture based on Long Short-Term Memory (LSTM) layers is constructed. The function creates a sequential model with two stacked LSTM layers, each followed by dropout layers to reduce overfitting by randomly disabling neurons during training. The final output is generated by a dense layer that predicts a single value (the stock price). The model uses the Adam optimizer with a learning rate specified in the hyperparameters, and the loss function is mean squared error, suitable for regression tasks. Additionally, this cell returns a feature extraction model which outputs the intermediate LSTM features, useful later for hybrid modeling with XGBoost.",
          code: "def build_model(look_back, n_features):\n    inputs = Input(shape=(look_back, n_features))\n    lstm1 = LSTM(best_hyperparams['lstm_units'], return_sequences=True)(inputs)\n    dropout1 = Dropout(best_hyperparams['dropout_rate'])(lstm1)\n    lstm2_last_step = LSTM(best_hyperparams['lstm_units'], return_sequences=False)(dropout1)\n    dropout2_last_step = Dropout(best_hyperparams['dropout_rate'])(lstm2_last_step)\n    output = Dense(1)(dropout2_last_step)\n    model = Model(inputs=inputs, outputs=output)\n    optimizer = tf.keras.optimizers.Adam(learning_rate=best_hyperparams['learning_rate'])\n    model.compile(optimizer=optimizer, loss='mean_squared_error')\n    feature_model = Model(inputs=inputs, outputs=dropout2_last_step)\n    return model, feature_model\n\n",
          completed: false,
        },
        {
          id: "4",
          title: "Forecast Function",
          explanation:
            "This function generates future price forecasts using the trained LSTM model. It takes the most recent scaled data as input and repeatedly predicts the next time step, then appends this prediction back into the input sequence to forecast further steps ahead iteratively. To improve stability, the prediction is smoothed by blending it with the last known value. Once all future predictions are generated in the scaled, log-transformed space, the function inversely transforms the data back to the original price scale. This process allows the model to produce a multi-step forecast into the future (default 14 days), which is essential for practical stock price prediction.",
          code: "def forecast_future_lstm(model, recent_data_scaled_log, scaler, days=14, look_back=60):\n    future_predictions_scaled_log = []\n    input_seq_scaled_log = recent_data_scaled_log.copy()\n    for _ in range(days):\n        input_reshaped_scaled_log = np.reshape(input_seq_scaled_log[-look_back:], (1, look_back, 1))\n        pred_scaled_log = model.predict(input_reshaped_scaled_log, verbose=0)[0][0]\n        alpha = 0.7\n        pred_scaled_log = alpha * pred_scaled_log + (1 - alpha) * input_seq_scaled_log[-1][0]\n        future_predictions_scaled_log.append(pred_scaled_log)\n        input_seq_scaled_log = np.append(input_seq_scaled_log, [[pred_scaled_log]], axis=0)\n    future_predictions_log = scaler.inverse_transform(np.array(future_predictions_scaled_log).reshape(-1, 1))\n    future_prices = np.expm1(future_predictions_log).flatten()\n    return future_prices\n\n",
          completed: false,
        },
        {
          id: "5",
          title: "Prediction Pipeline and Plotting",
          explanation:
            "This comprehensive cell orchestrates the full prediction workflow. It starts by loading and preprocessing stock data, including scaling and dataset creation for LSTM training. The LSTM model is trained on noisy data to improve robustness. Intermediate LSTM features are extracted and combined with original stock features to form a dataset for training an XGBoost model, implementing a hybrid approach that leverages both deep learning and gradient boosting strengths. Predictions from both models are combined using weighted averaging. The model’s performance is evaluated by calculating the root mean squared error (RMSE) on test data. The cell also generates a plot comparing actual vs. predicted stock prices and the 14-day forecast, saving this visualization as an image. Finally, it returns a summary dictionary including RMSE, forecast price, hyperparameters, and ensemble details, along with the generated plot.",
          code: "def predict(stock):\n    try:\n        df = load_data(stock)\n    except Exception as e:\n        return {\"Error\": f\"Could not download data for {stock}. {str(e)}\"}, None\n    data_log = df['Close_log'].values.reshape(-1, 1)\n    scaler = MinMaxScaler(feature_range=(0, 1))\n    scaled_data_log = scaler.fit_transform(data_log)\n    X_all_log, y_all_log = create_dataset(scaled_data_log, best_hyperparams['look_back'])\n    train_size_ds = int(len(X_all_log) * 0.8)\n    X_train_log, X_test_log = X_all_log[:train_size_ds], X_all_log[train_size_ds:]\n    y_train_log, y_test_log = y_all_log[:train_size_ds], y_all_log[train_size_ds:]\n    X_train_log = np.reshape(X_train_log, (X_train_log.shape[0], best_hyperparams['look_back'], 1))\n    X_test_log = np.reshape(X_test_log, (X_test_log.shape[0], best_hyperparams['look_back'], 1))\n    noise_factor = best_hyperparams['noise_factor']\n    X_train_log_noisy = X_train_log + noise_factor * np.random.normal(loc=0.0, scale=1.0, size=X_train_log.shape)\n    X_train_log_noisy = np.clip(X_train_log_noisy, 0, 1)\n    model, feature_model = build_model(best_hyperparams['look_back'], 1)\n    model.fit(X_train_log_noisy, y_train_log, epochs=best_hyperparams['epochs'], batch_size=best_hyperparams['batch_size'], verbose=0)\n    train_lstm_features = feature_model.predict(X_train_log)\n    test_lstm_features = feature_model.predict(X_test_log)\n    original_features = ['Open', 'High', 'Low', 'Volume', 'MA_20', 'MA_50', 'Daily_Return']\n    start_index_in_df = best_hyperparams['look_back']\n    original_data_aligned = df[original_features].iloc[start_index_in_df:].reset_index(drop=True)\n    X_train_original = original_data_aligned[:train_size_ds]\n    X_test_original = original_data_aligned[train_size_ds:]\n    train_features_df = pd.DataFrame(train_lstm_features, columns=[f'lstm_feat_{i}' for i in range(train_lstm_features.shape[1])])\n    test_features_df = pd.DataFrame(test_lstm_features, columns=[f'lstm_feat_{i}' for i in range(test_lstm_features.shape[1])])\n    X_train_xgb = pd.concat([X_train_original.reset_index(drop=True), train_features_df.reset_index(drop=True)], axis=1)\n    X_test_xgb = pd.concat([X_test_original.reset_index(drop=True), test_features_df.reset_index(drop=True)], axis=1)\n    y_train_xgb = y_train_log\n    y_test_xgb = y_test_log\n    xgb_model = xgb.XGBRegressor(objective='reg:squarederror', n_estimators=100, learning_rate=0.1, max_depth=5, random_state=42)\n    xgb_model.fit(X_train_xgb, y_train_xgb)\n    y_pred_test_scaled_log_lstm = model.predict(X_test_log)\n    y_pred_test_log_lstm = scaler.inverse_transform(y_pred_test_scaled_log_lstm).flatten()\n    y_pred_test_log_xgb = xgb_model.predict(X_test_xgb)\n    lstm_weight = 0.5\n    xgb_weight = 0.5\n    if len(y_pred_test_log_lstm) != len(y_pred_test_log_xgb):\n        min_len = min(len(y_pred_test_log_lstm), len(y_pred_test_log_xgb))\n        y_pred_test_log_lstm = y_pred_test_log_lstm[:min_len]\n        y_pred_test_log_xgb = y_pred_test_log_xgb[:min_len]\n        y_test_log = y_test_log[:min_len]\n    y_pred_test_log_combined = (lstm_weight * y_pred_test_log_lstm) + (xgb_weight * y_pred_test_log_xgb)\n    y_pred_actual_combined = np.expm1(y_pred_test_log_combined)\n    y_true_actual = np.expm1(y_test_log)\n    rmse = sqrt(mean_squared_error(y_true_actual, y_pred_actual_combined))\n    future_prices = forecast_future_lstm(model, scaled_data_log[-best_hyperparams['look_back']:], scaler, days=14, look_back=best_hyperparams['look_back'])\n    future_dates = pd.date_range(start=df.index[-1] + pd.Timedelta(days=1), periods=14)\n    actual_close_prices_test_start_idx_df = best_hyperparams['look_back'] + train_size_ds\n    actual_close_prices_test = df['Close'].values[actual_close_prices_test_start_idx_df : actual_close_prices_test_start_idx_df + len(y_true_actual)]\n    plt.figure(figsize=(12, 6))\n    test_dates = df.index[actual_close_prices_test_start_idx_df : actual_close_prices_test_start_idx_df + len(y_true_actual)]\n    plt.plot(test_dates, actual_close_prices_test, label='Actual Test Price')\n    plt.plot(future_dates, future_prices, label='14-Day Forecast (LSTM Placeholder)', linestyle='--', color='red')\n    plt.title(f'Stock Price Prediction and 14-Day Forecast for {stock.upper()}')\n    plt.xlabel('Date')\n    plt.ylabel('Price')\n    plt.legend()\n    plt.grid(True)\n    plt.tight_layout()\n    plt.savefig(\"forecast.png\")\n    plt.close()\n    return {\"RMSE on Test Data (Hybrid - Weighted Average)\": round(rmse, 4), \"Predicted Price on Final Forecast Day (LSTM Placeholder)\": round(future_prices[-1], 2), \"Model Hyperparameters\": best_hyperparams, \"Ensemble Method\": \"Weighted Average\", \"Ensemble Weights\": {\"LSTM\": lstm_weight, \"XGBoost\": xgb_weight}}, \"forecast.png\"\n\n",
          completed: false,
        },
        {
          id: "6",
          title: "Gradio Interface",
          explanation:
            "This cell sets up a user-friendly web interface using Gradio, allowing users to input a stock ticker symbol and obtain stock price predictions along with performance metrics and a forecast plot. The interface contains descriptive markdown instructions, a textbox for ticker input, output elements to display the prediction summary as JSON, and the generated plot image. A button triggers the prediction function on click, updating the outputs accordingly. This interactive front end enables easy testing and visualization of the model without needing to run code manually, making it accessible for users unfamiliar with the backend details.",
          code: 'with gr.Blocks() as app:\n    gr.Markdown("# 📈 Enhanced LSTM-XGBoost Hybrid Stock Predictor")\n    gr.Markdown("Enter a stock ticker (e.g. `AAPL`, `TSLA`, `^GSPC`) for predictions, RMSE, and a 14-day forward forecast.")\n    stock_input = gr.Textbox(label="Stock Ticker", placeholder="Enter ticker symbol")\n    output_json = gr.JSON(label="Prediction Summary")\n    output_img = gr.Image(label="📊 Prediction & Forecast Chart")\n    predict_btn = gr.Button("Run Prediction")\n    predict_btn.click(fn=predict, inputs=stock_input, outputs=[output_json, output_img])\n\napp.launch()\n',
          completed: false,
        },
      ],
    },
    "2": {
      id: "2",
      title: "House Price Predictor",
      description:
        "Build a machine learning model that estimates home values based on features like location, size, and amenities using XGBoost.",
      difficulty: "Intermediate" as const,
      isPremium: false,
      technologies: [
        "XGBoost",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "IPyWidgets",
      ],
      totalSteps: 6,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "house-price-quiz",
        question:
          "Which algorithm is used in this house price prediction model?",
        options: [
          "Linear Regression",
          "XGBoost",
          "Random Forest",
          "Neural Networks",
        ],
        correctAnswer: 1,
        explanation:
          "XGBoost (Extreme Gradient Boosting) is used because it's highly effective for structured data and provides excellent performance for regression tasks.",
      },
      codeCells: [
        {
          id: "1",
          title: "Install Dependencies",
          explanation:
            "We install the required libraries for our house price prediction model. XGBoost is our main algorithm, scikit-learn provides preprocessing tools, pandas handles data manipulation, numpy for numerical operations, and ipywidgets creates interactive forms for user input.",
          code: "# Step 1: Install dependencies\n!pip install xgboost scikit-learn pandas numpy ipywidgets --quiet",
          completed: false,
          concepts: ["Package Management", "Dependencies", "Environment Setup"],
          theorySection:
            "Setting up the right environment is crucial for any machine learning project. Each library serves a specific purpose in our pipeline.",
        },
        {
          id: "2",
          title: "Import Libraries",
          explanation:
            "We import all necessary libraries for data processing, machine learning, and creating interactive widgets. XGBoost will be our main regression algorithm, StandardScaler will normalize our features, and ipywidgets will create an interactive prediction interface.",
          code: "# Step 2: Imports\nimport pandas as pd\nimport numpy as np\nimport xgboost as xgb\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nimport ipywidgets as widgets\nfrom IPython.display import display",
          completed: false,
          concepts: [
            "Data Processing",
            "Machine Learning",
            "Interactive Widgets",
          ],
        },
        {
          id: "3",
          title: "Load and Preprocess Data",
          explanation:
            "We load the Boston Housing dataset and perform essential preprocessing steps. We handle missing values using median imputation, apply one-hot encoding for categorical variables, and prepare the data for machine learning. The dataset contains features like crime rate, number of rooms, and property age.",
          code: "# Step 3: Load Ames Housing dataset\n# The previous URL resulted in a 404 error. Using a known working URL for the dataset.\ndf = pd.read_csv('https://raw.githubusercontent.com/jbrownlee/Datasets/master/housing.csv', header=None)\n\n# Drop unnecessary or high-missing features\ndf = df.drop(columns=[9]) # This column appears to be the target variable in this dataset, and I'll handle it later\ndf.fillna(df.median(numeric_only=True), inplace=True)\ndf = pd.get_dummies(df)  # One-hot encode categoricals",
          completed: false,
          concepts: ["Data Loading", "Missing Values", "Feature Engineering"],
        },
        {
          id: "4",
          title: "Train/Test Split and Scaling",
          explanation:
            "We separate features from the target variable and split the data into training and testing sets. StandardScaler normalizes the features to have zero mean and unit variance, which helps XGBoost converge faster and perform better. The 80/20 split ensures we have enough data for training while reserving sufficient data for evaluation.",
          code: "# Step 4: Train/Test Split\nX = df.drop(13, axis=1) # The target variable is now column 13\ny = df[13]\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# Scale the data\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
          completed: false,
          concepts: ["Data Splitting", "Feature Scaling", "Train/Test Split"],
        },
        {
          id: "5",
          title: "Train XGBoost Model",
          explanation:
            "We create and train an XGBoost regression model with optimized hyperparameters. The model uses 500 estimators with a learning rate of 0.05 and max depth of 5. These parameters balance model complexity and performance, preventing overfitting while maintaining predictive accuracy.",
          code: "# Step 5: Train XGBoost model\nmodel = xgb.XGBRegressor(n_estimators=500, learning_rate=0.05, max_depth=5, random_state=42)\nmodel.fit(X_train_scaled, y_train)",
          completed: false,
          concepts: ["XGBoost", "Hyperparameters", "Model Training"],
        },
        {
          id: "6",
          title: "Interactive Prediction Interface",
          explanation:
            "We create an interactive form using ipywidgets that allows users to input property characteristics and get real-time price predictions. The interface includes sliders for key features like crime rate, number of rooms, and property age. This demonstrates how machine learning models can be deployed in user-friendly applications.",
          code: "# Step 6: Interactive form for prediction\n# Update stubs with relevant column indices and example values from the dataset\nstubs = {\n    0: {'value': 0.02, 'description': 'CRIM (per capita crime rate)'},\n    1: {'value': 18.0, 'description': 'ZN (% residential land over 25k sq.ft.)'},\n    2: {'value': 2.31, 'description': 'INDUS (% non-retail business acres)'},\n    4: {'value': 0.5, 'description': 'NOX (nitric oxides concentration)'},\n    5: {'value': 6.0, 'description': 'RM (average number of rooms)'},\n    6: {'value': 65.0, 'description': 'AGE (% built prior to 1940)'},\n    7: {'value': 4.0, 'description': 'DIS (weighted distance to employment centres)'},\n    10: {'value': 18.0, 'description': 'PTRATIO (pupil-teacher ratio)'},\n    12: {'value': 5.0, 'description': 'LSTAT (% lower status of population)'}\n}\n\n\ninputs = {\n    k: widgets.FloatSlider(\n        value=v['value'],\n        min=0.0,\n        max=(100.0 if k in [1, 6] else (1.0 if k == 4 else (10.0 if k == 5 else (10.0 if k == 7 else (30.0 if k == 10 else (40.0 if k == 12 else 30.0)))))), # Adjust max based on feature\n        step=(1.0 if k in [1, 6, 10] else (0.1 if k == 4 else (0.01 if k == 0 else 0.05))), # Adjust step based on feature\n        description=v['description'] # Use descriptive name\n    )\n    for k, v in stubs.items()\n}\n\nprint(\"🔧 Set the property attributes below:\")\n\nfor slider in inputs.values():\n    display(slider)\n\npredict_btn = widgets.Button(description=\"🔍 Predict House Price\", button_style='success')\noutput = widgets.Output()\n\ndef predict_price(b):\n    # Create input sample based on sliders\n    input_df = pd.DataFrame(columns=X.columns)\n    input_df.loc[0] = 0  # initialize all 0\n\n    # Set known inputs\n    for k in stubs:\n        input_df.loc[0, k] = inputs[k].value\n\n\n    # Scale the input\n    scaled_input = scaler.transform(input_df)\n\n    # Predict\n    price = model.predict(scaled_input)[0]\n\n    with output:\n        output.clear_output()\n        print(f\"💰 **Estimated House Price**: ${int(price * 1000):,}\") # Scale up the price for better interpretation\n\npredict_btn.on_click(predict_price)\ndisplay(predict_btn, output)",
          completed: false,
          concepts: [
            "Interactive Widgets",
            "User Interface",
            "Real-time Prediction",
          ],
        },
      ],
    },
    "3": {
      id: "3",
      title: "Medical Diagnosis Prototype",
      description:
        "Create an AI-powered medical diagnosis system that identifies diseases based on symptoms and lab results using NLP and machine learning.",
      difficulty: "Advanced" as const,
      isPremium: false,
      technologies: [
        "Transformers",
        "XGBoost",
        "Gradio",
        "SHAP",
        "Sentence-Transformers",
      ],
      totalSteps: 6,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "medical-diagnosis-quiz",
        question:
          "What is the primary advantage of using sentence transformers for medical diagnosis?",
        options: [
          "Faster processing speed",
          "Better semantic understanding of symptoms",
          "Lower memory usage",
          "Simpler implementation",
        ],
        correctAnswer: 1,
        explanation:
          "Sentence transformers excel at understanding the semantic meaning of text, making them ideal for matching patient symptoms to medical conditions based on meaning rather than just keywords.",
      },
      codeCells: [
        {
          id: "1",
          title: "Install Required Libraries",
          explanation:
            "We install essential libraries for our medical diagnosis system. Sentence-transformers enables semantic understanding of symptoms, XGBoost provides robust classification, SHAP offers model interpretability, and Gradio creates an interactive web interface for healthcare professionals.",
          code: "# ✅ Install required libraries\n!pip install sentence-transformers xgboost shap gradio pandas scikit-learn",
          completed: false,
          concepts: [
            "NLP Libraries",
            "Model Interpretability",
            "Web Interfaces",
          ],
          theorySection:
            "Medical AI systems require specialized libraries that can understand natural language symptoms and provide explainable predictions for healthcare decisions.",
        },
        {
          id: "2",
          title: "Create Medical Dataset",
          explanation:
            "We create a comprehensive medical dataset with diseases and their associated symptoms. This mock dataset includes common conditions like flu, migraine, and more serious diseases. In a real-world application, this would be replaced with validated medical databases and clinical data.",
          code: "import pandas as pd\n\n# Expanded mock dataset (replace with a real one)\ndata = {\n    'Disease': ['Flu', 'Migraine', 'Anemia', 'Pneumonia', 'COVID-19', 'Diabetes', 'Hypertension', 'Appendicitis', 'Asthma', 'Tuberculosis'],\n    'Symptoms': [\n        'fever, cough, sore throat, fatigue',\n        'headache, nausea, sensitivity to light, vomiting',\n        'fatigue, pale skin, dizziness, shortness of breath',\n        'cough, fever, chest pain, difficulty breathing',\n        'fever, cough, fatigue, loss of taste or smell',\n        'increased thirst, frequent urination, fatigue, blurry vision',\n        'high blood pressure, headache, nosebleeds, dizziness',\n        'abdominal pain, nausea, vomiting, loss of appetite',\n        'wheezing, shortness of breath, chest tightness, coughing',\n        'chronic cough, weight loss, fever, night sweats'\n    ]\n}\ndf = pd.DataFrame(data)\ndf",
          completed: false,
          concepts: [
            "Medical Data",
            "Symptom Mapping",
            "Disease Classification",
          ],
        },
        {
          id: "3",
          title: "Semantic Symptom Analysis",
          explanation:
            "We use sentence transformers to create semantic embeddings of disease symptoms. This allows the system to understand the meaning behind patient descriptions, not just exact keyword matches. The model can identify similar symptoms even when described differently, making it more robust for real-world medical applications.",
          code: "from sentence_transformers import SentenceTransformer, util\n\n# Load sentence transformer model\nmodel = SentenceTransformer('all-MiniLM-L6-v2')\n\n# Encode all disease symptom descriptions\nsymptom_embeddings = model.encode(df['Symptoms'].tolist(), convert_to_tensor=True)\n\ndef get_top_diagnoses(user_input, top_n=5):\n    input_embedding = model.encode(user_input, convert_to_tensor=True)\n    similarities = util.pytorch_cos_sim(input_embedding, symptom_embeddings)[0]\n    top_indices = similarities.argsort(descending=True)[:top_n]\n    # Convert tensor indices to a list of integers for pandas indexing\n    top_indices_list = top_indices.tolist()\n    results = [(df['Disease'][i], float(similarities[i])) for i in top_indices_list]\n    return results\n\n# Test input\nget_top_diagnoses(\"I'm coughing, tired, and have trouble breathing\")",
          completed: false,
          concepts: [
            "Semantic Embeddings",
            "Similarity Matching",
            "NLP for Healthcare",
          ],
        },
        {
          id: "4",
          title: "Lab Results Classification",
          explanation:
            "We create a machine learning model that analyzes laboratory test results to support diagnosis. Using XGBoost, we train on mock lab data including hemoglobin levels and white cell counts. This demonstrates how quantitative medical data can complement symptom-based diagnosis for more accurate predictions.",
          code: "from xgboost import XGBClassifier\nfrom sklearn.preprocessing import LabelEncoder\n\n# Mock lab data training (extend with real values)\nX = pd.DataFrame({\n    'hemoglobin': [13.5, 12.2, 10.5, 14.2, 11.0, 8.5, 15.0, 13.0, 12.8, 10.0],\n    'white_cell_count': [7000, 6000, 4000, 11000, 8000, 9500, 8900, 10000, 7400, 11500]\n})\ny = df['Disease']\nle = LabelEncoder()\ny_encoded = le.fit_transform(y)\nxgb_model = XGBClassifier() # Renamed from model to xgb_model\nxgb_model.fit(X, y_encoded)",
          completed: false,
          concepts: [
            "Lab Data Analysis",
            "Quantitative Diagnosis",
            "Multi-modal AI",
          ],
        },
        {
          id: "5",
          title: "Lab-based Prediction Function",
          explanation:
            "We create a function that predicts diseases based on laboratory values. This function takes hemoglobin and white blood cell count as inputs and returns the most likely diagnoses with confidence scores. This approach demonstrates how AI can assist healthcare professionals by analyzing complex lab results.",
          code: "# Lab-based prediction\ndef predict_from_labs(hb, wbc):\n    sample = pd.DataFrame({'hemoglobin': [hb], 'white_cell_count': [wbc]})\n    pred = xgb_model.predict_proba(sample)[0] # Using xgb_model\n    top_indices = pred.argsort()[-5:][::-1]\n    results = [(le.inverse_transform([i])[0], float(pred[i])) for i in top_indices]\n    return results\n\npredict_from_labs(11.2, 9200)",
          completed: false,
          concepts: [
            "Probability Prediction",
            "Lab Value Interpretation",
            "Clinical Decision Support",
          ],
        },
        {
          id: "6",
          title: "Interactive Diagnosis Interface",
          explanation:
            "We create a comprehensive web interface using Gradio that combines symptom analysis with lab results for complete diagnosis support. Healthcare professionals can input patient symptoms and lab values to receive AI-powered diagnostic suggestions. This interface demonstrates how AI tools can be integrated into clinical workflows.",
          code: 'import gradio as gr\n\ndef full_diagnosis(symptom_text, hb, wbc):\n    combined = ""\n    try:\n        symptom_results = get_top_diagnoses(symptom_text)\n        combined += "🩺 NLP Symptom-Based Diagnoses:\\n" + "\\n".join([f"{d}: {s:.2f}" for d, s in symptom_results])\n    except Exception as e:\n        combined += f"⚠️ Error during NLP symptom analysis: {e}"\n\n    return combined\ndemo = gr.Interface(\n    fn=full_diagnosis,\n    inputs=[\n        gr.Textbox(label="Describe your symptoms"),\n        gr.Slider(8.0, 17.5, value=13.5, step=0.1, label="Hemoglobin"),\n        gr.Slider(3000, 15000, value=7000, step=500, label="White Cell Count")\n    ],\n    outputs="text",\n    title="DATAWRLD Labs: AI Medical Diagnosis Prototype"\n)\ndemo.launch()',
          completed: false,
          concepts: [
            "Web Interface",
            "Clinical Integration",
            "AI-Assisted Diagnosis",
          ],
        },
      ],
    },
    "4": {
      id: "4",
      title: "Sleep Trend Analyzer",
      description:
        "Analyze sleep patterns and trends using machine learning to provide insights into sleep quality and recommendations for better rest.",
      difficulty: "Beginner" as const,
      isPremium: false,
      technologies: ["Pandas", "Matplotlib", "Scikit-learn", "Seaborn"],
      totalSteps: 7,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "sleep-analyzer-quiz",
        question:
          "What is the most important factor for good sleep quality according to sleep research?",
        options: [
          "Total sleep duration only",
          "Consistent sleep schedule and quality",
          "Sleeping pills",
          "Late night exercise",
        ],
        correctAnswer: 1,
        explanation:
          "Research shows that consistent sleep schedule and sleep quality are more important than just total duration for overall health and well-being.",
      },
      codeCells: [
        {
          id: "1",
          title: " User Input Collection",
          explanation:
            "We gather essential sleep and lifestyle data directly from users through input prompts, capturing details like bedtime, wake-up time, sleep duration and quality, exercise habits, caffeine consumption, and screen time before bed. We then neatly summarize and display all the collected information, providing a clear overview of the factors that influence sleep health.",
          code: 'bedtime = input("Enter your bedtime (HH:MM): ")\nwake_up_time = input("Enter your wake-up time (HH:MM): ")\nsleep_duration = input("Enter sleep duration in hours: ")\nsleep_quality = input("Rate your sleep quality (1-5): ")\nexercise_time = input("Enter daily exercise time in minutes: ")\nexercise_intensity = input("Enter exercise intensity (low, medium, high): ")\ncaffeine_intake = input("Enter daily caffeine intake in mg: ")\nscreen_time_before_bed = input("Enter screen time before bed in minutes: ")\n\nprint("\\n--- Collected Data ---")\nprint(f"Bedtime: {bedtime}")\nprint(f"Wake-up Time: {wake_up_time}")\nprint(f"Sleep Duration: {sleep_duration} hours")\nprint(f"Sleep Quality: {sleep_quality}/5")\nprint(f"Exercise Time: {exercise_time} minutes")\nprint(f"Exercise Intensity: {exercise_intensity}")\nprint(f"Caffeine Intake: {caffeine_intake} mg")\nprint(f"Screen Time Before Bed: {screen_time_before_bed} minutes")',
          completed: false,
          concepts: ["Data Collection", "Sleep Metrics", "User Input"],
          theorySection:
            "Sleep tracking involves monitoring various factors that influence sleep quality, including timing, duration, and lifestyle factors.",
        },
        {
          id: "2",
          title: " Data Conversion & Processing",
          explanation:
            "We carefully convert user inputs into appropriate numerical formats, handling errors gracefully when inputs are invalid. We calculate key metrics like time spent in bed and sleep efficiency by comparing bedtime and wake-up times, accounting for overnight transitions. We also quantify exercise and caffeine data, categorize exercise intensity, and validate sleep quality ratings. Finally, we organize all this processed information into a structured dictionary to provide a clear, comprehensive view of the user’s sleep and lifestyle data.",
          code: "from datetime import datetime, timedelta\n\n# Convert sleep_duration and screen_time_before_bed to numerical types\ntry:\n  sleep_duration_num = float(sleep_duration)\nexcept ValueError:\n  sleep_duration_num = None\n  print(\"Warning: Could not convert sleep duration to number.\")\n\ntry:\n  screen_time_before_bed_num = int(screen_time_before_bed)\nexcept ValueError:\n  screen_time_before_bed_num = None\n  print(\"Warning: Could not convert screen time before bed to number.\")\n\n# Calculate Time in Bed and Sleep Efficiency\ntime_in_bed_hours = None\nsleep_efficiency = None\n\ntry:\n  # Assume bedtime is on Day 1 and wake-up time is on Day 2 for simplicity\n  bedtime_dt = datetime.strptime(bedtime, \"%H:%M\")\n  wake_up_time_dt = datetime.strptime(wake_up_time, \"%H:%M\")\n\n  # Handle cases where wake-up is on the next day\n  if wake_up_time_dt <= bedtime_dt:\n    wake_up_time_dt += timedelta(days=1)\n\n  time_difference = wake_up_time_dt - bedtime_dt\n  time_in_bed_hours = time_difference.total_seconds() / 3600\n\n  if sleep_duration_num is not None and time_in_bed_hours is not None and time_in_bed_hours > 0:\n    sleep_efficiency = (sleep_duration_num / time_in_bed_hours) * 100\n\nexcept ValueError as e:\n  print(f\"Warning: Could not calculate time in bed or sleep efficiency. Error: {e}\")\n\n# Quantify or categorize other data\n# For simplicity, converting exercise time and caffeine intake to numerical\ntry:\n  exercise_time_num = int(exercise_time)\nexcept ValueError:\n  exercise_time_num = None\n  print(\"Warning: Could not convert exercise time to number.\")\n\ntry:\n  caffeine_intake_num = int(caffeine_intake)\nexcept ValueError:\n  caffeine_intake_num = None\n  print(\"Warning: Could not convert caffeine intake to number.\")\n\n# Categorize exercise intensity (simple mapping)\nexercise_intensity_category = None\nif exercise_intensity.lower() in ['low', 'medium', 'high']:\n    exercise_intensity_category = exercise_intensity.lower()\nelse:\n    print(\"Warning: Invalid exercise intensity input.\")\n\n# Convert sleep quality to numerical\ntry:\n  sleep_quality_num = int(sleep_quality)\n  if sleep_quality_num < 1 or sleep_quality_num > 5:\n      sleep_quality_num = None\n      print(\"Warning: Sleep quality rating out of expected range (1-5).\")\nexcept ValueError:\n  sleep_quality_num = None\n  print(\"Warning: Could not convert sleep quality to number.\")\n\n# Store the processed data\nprocessed_sleep_data = {\n    'sleep_duration_hours': sleep_duration_num,\n    'screen_time_before_bed_minutes': screen_time_before_bed_num,\n    'time_in_bed_hours': time_in_bed_hours,\n    'sleep_efficiency_percentage': sleep_efficiency,\n    'exercise_time_minutes': exercise_time_num,\n    'exercise_intensity': exercise_intensity_category,\n    'caffeine_intake_mg': caffeine_intake_num,\n    'sleep_quality_rating': sleep_quality_num\n}\n\nprint(\"\\n--- Processed Data ---\")\ndisplay(processed_sleep_data)",
          completed: false,
          concepts: [
            "Data Processing",
            "Time Calculations",
            "Feature Engineering",
          ],
        },
        {
          id: "3",
          title: "Generate Sleep Recommendations",
          explanation:
            "We analyze the processed sleep data to create personalized recommendations across key areas like bedtime habits, light exposure, and wind-down routines. By assessing sleep efficiency, quality, screen time, caffeine intake, and exercise patterns, we provide targeted advice to improve sleep health—such as adjusting time in bed, reducing blue light exposure before sleep, managing caffeine consumption, and timing exercise appropriately. Finally, we offer general relaxation tips if no specific concerns arise, ensuring a comprehensive, actionable set of sleep improvement suggestions.",
          code: 'def generate_sleep_recommendations(processed_data):\n    """Generates personalized sleep recommendations based on processed sleep data."""\n\n    recommendations = {\n        "Bedtime": [],\n        "Light Levels": [],\n        "Wind-down Activities": []\n    }\n\n    # Analyze Sleep Efficiency and Quality\n    sleep_efficiency = processed_data.get(\'sleep_efficiency_percentage\')\n    sleep_quality = processed_data.get(\'sleep_quality_rating\')\n    sleep_duration = processed_data.get(\'sleep_duration_hours\')\n    time_in_bed = processed_data.get(\'time_in_bed_hours\')\n\n    if sleep_efficiency is not None and sleep_efficiency < 85:\n        recommendations["Bedtime"].append(\n            "Consider adjusting your time in bed to be closer to your actual sleep duration to improve sleep efficiency."\n        )\n        if time_in_bed is not None and sleep_duration is not None and time_in_bed > sleep_duration * 1.1:\n             recommendations["Bedtime"].append(\n                f"You are spending significantly more time in bed ({time_in_bed:.1f} hours) than you are sleeping ({sleep_duration:.1f} hours). Try to go to bed closer to when you feel sleepy."\n            )\n\n    if sleep_quality is not None and sleep_quality < 4:\n        recommendations["Bedtime"].append(\n            "Focus on consistent sleep and wake times, even on weekends, to improve sleep quality."\n        )\n\n    # Analyze Screen Time Before Bed\n    screen_time_before_bed = processed_data.get(\'screen_time_before_bed_minutes\')\n    if screen_time_before_bed is not None and screen_time_before_bed > 30:\n        recommendations["Light Levels"].append(\n            f"Reduce screen time in the {screen_time_before_bed} minutes before bed. The blue light emitted can interfere with melatonin production."\n        )\n        recommendations["Light Levels"].append(\n            "Consider using blue light filters on your devices or wearing blue light blocking glasses in the evening."\n        )\n    else:\n         recommendations["Light Levels"].append(\n            "Keep your bedroom dark during sleep and expose yourself to bright light shortly after waking up."\n        )\n\n    # Analyze Caffeine Intake\n    caffeine_intake = processed_data.get(\'caffeine_intake_mg\')\n    if caffeine_intake is not None and caffeine_intake > 200:\n         recommendations["Wind-down Activities"].append(\n            f"Your caffeine intake of {caffeine_intake} mg might be affecting your sleep. Try to reduce or eliminate caffeine, especially in the afternoon and evening."\n        )\n    elif caffeine_intake is not None and caffeine_intake > 0:\n         recommendations["Wind-down Activities"].append(\n            "Be mindful of when you consume caffeine. Avoid it in the hours leading up to bedtime."\n        )\n\n    # Analyze Exercise Time and Intensity\n    exercise_time = processed_data.get(\'exercise_time_minutes\')\n    exercise_intensity = processed_data.get(\'exercise_intensity\')\n\n    if exercise_time is not None and exercise_time > 0:\n        if exercise_intensity == \'high\':\n            recommendations["Wind-down Activities"].append(\n                "Avoid high-intensity exercise close to bedtime. Finish vigorous workouts at least 2-3 hours before sleep."\n            )\n        elif exercise_intensity == \'medium\':\n             recommendations["Wind-down Activities"].append(\n                "Moderate exercise is beneficial, but try to complete it at least an hour or two before bed."\n            )\n        else:\n             recommendations["Wind-down Activities"].append(\n                "Regular exercise can improve sleep, but avoid intense workouts right before sleep."\n            )\n\n    if not recommendations["Wind-down Activities"]:\n         recommendations["Wind-down Activities"].append(\n            "Establish a relaxing bedtime routine. This could include reading, taking a warm bath, or listening to calm music."\n        )\n    else:\n         recommendations["Wind-down Activities"].append(\n            "Consider incorporating relaxing activities like reading or a warm bath into your wind-down routine."\n        )\n\n    return recommendations\n\n# Generate recommendations using the processed data\nsleep_recommendations = generate_sleep_recommendations(processed_sleep_data)\n\n# Display the recommendations\ndisplay(sleep_recommendations)',
          completed: false,
          concepts: [
            "Data Visualization",
            "Correlation Analysis",
            "Pattern Recognition",
          ],
        },
        {
          id: "4",
          title: "Display Recommendations",
          explanation:
            "We neatly format and print the personalized sleep recommendations by category, ensuring each suggestion is clearly listed. If no recommendations exist for a category, we explicitly indicate that, providing an organized, easy-to-read summary of tailored sleep advice.",
          code: 'print("\\n--- Sleep Recommendations ---")\nfor category, recommendations_list in sleep_recommendations.items():\n    print(f"\\n{category}:")\n    if recommendations_list:\n        for recommendation in recommendations_list:\n            print(f"- {recommendation}")\n    else:\n        print("No specific recommendations for this category.")',
          completed: false,
          concepts: [
            "Scoring Systems",
            "Multi-factor Analysis",
            "Performance Metrics",
          ],
        },
      ],
    },
    "5": {
      id: "5",
      title: "Desmos Regression",
      description:
        "Learn regression analysis through interactive visualizations and mathematical modeling. Build an interactive regression tool using Gradio with real‑time plotting and equation display.",
      difficulty: "Beginner" as const,
      isPremium: false,
      technologies: ["Gradio", "Matplotlib", "Scikit-learn", "NumPy"],
      totalSteps: 5,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "desmos-regression-quiz",
        question: "What is the main purpose of regression analysis?",
        options: [
          "To classify data into categories",
          "To find relationships between variables and make predictions",
          "To reduce data dimensionality",
          "To cluster similar data points",
        ],
        correctAnswer: 1,
        explanation:
          "Regression analysis is used to understand relationships between variables and make predictions about continuous values based on input features.",
      },
      codeCells: [
        {
          id: "1",
          title: " Install packages",
          explanation:
            "In this initial step, we set up our working environment by installing all the necessary Python libraries that will be used throughout the project. These include NumPy for numerical operations, Matplotlib for plotting and visualization, Scikit-learn for machine learning models such as linear regression, and Gradio to create an interactive web interface. After installation, we import these libraries into our Python script to access their functionalities. This setup ensures we have all the tools required to generate data, train models, visualize results, and build an interactive interface.",
          code: "# Install gradio if not already\n!pip install -q gradio matplotlib scikit-learn",
          completed: false,
          concepts: ["Package Installation", "Library Import"],
        },
        {
          id: "2",
          title: " Imports",
          explanation:
            "Here, we generate a synthetic dataset to simulate a simple linear relationship between variables. We create a set of input values (X) randomly distributed within a range and generate corresponding output values (y) based on a linear equation with some added random noise. This noise simulates real-world imperfections in data and helps us build a more realistic regression model. Generating synthetic data allows us to practice regression without relying on external datasets, making the process self-contained and easy to follow.",
          code: "import gradio as gr\nimport matplotlib.pyplot as plt\nfrom sklearn.linear_model import LinearRegression\nimport numpy as np\nimport io\nimport base64",
          completed: false,
          concepts: ["Data Generation", "Random Noise"],
        },
        {
          id: "3",
          title: " Initialize points",
          explanation:
            "In this step, we take the synthetic dataset created previously and use it to train a linear regression model. The LinearRegression class from Scikit-learn is used to fit the best line that describes the relationship between input features and output values. This process involves finding the coefficients (slope) and intercept that minimize the error between predicted and actual values. Training the model allows us to quantify the relationship mathematically and later use it to make predictions on new input values.",
          code: '# Storage for points (initialize with 2)\npoints = [[1, 2], [2, 3]]  # Start with 2 points by default\n\ndef add_point(x, y):\n    try:\n        x = float(x)\n        y = float(y)\n        points.append([x, y])\n        return f"Point ({x}, {y}) added successfully."\n    except:\n        return "Invalid input. Please enter numeric values."',
          completed: false,
          concepts: ["Linear Regression", "Model Training"],
        },
        {
          id: "4",
          title: " Generate regression functions",
          explanation:
            "Visualization is a critical part of understanding regression results. In this step, we create a plotting function that displays the original data points along with the regression line computed by the model. Additionally, the function highlights a new prediction point based on user input to show how the model predicts output values in real-time. We also display the regression equation on the plot for better interpretability. This visual feedback helps users intuitively grasp how changes in input affect predicted output and the overall fit of the model.",
          code: 'def clear_points():\n    global points\n    points = []\n    return "All points cleared."\n\ndef generate_regression():\n    if len(points) < 2:\n        return "Enter at least two points to perform linear regression.", None\n\n    X = np.array([p[0] for p in points]).reshape(-1, 1)\n    y = np.array([p[1] for p in points])\n\n    model = LinearRegression()\n    model.fit(X, y)\n\n    slope = model.coef_[0]\n    intercept = model.intercept_\n    equation = f"y = {slope:.2f}x + {intercept:.2f}"\n\n    # Plot\n    plt.figure(figsize=(6, 4))\n    plt.scatter(X, y, color="blue", label="Data Points")\n    x_line = np.linspace(min(X)-1, max(X)+1, 100).reshape(-1, 1)\n    y_line = model.predict(x_line)\n    plt.plot(x_line, y_line, color="red", label="Regression Line")\n    plt.xlabel("X")\n    plt.ylabel("Y")\n    plt.title("Linear Regression")\n    plt.legend()\n    plt.grid(True)\n\n    # Save plot to bytes\n    buf = io.BytesIO()\n    plt.savefig(buf, format=\'png\')\n    plt.close()\n    buf.seek(0)\n    img_b64 = base64.b64encode(buf.read()).decode(\'utf-8\')\n    img_tag = f"<img src=\'data:image/png;base64,{img_b64}\'/>"\n\n    return equation, img_tag',
          completed: false,
          concepts: [
            "Plotting",
            "Regression Equation",
            "Prediction Visualization",
          ],
        },
        {
          id: "5",
          title: " Build Gradio interface",
          explanation:
            "Finally, we integrate everything into an interactive web application using Gradio. This interface allows users to input new values of X through a slider or text box and instantly see the predicted output along with the updated regression plot. The interface function takes the user input, computes the prediction using the trained model, and generates a visualization that includes both the data points and the regression line. This step emphasizes real-time interaction and visualization, making regression concepts more accessible and engaging for learners.",
          code: '# Gradio interface\nwith gr.Blocks() as demo:\n    gr.Markdown("## 🧠 Linear Regression with Dynamic Ordered Pairs")\n\n    with gr.Row():\n        x_input = gr.Textbox(label="X Value")\n        y_input = gr.Textbox(label="Y Value")\n    add_button = gr.Button("Add Ordered Pair")\n    output_msg = gr.Textbox(label="Status")\n\n    add_button.click(fn=add_point, inputs=[x_input, y_input], outputs=output_msg)\n\n    with gr.Row():\n        equation_output = gr.Textbox(label="Regression Equation")\n        graph_output = gr.HTML(label="Graph")\n\n    generate_button = gr.Button("Generate Regression Line")\n    generate_button.click(fn=generate_regression, outputs=[equation_output, graph_output])\n\n    clear_button = gr.Button("Clear All Points")\n    clear_button.click(fn=clear_points, outputs=output_msg)\n\ndemo.launch()',
          completed: false,
          concepts: ["User Input", "Plot Update", "Real-time Prediction"],
        },
      ],
    },
    "6": {
      id: "6",
      title: "Weather Forecast Analyzer",
      description:
        "Build an interactive weather forecasting application using Python, Gradio, and the Open-Meteo API. Create a user-friendly interface to retrieve weather data, display forecasts in tables, and show city locations on interactive maps.",
      difficulty: "Beginner" as const,
      isPremium: false,
      technologies: [
        "Gradio",
        "Pandas",
        "Requests",
        "Folium",
        "Open-Meteo API",
      ],
      totalSteps: 3,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "weather-forecast-quiz",
        question: "What is the main advantage of using APIs for weather data?",
        options: [
          "Faster processing speed",
          "Real-time access to accurate and up-to-date weather information",
          "Lower memory usage",
          "Simpler code implementation",
        ],
        correctAnswer: 1,
        explanation:
          "APIs provide real-time access to accurate and up-to-date weather information from reliable meteorological sources, ensuring users get current and precise forecasts.",
      },
      codeCells: [
        {
          id: "1",
          title: "Install Required Libraries",
          explanation:
            "We start by installing the essential libraries for our weather forecast application. Gradio creates the interactive web interface, pandas handles data manipulation, requests manages API calls, and folium generates interactive maps to display city locations.",
          code: "!pip install gradio pandas requests --quiet\nimport gradio as gr\nimport pandas as pd\nimport requests\n!pip install folium",
          completed: false,
          concepts: [
            "Package Installation",
            "API Integration",
            "Web Interface",
          ],
          theorySection:
            "Weather forecasting applications require libraries for API communication, data processing, and user interface creation. Each library serves a specific purpose in our weather analysis pipeline.",
        },
        {
          id: "2",
          title: "Weather Data Retrieval Function",
          explanation:
            "We create the core function that handles geocoding city names, making API calls to Open-Meteo for weather data, and processing the response. This function also generates an interactive map showing the city location and returns formatted weather data in a pandas DataFrame.",
          code: 'import folium\n\ndef get_weather_forecast(city, days):\n    try:\n        # Step 1: Geocoding the city name\n        geo_url = f"https://geocoding-api.open-meteo.com/v1/search?name={city}&count=1"\n        geo_response = requests.get(geo_url).json()\n        if "results" not in geo_response:\n            return "City not found. Please try another.", None\n\n        lat = geo_response[\'results\'][0][\'latitude\']\n        lon = geo_response[\'results\'][0][\'longitude\']\n\n        # Create a map\n        m = folium.Map(location=[lat, lon], zoom_start=10)\n        folium.Marker([lat, lon], popup=city).add_to(m)\n        map_html = m._repr_html_()\n\n\n        # Step 2: Get forecast data\n        forecast_url = (\n            f"https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}"\n            f"&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=weathercode&timezone=auto&forecast_days={days}"\n        )\n        forecast_data = requests.get(forecast_url).json()\n\n        # Step 3: Parse the response\n        hourly_data = forecast_data[\'hourly\']\n        df = pd.DataFrame({\n            "Time": pd.to_datetime(hourly_data[\'time\']),\n            "Temperature (°C)": hourly_data[\'temperature_2m\'],\n            "Precipitation Probability (%)": hourly_data[\'precipitation_probability\'],\n            "Wind Speed (km/h)": hourly_data[\'wind_speed_10m\'],\n        })\n\n        return df, map_html\n    except Exception as e:\n        return f"Error occurred: {str(e)}", None',
          completed: false,
          concepts: [
            "API Integration",
            "Geocoding",
            "Data Processing",
            "Error Handling",
          ],
        },
        {
          id: "3",
          title: "Create Interactive Interface",
          explanation:
            "We build the Gradio interface that allows users to input a city name and select the number of forecast days. The interface displays the weather data in a table format and shows the city location on an interactive map, creating a complete weather forecasting application.",
          code: 'iface = gr.Interface(\n    fn=get_weather_forecast,\n    inputs=[\n        gr.Textbox(label="City Name", placeholder="e.g., New York"),\n        gr.Slider(minimum=1, maximum=16, step=1, label="Forecast Days (1-16)")\n    ],\n    outputs=["dataframe", "html"],\n    title="Weather Forecast Predictor 🌤️",\n    description="Enter a city name and how many days ahead you want to see the weather forecast."\n)\n\niface.launch()',
          completed: false,
          concepts: [
            "User Interface",
            "Interactive Widgets",
            "Data Visualization",
          ],
        },
      ],
    },
    "7": {
      id: "7",
      title: "Industrial Machinery Fault Detection",
      description:
        "Build a machine learning system to detect and classify industrial machinery faults using sensor data. Learn fault detection techniques for predictive maintenance in manufacturing.",
      difficulty: "Intermediate" as const,
      isPremium: true,
      technologies: [
        "Scikit-learn",
        "Pandas",
        "Gradio",
        "NumPy",
        "Seaborn",
        "Matplotlib",
      ],
      totalSteps: 5,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "industrial-fault-quiz",
        question:
          "What is the main advantage of using Random Forest for fault detection?",
        options: [
          "Faster training speed",
          "Better handling of mixed data types and feature importance ranking",
          "Lower memory usage",
          "Simpler implementation",
        ],
        correctAnswer: 1,
        explanation:
          "Random Forest excels at handling mixed data types, provides feature importance rankings, and is robust against overfitting, making it ideal for industrial fault detection with multiple sensor inputs.",
      },
      codeCells: [
        {
          id: "1",
          title: "Install Dependencies",
          explanation:
            "We start by installing the required libraries for our industrial fault detection system. These libraries provide machine learning algorithms, data manipulation tools, and interactive interface capabilities for building a comprehensive fault detection solution.",
          code: "# 📦 STEP 1: Install dependencies (Uncomment in Colab)\n# !pip install pandas scikit-learn gradio seaborn matplotlib --quiet\n\nimport pandas as pd\nimport numpy as np\nimport gradio as gr\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report, accuracy_score, confusion_matrix\nimport seaborn as sns\nimport matplotlib.pyplot as plt",
          completed: false,
          concepts: [
            "Package Installation",
            "Machine Learning",
            "Data Analysis",
          ],
          theorySection:
            "Industrial fault detection requires robust machine learning libraries that can handle sensor data, classify different fault types, and provide interpretable results for maintenance decisions.",
        },
        {
          id: "2",
          title: "Generate Labeled Fault Data",
          explanation:
            "We create a comprehensive dataset with different types of industrial faults. Each fault type has distinct characteristics in sensor readings like temperature, pressure, vibration, torque, and tool wear. This synthetic data simulates real-world industrial machinery conditions for training our fault detection model.",
          code: '# 📊 STEP 2: Generate labeled fault data\ndef generate_multiclass_fault_data(samples_per_class=108):\n    np.random.seed(42)\n    data = []\n\n    def make_data(temp_range, pres_range, vib_range, torque_range, wear_range, label):\n        for _ in range(samples_per_class):\n            temp = np.random.uniform(*temp_range)\n            pres = np.random.uniform(*pres_range)\n            vib = np.random.uniform(*vib_range)\n            torque = np.random.uniform(*torque_range)\n            wear = np.random.uniform(*wear_range)\n            data.append([temp, pres, vib, torque, wear, label])\n\n    make_data((65, 80), (4, 6), (2.5, 3.5), (30, 40), (5, 25), 0)  # Normal\n    make_data((90, 105), (4, 6), (2.5, 3.5), (30, 40), (5, 25), 1)  # Overheat\n    make_data((70, 80), (4, 6), (4.6, 6.0), (30, 40), (5, 25), 2)  # Vibration\n    make_data((70, 80), (2.0, 3.4), (2.5, 3.5), (30, 40), (5, 25), 3)  # Low Pressure\n    make_data((70, 80), (4, 6), (2.5, 3.5), (55, 65), (5, 25), 4)  # Torque\n    make_data((70, 80), (4, 6), (2.5, 3.5), (30, 40), (46, 60), 5)  # Tool Wear\n    make_data((90, 105), (4, 6), (4.6, 6.0), (55, 65), (5, 25), 6)  # Multi-Fault\n    make_data((70, 80), (7.1, 9.0), (2.5, 3.5), (30, 40), (5, 25), 7)  # High Pressure\n\n    df = pd.DataFrame(data, columns=["Temperature", "Pressure", "Vibration", "Torque", "Tool_Wear", "FailureType"])\n    return df',
          completed: false,
          concepts: ["Data Generation", "Fault Simulation", "Sensor Data"],
        },
        {
          id: "3",
          title: "Train Model",
          explanation:
            "We train a Random Forest classifier on our fault detection dataset. The model learns to distinguish between different fault types based on sensor readings. Random Forest is chosen for its robustness, ability to handle multiple features, and interpretability through feature importance rankings.",
          code: '# 📈 STEP 3: Train model\ndf = generate_multiclass_fault_data()\nX = df.drop("FailureType", axis=1)\ny = df["FailureType"]\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\nclf = RandomForestClassifier(n_estimators=150, random_state=42)\nclf.fit(X_train, y_train)',
          completed: false,
          concepts: ["Model Training", "Random Forest", "Train-Test Split"],
        },
        {
          id: "4",
          title: "Model Evaluation",
          explanation:
            "We evaluate our trained model's performance using accuracy metrics and detailed classification reports. This step helps us understand how well our fault detection system can identify different types of machinery faults and provides insights into the model's reliability for industrial applications.",
          code: '# 🔍 STEP 4: Evaluation\nprint("✅ Accuracy:", accuracy_score(y_test, clf.predict(X_test)))\nprint("\\nClassification Report:\\n", classification_report(y_test, clf.predict(X_test)))',
          completed: false,
          concepts: [
            "Model Evaluation",
            "Classification Metrics",
            "Performance Analysis",
          ],
        },
        {
          id: "5",
          title: "Gradio Interface",
          explanation:
            "We create an interactive web interface using Gradio that allows users to input sensor readings and get real-time fault predictions. The interface includes input fields for temperature, pressure, vibration, torque, and tool wear measurements, providing immediate feedback on the detected fault type with confidence levels.",
          code: '# 🎛️ STEP 5: Gradio Interface\nfault_map = {\n    0: "✅ Normal Operation",\n    1: "❌ Overheating Fault",\n    2: "❌ High Vibration",\n    3: "❌ Low Pressure",\n    4: "❌ Torque Spike",\n    5: "❌ Tool Wear Limit",\n    6: "❌ Multiple Faults",\n    7: "❌ High Pressure Fault"\n}\n\ndef predict_fault(temp, pressure, vibration, torque, tool_wear):\n    input_data = pd.DataFrame([[temp, pressure, vibration, torque, tool_wear]],\n                              columns=X.columns)\n    prediction = clf.predict(input_data)[0]\n    prob = clf.predict_proba(input_data)[0][prediction]\n    return f"{fault_map[prediction]} (Confidence: {prob*100:.1f}%)"\n\niface = gr.Interface(\n    fn=predict_fault,\n    inputs=[\n        gr.Number(label="Temperature (°C)", value=75),\n        gr.Number(label="Pressure (bar)", value=5),\n        gr.Number(label="Vibration (mm/s)", value=3),\n        gr.Number(label="Torque (Nm)", value=35),\n        gr.Number(label="Tool Wear (min)", value=10),\n    ],\n    outputs="text",\n    title="🧠 Industrial Fault Type Classifier (8 Classes)",\n    description="Input quantitative sensor data to detect specific industrial faults including high pressure."\n)\n\niface.launch()',
          completed: false,
          concepts: [
            "Interactive Interface",
            "Real-time Prediction",
            "User Interface",
          ],
        },
      ],
    },
    "9": {
      id: "9",
      title: "Electrical Engineering Fault Detection",
      description:
        "Build an advanced AI system to detect electrical faults in power systems using CNN-LSTM hybrid neural networks and signal processing techniques.",
      difficulty: "Advanced" as const,
      isPremium: true,
      technologies: [
        "TensorFlow",
        "Keras",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
        "Gradio",
      ],
      totalSteps: 10,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "electrical-fault-quiz",
        question:
          "What is the main advantage of using a CNN-LSTM hybrid architecture for electrical fault detection?",
        options: [
          "Faster training speed",
          "Combines spatial feature extraction with temporal dependency learning",
          "Requires less data",
          "Lower computational cost",
        ],
        correctAnswer: 1,
        explanation:
          "CNN-LSTM hybrid architecture combines the spatial feature extraction capabilities of CNNs with the temporal dependency learning of LSTMs, making it ideal for analyzing time-series electrical signals.",
      },
      codeCells: [
        {
          id: "1",
          title: "Import Dependencies",
          explanation:
            "We import all necessary libraries for our electrical fault detection system. TensorFlow and Keras provide deep learning capabilities, NumPy handles numerical operations, Matplotlib creates visualizations, and Scikit-learn offers preprocessing tools. Gradio will create our interactive interface for real-time fault detection.",
          code: "# === [1] Dependencies ===\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport tensorflow as tf\nfrom tensorflow.keras.models import Model\nfrom tensorflow.keras.layers import (LSTM, Dense, Dropout, BatchNormalization,\n                                   Conv1D, MaxPooling1D, GlobalAveragePooling1D,\n                                   Input, concatenate, MultiHeadAttention,\n                                   LayerNormalization)\nfrom tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint\nfrom tensorflow.keras.regularizers import l1_l2\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import LabelEncoder, RobustScaler\nfrom sklearn.metrics import classification_report\nfrom sklearn.ensemble import IsolationForest\nimport gradio as gr\nimport io, warnings\nfrom PIL import Image\nfrom scipy.fft import fft, fftfreq\nfrom scipy.stats import kurtosis, skew\nimport base64",
          completed: false,
          concepts: ["Deep Learning", "Signal Processing", "TensorFlow"],
          theorySection:
            "Electrical fault detection requires sophisticated signal processing and machine learning techniques to analyze voltage and current waveforms in real-time.",
        },
        {
          id: "2",
          title: "Signal Generator Class",
          explanation:
            "We define the PerfectSignalGenerator class to create synthetic electrical signal data for different fault types. This class simulates realistic electrical signals including Normal operation, Line-to-Line faults, Three-Phase faults, and Arc faults. Each fault type has distinct characteristics that affect voltage and current waveforms.",
          code: '# === [2] ADVANCED Signal Generator (MODIFIED) ===\nclass PerfectSignalGenerator:\n    def __init__(self):\n        self.sample_rate = 12800\n        self.base_freq = 60\n        # MODIFIED: Removed "Transformer Fault"\n        self.fault_types = ["Normal", "L-L Fault", "Three-Phase Fault", "Arc Fault"]\n\n    def generate_perfect_signal(self, fault_type, n_steps=256, noise_level=0.01):\n        """Generates realistic electrical signals for the specified fault types."""\n        t = np.linspace(0, 0.2, n_steps, endpoint=False)\n        base_voltage = np.sin(2 * np.pi * self.base_freq * t)\n        base_current = np.sin(2 * np.pi * self.base_freq * t - np.pi/6)\n\n        # Apply fault models\n        voltage, current = self._apply_fault_model(fault_type, base_voltage, base_current, t, n_steps)\n\n        # Add noise\n        voltage += noise_level * np.random.randn(n_steps)\n        current += noise_level * np.random.randn(n_steps)\n\n        return np.stack([voltage, current], axis=1), voltage, current\n\n    def _apply_fault_model(self, fault_type, base_v, base_c, t, n_steps):\n        """Applies physics-based models for the selected faults."""\n        voltage, current = base_v.copy(), base_c.copy()\n\n        if fault_type == "Normal":\n            voltage += 0.02 * np.sin(2 * np.pi * 0.5 * t) # Minor load variations\n        elif fault_type == "L-L Fault":\n            fault_start = np.random.randint(40, 100)\n            fault_severity = np.random.uniform(0.4, 0.7)\n            voltage[fault_start:] *= (1 - fault_severity)\n            current[fault_start:] *= (2.5 + fault_severity)\n        elif fault_type == "Three-Phase Fault":\n            fault_start = np.random.randint(30, 90)\n            voltage[fault_start:] *= 0.05 # Voltage collapse\n            current[fault_start:] *= (4 + np.random.uniform(1, 3)) # Extreme current\n        elif fault_type == "Arc Fault":\n            arc_points = np.random.choice(n_steps, size=int(n_steps * 0.3), replace=False)\n            for point in arc_points:\n                if point < n_steps - 5:\n                    voltage[point:point+5] += np.random.uniform(-0.5, 0.5, 5)\n                    current[point:point+5] += np.random.uniform(0.5, 2.0, 5)\n\n        # MODIFIED: Removed the "Transformer Fault" logic block entirely.\n        return voltage, current',
          completed: false,
          concepts: [
            "Signal Generation",
            "Fault Modeling",
            "Electrical Systems",
          ],
        },
        {
          id: "3",
          title: "Feature Extraction Class",
          explanation:
            "We define the PerfectFeatureExtractor class to extract meaningful features from electrical signals. This includes time-domain statistics (mean, standard deviation, kurtosis, skew), power calculations (RMS values, instantaneous power), and frequency-domain analysis using FFT. These features help the AI model distinguish between different fault types.",
          code: '# === [3] ADVANCED Feature Engineering ===\nclass PerfectFeatureExtractor:\n    def extract_perfect_features(self, signal):\n        """Extracts a concise set of powerful features."""\n        voltage, current = signal[:, 0], signal[:, 1]\n        features = []\n        # Time-domain stats\n        features.extend([np.mean(voltage), np.std(voltage), kurtosis(voltage), skew(voltage),\n                         np.mean(current), np.std(current), kurtosis(current), skew(current)])\n        # Power stats\n        v_rms = np.sqrt(np.mean(voltage**2))\n        c_rms = np.sqrt(np.mean(current**2))\n        power = voltage * current\n        features.extend([v_rms, c_rms, np.mean(power), np.std(power)])\n        # Frequency-domain stats\n        v_fft = np.abs(fft(voltage))[:len(voltage)//2]\n        c_fft = np.abs(fft(current))[:len(current)//2]\n        features.extend([np.sum(v_fft**2), np.sum(c_fft**2)]) # Total harmonic energy\n        return np.array(features, dtype=np.float32)\n\n    def create_enhanced_signal(self, signal):\n        """Combines raw signal with the engineered feature set."""\n        features = self.extract_perfect_features(signal)\n        feature_matrix = np.tile(features, (signal.shape[0], 1))\n        return np.concatenate([signal, feature_matrix], axis=1)',
          completed: false,
          concepts: [
            "Feature Engineering",
            "Signal Processing",
            "FFT Analysis",
          ],
        },
        {
          id: "4",
          title: "Dataset Generation",
          explanation:
            "We create a comprehensive dataset for training our fault detection model. The create_perfect_dataset function generates 800 samples for each fault type, ensuring balanced training data. Each sample includes enhanced signals with extracted features, providing the model with both raw signal data and engineered features for optimal learning.",
          code: '# === [4] PERFECT Dataset Generation ===\ndef create_perfect_dataset():\n    """Generates the dataset based on the finalized fault list."""\n    print("🔥 Creating PERFECT dataset...")\n    generator = PerfectSignalGenerator()\n    extractor = PerfectFeatureExtractor()\n    X, y = [], []\n    samples_per_class = 800 # Sufficient samples for robust training\n    for fault_type in generator.fault_types:\n        print(f"   📊 Generating {fault_type}: {samples_per_class} samples")\n        for _ in range(samples_per_class):\n            signal, _, _ = generator.generate_perfect_signal(fault_type)\n            enhanced_signal = extractor.create_enhanced_signal(signal)\n            X.append(enhanced_signal)\n            y.append(fault_type)\n    return np.array(X), np.array(y), generator, extractor',
          completed: false,
          concepts: [
            "Dataset Creation",
            "Data Augmentation",
            "Balanced Sampling",
          ],
        },
        {
          id: "5",
          title: "CNN-LSTM Model Architecture",
          explanation:
            "We design a sophisticated hybrid CNN-LSTM model for fault detection. The architecture combines convolutional layers for spatial feature extraction from signal patterns with LSTM layers for temporal dependency learning. This hybrid approach is particularly effective for time-series electrical signal analysis, capturing both local patterns and long-term dependencies.",
          code: "# === [5] PERFECT Model Architecture ===\ndef create_perfect_model(input_shape, num_classes):\n    \"\"\"A robust hybrid CNN-LSTM architecture.\"\"\"\n    input_layer = Input(shape=input_shape)\n    # Convolutional block for spatial feature extraction\n    conv1 = Conv1D(64, 5, activation='relu', padding='same')(input_layer)\n    conv1 = BatchNormalization()(conv1)\n    pool1 = MaxPooling1D(2)(conv1)\n    conv2 = Conv1D(128, 5, activation='relu', padding='same')(pool1)\n    conv2 = BatchNormalization()(conv2)\n    pool2 = MaxPooling1D(2)(conv2)\n    # Recurrent block for temporal dependency learning\n    lstm1 = tf.keras.layers.Bidirectional(LSTM(64))(pool2)\n    # Classification head\n    dense1 = Dense(128, activation='relu')(lstm1)\n    dense1 = Dropout(0.5)(dense1)\n    output = Dense(num_classes, activation='softmax')(dense1)\n    model = Model(inputs=input_layer, outputs=output)\n    return model",
          completed: false,
          concepts: [
            "CNN-LSTM Hybrid",
            "Deep Learning Architecture",
            "Neural Networks",
          ],
        },
        {
          id: "6",
          title: "Data Preprocessing and Splitting",
          explanation:
            "We generate our dataset and perform essential preprocessing steps. This includes label encoding for categorical fault types, feature scaling using RobustScaler to handle outliers, and splitting the data into training and testing sets. The preprocessing ensures our model receives clean, normalized data for optimal training performance.",
          code: '# === [6] Generate, Preprocess, and Split Data ===\nX, y, generator, extractor = create_perfect_dataset()\nprint(f"\\n🎯 Dataset Created: Shape={X.shape}, Classes={len(generator.fault_types)}")\n\nle = LabelEncoder()\ny_encoded = le.fit_transform(y)\ny_cat = tf.keras.utils.to_categorical(y_encoded)\n\nscaler = RobustScaler()\nX_scaled = scaler.fit_transform(X.reshape(-1, X.shape[-1])).reshape(X.shape)\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X_scaled, y_cat, test_size=0.2, random_state=42, stratify=y_encoded)\nprint(f"🚀 Training Setup: Train={X_train.shape[0]}, Test={X_test.shape[0]}")',
          completed: false,
          concepts: ["Data Preprocessing", "Label Encoding", "Feature Scaling"],
        },
        {
          id: "7",
          title: "Model Training",
          explanation:
            "We create, compile, and train our CNN-LSTM model with advanced training techniques. The model uses Adam optimizer with categorical crossentropy loss. We implement callbacks including early stopping, learning rate reduction, and model checkpointing to ensure optimal training and prevent overfitting. The training process monitors validation accuracy for best performance.",
          code: "# === [7] Create, Compile, and Train Model ===\n# The number of classes is now automatically 4\nmodel = create_perfect_model((X_train.shape[1], X_train.shape[2]), len(generator.fault_types))\noptimizer = tf.keras.optimizers.Adam(learning_rate=0.001)\nmodel.compile(loss='categorical_crossentropy', optimizer=optimizer, metrics=['accuracy'])\nprint(f\"🧠 Model Parameters: {model.count_params():,}\")\n\ncallbacks = [\n    EarlyStopping(monitor='val_accuracy', patience=15, restore_best_weights=True, verbose=1),\n    ReduceLROnPlateau(monitor='val_loss', factor=0.2, patience=5, min_lr=1e-6, verbose=1),\n    ModelCheckpoint('perfect_fault_detector_4class.h5', monitor='val_accuracy', save_best_only=True)\n]\n\nprint(\"\\n🔥 Starting PERFECT training...\")\nhistory = model.fit(\n    X_train, y_train, epochs=100, batch_size=32,\n    validation_data=(X_test, y_test), callbacks=callbacks, verbose=1)",
          completed: false,
          concepts: ["Model Training", "Callbacks", "Optimization"],
        },
        {
          id: "8",
          title: "Model Evaluation",
          explanation:
            "We evaluate our trained model's performance on the test dataset. This includes calculating test accuracy and generating a detailed classification report showing precision, recall, and F1-scores for each fault type. The evaluation helps us understand how well our model can distinguish between different electrical fault conditions in real-world scenarios.",
          code: '# === [8] Perfect Evaluation ===\nprint("\\n🎯 PERFECT MODEL EVALUATION:")\ntest_loss, test_acc = model.evaluate(X_test, y_test, verbose=0)\nprint(f"✅ Test Accuracy: {test_acc:.4f}")\ny_pred_classes = np.argmax(model.predict(X_test, verbose=0), axis=1)\ny_true_classes = np.argmax(y_test, axis=1)\nprint("\\n📊 DETAILED CLASSIFICATION REPORT:")\nprint(classification_report(y_true_classes, y_pred_classes, target_names=generator.fault_types))',
          completed: false,
          concepts: [
            "Model Evaluation",
            "Classification Metrics",
            "Performance Analysis",
          ],
        },
        {
          id: "9",
          title: "Real-time Prediction Interface",
          explanation:
            "We create a comprehensive system for real-time fault detection and visualization. The PerfectInputProcessor handles manual input processing, while the perfect_manual_predict function provides detailed analysis including signal visualization, power analysis, frequency spectrum, and key statistics. This creates a complete diagnostic tool for electrical engineers to analyze fault conditions.",
          code: '# === [9] Input Processing & Prediction (MODIFIED) ===\nclass PerfectInputProcessor:\n    def __init__(self, scaler, extractor, target_length=256):\n        self.scaler = scaler\n        self.extractor = extractor\n        self.target_length = target_length\n\n    def process_manual_input(self, voltage, current):\n        if len(voltage) != len(current) or len(voltage) < 50:\n            raise ValueError("Signals must be equal length and have at least 50 samples.")\n        indices = np.linspace(0, len(voltage)-1, self.target_length).astype(int)\n        voltage = np.interp(np.linspace(0, len(voltage)-1, self.target_length), np.arange(len(voltage)), voltage)\n        current = np.interp(np.linspace(0, len(current)-1, self.target_length), np.arange(len(current)), current)\n        signal = np.stack([voltage, current], axis=1)\n        enhanced_signal = self.extractor.create_enhanced_signal(signal)\n        scaled_signal = self.scaler.transform(enhanced_signal.reshape(-1, enhanced_signal.shape[-1]))\n        return np.expand_dims(scaled_signal.reshape(enhanced_signal.shape), axis=0)\n\nprocessor = PerfectInputProcessor(scaler, extractor)\n\ndef perfect_manual_predict(v_str, c_str):\n    """Predicts fault type and generates a streamlined, 4-panel data visualization."""\n    try:\n        v = np.array([float(x.strip()) for x in v_str.split(\',\') if x.strip()])\n        c = np.array([float(x.strip()) for x in c_str.split(\',\') if x.strip()])\n        processed_signal = processor.process_manual_input(v, c)\n        pred = model.predict(processed_signal, verbose=0)[0]\n        predicted_label = le.inverse_transform([np.argmax(pred)])[0]\n        confidence = np.max(pred)\n\n        # MODIFIED: New 2x2 grid layout, confidence plot removed\n        fig = plt.figure(figsize=(12, 9))\n        gs = fig.add_gridspec(2, 2, hspace=0.35, wspace=0.25)\n        fig.suptitle(f"PERFECT Electrical Fault Analysis\\nPredicted: {predicted_label} ({confidence:.2%} Confidence)",\n                     fontsize=16, fontweight=\'bold\')\n\n        # Panel 1: Input Signals\n        ax1 = fig.add_subplot(gs[0, 0])\n        ax1.plot(v, label="Voltage", color=\'#1f77b4\', lw=2)\n        ax1.plot(c, label="Current", color=\'#ff7f0e\', lw=2)\n        ax1.set_title("🔍 Input Signals", fontsize=12, fontweight=\'bold\')\n        ax1.legend(); ax1.grid(True, alpha=0.4); ax1.set_xlabel("Samples"); ax1.set_ylabel("Amplitude")\n\n        # Panel 2: Instantaneous Power\n        ax2 = fig.add_subplot(gs[0, 1])\n        ax2.plot(v * c, color=\'purple\', lw=2)\n        ax2.set_title("⚡ Instantaneous Power", fontsize=12, fontweight=\'bold\')\n        ax2.grid(True, alpha=0.4); ax2.set_xlabel("Samples"); ax2.set_ylabel("Power (p.u.)")\n\n        # Panel 3: Frequency Spectrum\n        ax3 = fig.add_subplot(gs[1, 0])\n        v_fft = np.abs(fft(v))[:len(v)//2]\n        freqs = fftfreq(len(v), 1/12800)[:len(v)//2]\n        ax3.semilogy(freqs, v_fft, color=\'blue\')\n        ax3.set_title("📊 Frequency Spectrum (Voltage)", fontsize=12, fontweight=\'bold\')\n        ax3.set_xlabel("Frequency (Hz)"); ax3.set_ylabel("Magnitude"); ax3.grid(True, which="both", ls="--", alpha=0.4)\n\n        # Panel 4: Key Statistics\n        ax4 = fig.add_subplot(gs[1, 1])\n        stats = {"V_RMS": np.sqrt(np.mean(v**2)), "C_RMS": np.sqrt(np.mean(c**2)),\n                 "V_Peak": np.max(np.abs(v)), "C_Peak": np.max(np.abs(c)),\n                 "P_Mean": np.mean(v*c), "Skew (V)": skew(v)}\n        stats_text = "\\n".join([f"{key}: {value:.3f}" for key, value in stats.items()])\n        ax4.text(0.5, 0.5, stats_text, fontsize=11, ha=\'center\', va=\'center\',\n                 bbox=dict(boxstyle=\'round,pad=0.5\', fc=\'wheat\', alpha=0.5))\n        ax4.set_title("🔢 Key Statistics", fontsize=12, fontweight=\'bold\')\n        ax4.axis(\'off\')\n\n        plt.tight_layout(rect=[0, 0, 1, 0.94])\n        buf = io.BytesIO()\n        plt.savefig(buf, format=\'png\', bbox_inches=\'tight\')\n        plt.close(fig)\n        buf.seek(0)\n        img_base64 = base64.b64encode(buf.getvalue()).decode(\'utf-8\')\n        return f\'<img src="data:image/png;base64,{img_base64}" alt="Analysis Results"/>\'\n\n    except Exception as e:\n        return f"<div style=\'color:red; border:1px solid red; padding:10px;\'><b>Error:</b> {e}</div>" ',
          completed: false,
          concepts: [
            "Real-time Processing",
            "Data Visualization",
            "Interactive Interface",
          ],
        },
        {
          id: "10",
          title: "Perfect Gradio Interface",
          explanation:
            "We create the final interactive Gradio interface that allows users to input comma-separated voltage and current signals for real-time fault detection. The interface includes pre-loaded example data from a Three-Phase Fault signal and provides comprehensive analysis results with visualizations. This completes our electrical fault detection system with a user-friendly web interface.",
          code: '# === [10] Perfect Gradio Interface ===\nprint("\\n🌐 Launching PERFECT Gradio Interface...")\n\n# Use one of the remaining fault types for the example\n_, dummy_v, dummy_c = generator.generate_perfect_signal("Three-Phase Fault", n_steps=256)\ndummy_voltage_str = ",".join(map(lambda x: f"{x:.4f}", dummy_v))\ndummy_current_str = ",".join(map(lambda x: f"{x:.4f}", dummy_c))\n\ninterface = gr.Interface(\n    fn=perfect_manual_predict,\n    inputs=[\n        gr.Textbox(label="Voltage Signal (comma-separated)", lines=4, value=dummy_voltage_str),\n        gr.Textbox(label="Current Signal (comma-separated)", lines=4, value=dummy_current_str)\n    ],\n    outputs=gr.HTML(label="Analysis Results"),\n    title="⚡ PERFECT Electrical Fault Detector ⚡",\n    description="Input comma-separated voltage/current signals to detect faults. A \'Three-Phase Fault\' example is pre-loaded.",\n    allow_flagging=\'never\'\n)\n\ninterface.launch(debug=True, share=True)',
          completed: false,
          concepts: [
            "Gradio Interface",
            "User Input Processing",
            "Web Application Deployment",
          ],
        },
      ],
    },
    "8": {
      id: "8",
      title: "K-210 AI Kit Face Detection",
      description:
        "Build a real-time face detection system using the K210 AI Kit board and CanMV IDE. Learn computer vision and embedded AI programming with hands-on hardware experience.",
      difficulty: "Intermediate" as const,
      isPremium: false,
      technologies: ["K210", "CanMV", "Computer Vision", "Embedded AI"],
      totalSteps: 4,
      completedSteps: 0,
      author: {
        name: "Sripad Saraf & Akshith Aripirala (Sai Akshith Aripirala Venkata)",
        bio: "Creators & Authors of DATAWRLD LABS - Full Stack Developers & Data Scientists",
        github: "https://github.com/datawrld-labs",
        linkedin: "https://linkedin.com/company/datawrld-labs",
        email: "contact@datawrldlabs.com",
      },
      quiz: {
        id: "k210-face-detection-quiz",
        question:
          "What is the main advantage of using the K210 AI Kit for face detection?",
        options: [
          "Lower cost than software solutions",
          "Real-time processing with dedicated AI hardware",
          "Easier programming interface",
          "Better accuracy than cloud solutions",
        ],
        correctAnswer: 1,
        explanation:
          "The K210 AI Kit provides dedicated AI hardware acceleration, enabling real-time face detection processing without relying on cloud services or high-end computers.",
      },
      codeCells: [
        {
          id: "1",
          title: "Hardware Requirements & Setup",
          explanation:
            "Before we start coding, you'll need specific hardware for this project. The K210 AI Kit is a powerful embedded AI development board that can run machine learning models directly on the device. This tutorial will guide you through purchasing the required hardware and setting up your development environment.",
          code: "# 🛠️ What You'll Need:\n# ✅ A K210 AI Kit Board (Like the Maixduino or Sipeed M1 Dock)\n# ✅ USB-to-Serial Cable (if required)\n# ✅ The CanMV IDE (an easy visual IDE for K210 firmware flashing and programming)\n# ✅ This face detection code (included below)\n# ✅ A computer to set it all up\n\n# 🛒 Buy the K210 Board\n# You can purchase the K210 AI Kit from the official store or Amazon.\n# 👉 Buy K210 Board (Sipeed M1 Dock)\n\n# 📺 Watch the capabilities demo:\n# https://www.youtube.com/watch?v=R93bqFB888E",
          completed: false,
          concepts: ["Hardware Setup", "K210 AI Kit", "Embedded AI"],
          theorySection:
            "The K210 is a RISC-V based microcontroller with built-in neural network processing unit (NPU) designed for AI applications at the edge. It can run computer vision algorithms in real-time without requiring cloud connectivity.",
        },
        {
          id: "2",
          title: "Install CanMV IDE",
          explanation:
            "CanMV IDE is the official development environment for K210 boards. It provides an easy-to-use interface for writing, uploading, and debugging code on the K210. The IDE also handles firmware flashing and board communication automatically.",
          code: '# 🧠 Install and Setup CanMV IDE\n# Download CanMV from the official site:\n# 👉 https://canmv.com/\n\n# Install the application on your system (Windows/Mac/Linux supported).\n\n# Plug in your K210 board via USB. You may need a USB-to-Serial driver, depending on your board:\n# CH340 driver for many K210 boards: https://sparks.gogo.co.nz/ch340.html\n\n# Open CanMV and:\n# 1. Select your COM port from the dropdown\n# 2. Click "Connect" to establish a connection\n# 3. Click "Burn" to flash the board firmware if it\'s your first time (CanMV will prompt if needed)',
          completed: false,
          concepts: ["IDE Setup", "Driver Installation", "Board Connection"],
        },
        {
          id: "3",
          title: "Upload Face Detection Code",
          explanation:
            "Now we'll upload the face detection program to the K210 board. This code uses the built-in Haar Cascade classifier for real-time face detection. The program initializes the camera, loads the face detection model, and continuously processes video frames to detect and highlight faces.",
          code: '# 💾 Flashing the Code\n# In CanMV, go to File → New Project.\n# Replace the default code with the face detection code below.\n# Click "Save", then "Upload" to flash the code to the board.\n# Click "Run" to start detection!\n\n# ###IMPORTANT NOTE: THIS PROGRAM WORKS BEST WITH A PICTURE ON YOUR PHONE###\n\nimport sensor, lcd, image, time\n\n# === INIT LCD + CAMERA ===\nlcd.init()\nsensor.reset()\nsensor.set_pixformat(sensor.RGB565)     # ✅ FULL COLOR\nsensor.set_framesize(sensor.QVGA)       # 320x240\nsensor.set_auto_gain(False)\nsensor.set_auto_whitebal(False)\nsensor.skip_frames(time=2000)\n\nclock = time.clock()\n\n# === LOAD BUILT-IN FACE CASCADE ===\nface_cascade = image.HaarCascade("frontalface", stages=25)  # Built-in face detector',
          completed: false,
          concepts: ["Code Upload", "Camera Initialization", "Haar Cascade"],
        },
        {
          id: "4",
          title: "Face Detection Main Loop",
          explanation:
            "The main detection loop continuously captures frames from the camera, processes them for face detection, and displays the results on the LCD screen. When faces are detected, the program draws green rectangles around them and labels them with red text. The FPS counter shows the real-time performance of the detection algorithm.",
          code: '# === MAIN LOOP ===\nwhile True:\n    clock.tick()\n    img = sensor.snapshot()\n\n    # FACE DETECTION (no KPU)\n    faces = img.find_features(face_cascade, threshold=0.5, scale=1.5)\n\n    for r in faces:\n        img.draw_rectangle(r, color=(0, 255, 0))  # Green box\n        img.draw_string(r[0], r[1] - 12, "FACE", scale=1.5, color=(255, 0, 0))  # Red label\n\n    img.draw_string(2, 2, "FPS: %.2f" % clock.fps(), scale=1.5, color=(255, 255, 255))  # FPS top-left\n    lcd.display(img)\n\n# 🎯 Testing Tips:\n# - Hold a photo from your phone in front of the camera for best results\n# - Ensure good lighting conditions\n# - The detection works best with clear, front-facing faces\n# - Monitor the FPS counter to see real-time performance',
          completed: false,
          concepts: ["Real-time Processing", "Face Detection", "Image Display"],
        },
      ],
    },
  };

  // Get project ID from URL params or default to "1"
  const urlParams = new URLSearchParams(window.location.search);
  const projectId = window.location.pathname.split("/").pop() || "1";

  return projects[projectId as keyof typeof projects] || projects["1"];
};

interface CodeCell {
  id: string;
  title: string;
  explanation: string;
  code: string;
  completed: boolean;
  concepts?: string[];
  visualizationData?: any;
  theorySection?: string;
}

interface Quiz {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface ConceptTooltip {
  term: string;
  definition: string;
  example?: string;
}

interface ProjectTutorialProps {
  project?: {
    id: string;
    title: string;
    description: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    isPremium: boolean;
    technologies: string[];
    totalSteps: number;
    completedSteps: number;
    codeCells: CodeCell[];
  };
}

const ProjectTutorial = ({
  project = getDefaultProject(),
}: ProjectTutorialProps) => {
  const { projectId } = useParams();
  const actualProject = projectId ? getDefaultProject() : project;
  const navigate = useNavigate();
  const { user, submitQuizAttempt, hasPremiumAccess, createCertificate } =
    useAuth();

  // Check if this is a premium project that requires premium access
  const premiumProjects = ["1", "7", "9"];
  const requiresPremium =
    actualProject.isPremium || premiumProjects.includes(actualProject.id);

  // Redirect to pricing if user doesn't have premium access for premium projects
  useEffect(() => {
    if (requiresPremium && !hasPremiumAccess) {
      navigate("/pricing");
    }
  }, [requiresPremium, hasPremiumAccess, navigate]);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const currentProject = actualProject || project;
  const [activeTab, setActiveTab] = useState<string>("explanation");
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState<boolean>(false);
  const [quizStartTime, setQuizStartTime] = useState<number>(0);
  const [conceptCheckStartTime, setConceptCheckStartTime] = useState<number>(0);
  const [userFile, setUserFile] = useState<File | null>(null);
  const [showSandbox, setShowSandbox] = useState<boolean>(false);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const [userName, setUserName] = useState<string>("");
  const [showNamePrompt, setShowNamePrompt] = useState<boolean>(false);

  const [showFormulaExplorer, setShowFormulaExplorer] =
    useState<boolean>(false);
  const [selectedFormula, setSelectedFormula] = useState<string>("rmse");
  const [formulaInputs, setFormulaInputs] = useState<{ [key: string]: number }>(
    {},
  );
  const [showConceptCheck, setShowConceptCheck] = useState<boolean>(false);
  const [conceptCheckAnswer, setConceptCheckAnswer] = useState<string>("");
  const [articleProgress, setArticleProgress] = useState<number>(0);
  const [userXP, setUserXP] = useState<number>(0);
  const [readingStreak, setReadingStreak] = useState<number>(0);

  // Concept tooltips data
  const conceptTooltips: ConceptTooltip[] = [
    {
      term: "LSTM",
      definition:
        "Long Short-Term Memory networks are a type of recurrent neural network capable of learning long-term dependencies.",
      example:
        "Used for sequence prediction tasks like stock prices, language modeling, and time series forecasting.",
    },
    {
      term: "RMSE",
      definition:
        "Root Mean Square Error measures the average magnitude of prediction errors.",
      example: "Lower RMSE values indicate better model performance.",
    },
    {
      term: "Scaling",
      definition:
        "Data normalization technique to transform features to a similar scale.",
      example:
        "MinMaxScaler transforms data to range [0,1], StandardScaler to mean=0, std=1.",
    },
    {
      term: "Time Series",
      definition: "A sequence of data points collected over time intervals.",
      example:
        "Stock prices, weather data, sensor readings collected at regular intervals.",
    },
    {
      term: "Moving Average",
      definition:
        "A calculation to analyze data points by creating averages of different subsets of the full dataset.",
      example:
        "20-day moving average smooths daily price fluctuations to show trends.",
    },
  ];

  const progressPercentage =
    (completedSteps.size / currentProject.totalSteps) * 100;

  const handleNextStep = () => {
    if (currentStep < currentProject.codeCells.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleMarkComplete = () => {
    setCompletedSteps((prev) => new Set([...prev, currentStep]));
    if (currentStep < currentProject.codeCells.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleGoHome = () => {
    navigate("/");
  };

  const handleDownloadNotebook = () => {
    if (!hasPremiumAccess) {
      navigate("/pricing");
      return;
    }

    // Create a simple notebook structure
    const notebook = {
      cells: currentProject.codeCells.map((cell) => ({
        cell_type: "code",
        source: [cell.code],
        metadata: {},
        outputs: [],
      })),
      metadata: {
        kernelspec: {
          display_name: "Python 3",
          language: "python",
          name: "python3",
        },
      },
      nbformat: 4,
      nbformat_minor: 4,
    };

    const blob = new Blob([JSON.stringify(notebook, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentProject.title.replace(/\s+/g, "_").toLowerCase()}.ipynb`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentProject.codeCells[currentStep].code);
  };

  const handleQuizSubmit = async () => {
    setShowQuizResult(true);

    // Calculate quiz results
    const isCorrect = quizAnswer === currentQuiz.correctAnswer;
    const score = isCorrect ? 100 : 0;
    const timeSpent = Math.max(
      1,
      Math.floor((Date.now() - quizStartTime) / 60000),
    ); // Convert to minutes, minimum 1 minute

    // Submit quiz attempt if user is logged in
    if (user && currentQuiz) {
      try {
        console.log("Submitting quiz attempt for user:", user.email);
        console.log("Quiz data:", {
          moduleId: currentProject.id,
          moduleName: currentProject.title,
          score: score,
          totalQuestions: 1,
          correctAnswers: isCorrect ? 1 : 0,
          timeSpent: timeSpent,
          difficulty: currentProject.difficulty,
        });

        await submitQuizAttempt({
          moduleId: currentProject.id,
          moduleName: currentProject.title,
          score: score,
          totalQuestions: 1,
          correctAnswers: isCorrect ? 1 : 0,
          timeSpent: timeSpent,
          difficulty: currentProject.difficulty,
        });

        console.log("Quiz attempt submitted successfully!");

        // Update user XP
        setUserXP((prev) => prev + (isCorrect ? 50 : 10));

        // Show success message
        alert(
          "Quiz progress saved successfully! Check your dashboard to see updated stats.",
        );
      } catch (error) {
        console.error("Failed to submit quiz attempt:", error);
        alert(
          "There was an error saving your quiz progress. Please try again.",
        );
      }
    } else if (!user) {
      console.log("User not logged in, quiz progress not saved");
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUserFile(file);
    }
  };

  const calculateFormula = () => {
    if (
      selectedFormula === "rmse" &&
      formulaInputs.actual &&
      formulaInputs.predicted
    ) {
      const diff = formulaInputs.actual - formulaInputs.predicted;
      return Math.sqrt(diff * diff);
    }
    return 0;
  };

  const handleConceptCheckSubmit = async () => {
    setUserXP((prev) => prev + 10);
    setShowConceptCheck(false);

    // Calculate actual time spent
    const timeSpent = Math.max(
      1,
      Math.floor((Date.now() - conceptCheckStartTime) / 60000),
    ); // Convert to minutes, minimum 1 minute

    // Submit a mini-quiz attempt for concept check if user is logged in
    if (user) {
      try {
        console.log("Submitting concept check for user:", user.email);
        await submitQuizAttempt({
          moduleId: `${currentProject.id}-concept-check`,
          moduleName: `${currentProject.title} - Concept Check`,
          score: 100, // Assume correct for concept check
          totalQuestions: 1,
          correctAnswers: 1,
          timeSpent: timeSpent,
          difficulty: "Beginner" as const,
        });
        console.log("Concept check submitted successfully!");
      } catch (error) {
        console.error("Failed to submit concept check:", error);
      }
    }
  };

  const handleArticleClick = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    navigate(`/articles/${slug}`);
  };

  const renderConceptTooltip = (text: string) => {
    let processedText = text;

    conceptTooltips.forEach((concept) => {
      const regex = new RegExp(`\\b${concept.term}\\b`, "gi");
      if (regex.test(processedText)) {
        processedText = processedText.replace(
          regex,
          `<span class="concept-term">${concept.term}</span>`,
        );
      }
    });

    return processedText;
  };

  const checkCertificationEligibility = () => {
    return completedSteps.size >= Math.ceil(currentProject.totalSteps * 0.8); // 80% completion
  };

  // Enhanced quiz with more questions
  const quizQuestions = [
    currentProject.quiz,
    {
      id: `${currentProject.id}-quiz-2`,
      question:
        "What is the purpose of data preprocessing in machine learning?",
      options: [
        "To make data look prettier",
        "To clean and prepare data for model training",
        "To reduce file size",
        "To increase processing speed",
      ],
      correctAnswer: 1,
      explanation:
        "Data preprocessing is essential to clean, transform, and prepare raw data for machine learning algorithms to work effectively.",
    },
    {
      id: `${currentProject.id}-quiz-3`,
      question: "Why is train/test split important in machine learning?",
      options: [
        "To save computational resources",
        "To evaluate model performance on unseen data",
        "To make training faster",
        "To reduce overfitting during training",
      ],
      correctAnswer: 1,
      explanation:
        "Train/test split allows us to evaluate how well our model generalizes to new, unseen data, which is crucial for assessing real-world performance.",
    },
  ];

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const currentQuiz = quizQuestions[currentQuizIndex];
  const [quizAnswers, setQuizAnswers] = useState<{
    [key: number]: number | null;
  }>({});

  return (
    <div className="bg-gradient-to-br from-emerald-950 via-teal-900 to-green-950 min-h-screen p-6 relative overflow-hidden">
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
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Project Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="outline"
              onClick={handleGoHome}
              className="flex items-center gap-2 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200"
            >
              <Home className="h-4 w-4" /> Back to Home
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleDownloadNotebook}
                className="flex items-center gap-2 hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 transition-all duration-200"
              >
                <Download className="h-4 w-4" />{" "}
                {hasPremiumAccess
                  ? "Download Notebook"
                  : "Upgrade for Download"}
                <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs ml-1">
                  Premium
                </Badge>
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200"
              >
                <Share2 className="h-4 w-4" /> Share
              </Button>
            </div>
          </div>
          <div className="mb-4 p-4 bg-gradient-to-r from-matrix-50 to-cyber-50 rounded-lg border border-matrix-200">
            <p className="text-center text-sm font-medium text-matrix-800">
              🚀 <strong>DATAWRLD LABS</strong> - All content exclusively
              created and authored by <strong>Sripad Saraf</strong> and{" "}
              <strong>Akshith Aripirala</strong>
            </p>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {currentProject.title}
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            {currentProject.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            {currentProject.isPremium && (
              <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white border-0 shadow-md">
                <Star className="h-3 w-3 mr-1" /> Premium
              </Badge>
            )}
          </div>

          {/* Author Info */}
          {currentProject.author && (
            <div className="mt-4 p-4 bg-gradient-to-r from-matrix-50 to-cyber-50 rounded-lg border border-matrix-200">
              <h4 className="text-sm font-medium mb-2 text-matrix-800">
                📚 Exclusively Created & Authored by:
              </h4>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-r from-matrix-500 to-cyber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  SS & AA
                </div>
                <div>
                  <p className="font-bold text-matrix-800">
                    {currentProject.author.name}
                  </p>
                  <p className="text-sm text-matrix-600 font-medium">
                    {currentProject.author.bio}
                  </p>
                  <p className="text-xs text-matrix-500 mt-1">
                    Every project, toolkit, article, and feature on this
                    platform
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium flex items-center gap-2">
              <Trophy className="h-4 w-4" /> Progress
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                  XP: {userXP}
                </Badge>
                <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                  🔥 {readingStreak} day streak
                </Badge>
              </div>
              <span className="text-sm text-muted-foreground">
                {completedSteps.size} of {currentProject.totalSteps} steps
                completed
              </span>
              {checkCertificationEligibility() && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (hasPremiumAccess) {
                      setShowNamePrompt(true);
                    } else {
                      navigate("/pricing");
                    }
                  }}
                  className="flex items-center gap-1 text-xs"
                >
                  <Trophy className="h-3 w-3" />{" "}
                  {hasPremiumAccess
                    ? "Get Certificate"
                    : "Upgrade for Certificate"}
                  <Badge className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs ml-1">
                    Premium
                  </Badge>
                </Button>
              )}
            </div>
          </div>
          <Progress
            value={progressPercentage}
            className="h-3 bg-gradient-to-r from-blue-200 to-purple-200"
            aria-label={`Tutorial progress: ${completedSteps.size} of ${currentProject.totalSteps} steps completed`}
          />
        </div>

        {/* Tutorial Interface */}
        <div className="grid grid-cols-1 gap-6">
          {/* Main Panel - Explanation and Code */}
          <Card className="overflow-hidden flex flex-col shadow-xl border border-matrix-500/20 glass-effect glow-effect">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="flex items-center gap-2 text-matrix-100">
                    Step {currentStep + 1}:{" "}
                    {currentProject.codeCells[currentStep].title}
                    <div className="flex items-center gap-2 ml-auto">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFormulaExplorer(true)}
                        className="flex items-center gap-1 text-xs"
                      >
                        <Calculator className="h-3 w-3" /> Formula Explorer
                      </Button>
                    </div>
                  </CardTitle>
                  <CardDescription>
                    {completedSteps.has(currentStep) ? (
                      <span className="flex items-center text-green-600">
                        <CheckCircle className="h-4 w-4 mr-1" /> Completed
                      </span>
                    ) : (
                      "In progress"
                    )}
                  </CardDescription>
                </div>
                <Tabs
                  value={activeTab}
                  onValueChange={setActiveTab}
                  className="w-[200px]"
                >
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger
                      value="explanation"
                      className="flex items-center gap-1"
                    >
                      <BookOpen className="h-4 w-4" /> Guide
                    </TabsTrigger>
                    <TabsTrigger
                      value="code"
                      className="flex items-center gap-1"
                    >
                      <Code className="h-4 w-4" /> Code
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </CardHeader>

            <CardContent className="flex-grow overflow-y-auto">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsContent value="explanation" className="mt-0 h-full">
                  <div className="prose max-w-none space-y-4">
                    <TooltipProvider>
                      <div className="relative">
                        <p className="leading-relaxed">
                          {currentProject.codeCells[currentStep].explanation
                            .split(" ")
                            .map((word, index) => {
                              const concept = conceptTooltips.find(
                                (c) =>
                                  c.term.toLowerCase() ===
                                  word.toLowerCase().replace(/[.,!?]/g, ""),
                              );

                              if (concept) {
                                return (
                                  <Tooltip key={index}>
                                    <TooltipTrigger asChild>
                                      <span className="underline decoration-dotted decoration-blue-500 cursor-help text-blue-600 font-medium">
                                        {word}
                                      </span>
                                    </TooltipTrigger>
                                    <TooltipContent className="max-w-xs p-3">
                                      <div>
                                        <p className="font-semibold mb-1">
                                          {concept.term}
                                        </p>
                                        <p className="text-sm mb-2">
                                          {concept.definition}
                                        </p>
                                        {concept.example && (
                                          <p className="text-xs text-muted-foreground italic">
                                            Example: {concept.example}
                                          </p>
                                        )}
                                      </div>
                                    </TooltipContent>
                                  </Tooltip>
                                );
                              }
                              return <span key={index}>{word} </span>;
                            })}
                        </p>

                        {/* Concept Check */}
                        <div className="mt-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setShowConceptCheck(true)}
                            className="flex items-center gap-2"
                          >
                            <Target className="h-4 w-4" /> Quick Concept Check
                          </Button>
                        </div>
                      </div>
                    </TooltipProvider>

                    {/* Theory Section */}
                    {currentProject.codeCells[currentStep].theorySection && (
                      <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border-l-4 border-blue-500">
                        <h4 className="flex items-center gap-2 font-semibold mb-2 text-blue-700 dark:text-blue-300">
                          <BookOpen className="h-4 w-4" /> Quick Theory
                        </h4>
                        <p className="text-sm text-blue-600 dark:text-blue-200">
                          {currentProject.codeCells[currentStep].theorySection}
                        </p>
                      </div>
                    )}

                    {/* Concepts Used */}
                    {currentProject.codeCells[currentStep].concepts && (
                      <div className="mt-4">
                        <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                          <Zap className="h-4 w-4" /> Key Concepts:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {currentProject.codeCells[currentStep].concepts.map(
                            (concept, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs"
                              >
                                {concept}
                              </Badge>
                            ),
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </TabsContent>

                <TabsContent value="code" className="mt-0 h-full">
                  <div className="relative">
                    <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                      <code className="text-sm">
                        {currentProject.codeCells[currentStep].code}
                      </code>
                    </pre>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCopyCode}
                      className="absolute top-2 right-2 opacity-70 hover:opacity-100"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Interactive Visualization Placeholder */}
                  <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-lg border">
                    <h4 className="flex items-center gap-2 font-semibold mb-2">
                      <BarChart3 className="h-4 w-4" /> Live Visualization
                    </h4>
                    <p className="text-sm text-muted-foreground mb-3">
                      Interactive charts and graphs will appear here when you
                      run the code.
                    </p>
                    <div className="h-32 bg-white dark:bg-gray-800 rounded border-2 border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center">
                      <span className="text-gray-500 text-sm">
                        Visualization Output
                      </span>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>

            <CardFooter className="border-t pt-4 flex justify-between">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  onClick={handlePreviousStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-1"
                  aria-label="Go to previous step"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </Button>
                <Button
                  variant="outline"
                  onClick={handleNextStep}
                  disabled={currentStep === currentProject.codeCells.length - 1}
                  className="flex items-center gap-1"
                  aria-label="Go to next step"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex gap-2">
                {currentStep === currentProject.codeCells.length - 1 && (
                  <Button
                    variant="outline"
                    onClick={() => setShowQuiz(true)}
                    className="flex items-center gap-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                  >
                    <HelpCircle className="h-4 w-4" /> Take Quiz
                  </Button>
                )}
                <Button
                  onClick={handleMarkComplete}
                  disabled={completedSteps.has(currentStep)}
                  className="flex items-center gap-1 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-md hover:shadow-lg transition-all duration-200"
                  aria-label={`Mark step ${currentStep + 1} as complete`}
                >
                  <CheckCircle className="h-4 w-4" />{" "}
                  {completedSteps.has(currentStep)
                    ? "Completed"
                    : "Mark Complete"}
                </Button>
              </div>
            </CardFooter>
          </Card>
        </div>

        {/* Step Navigation */}
        <div className="mt-8">
          <h3 className="text-lg font-medium mb-4">All Steps</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {currentProject.codeCells.map((cell, index) => (
              <Card
                key={cell.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 border-0 shadow-md ${index === currentStep ? "ring-2 ring-blue-500 shadow-xl" : ""} ${completedSteps.has(index) ? "bg-gradient-to-br from-green-50 to-green-100" : "bg-white"}`}
                onClick={() => setCurrentStep(index)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div
                      className={`rounded-full h-8 w-8 flex items-center justify-center ${completedSteps.has(index) ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md" : "bg-gradient-to-r from-gray-400 to-gray-500 text-white"}`}
                    >
                      {completedSteps.has(index) ? (
                        <CheckCircle className="h-5 w-5" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{cell.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {cell.explanation.substring(0, 60)}...
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quiz Dialog */}
        <Dialog
          open={showQuiz}
          onOpenChange={(open) => {
            setShowQuiz(open);
            if (open) {
              setQuizStartTime(Date.now());
              setQuizAnswer(null);
              setQuizAnswers({});
              setShowQuizResult(false);
              setCurrentQuizIndex(0);
            }
          }}
        >
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5" /> Project Quiz
              </DialogTitle>
              <DialogDescription>
                Test your understanding of the concepts covered in this project.
                {!user && (
                  <span className="block mt-2 text-amber-600 font-medium">
                    💡 Sign in to save your quiz progress and track
                    achievements!
                  </span>
                )}
              </DialogDescription>
            </DialogHeader>

            {currentQuiz && (
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">
                    Quiz {currentQuizIndex + 1} of {quizQuestions.length}
                  </h3>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newIndex = Math.max(0, currentQuizIndex - 1);
                        setCurrentQuizIndex(newIndex);
                        setQuizAnswer(quizAnswers[newIndex] || null);
                        setShowQuizResult(false);
                      }}
                      disabled={currentQuizIndex === 0}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newIndex = Math.min(
                          quizQuestions.length - 1,
                          currentQuizIndex + 1,
                        );
                        setCurrentQuizIndex(newIndex);
                        setQuizAnswer(quizAnswers[newIndex] || null);
                        setShowQuizResult(false);
                      }}
                      disabled={currentQuizIndex === quizQuestions.length - 1}
                    >
                      Next
                    </Button>
                  </div>
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <h3 className="font-medium mb-3">{currentQuiz.question}</h3>
                  <div className="space-y-2">
                    {currentQuiz.options.map((option, index) => (
                      <label
                        key={index}
                        className="flex items-center space-x-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={`quiz-answer-${currentQuizIndex}`}
                          value={index}
                          checked={quizAnswer === index}
                          onChange={() => {
                            setQuizAnswer(index);
                            setQuizAnswers((prev) => ({
                              ...prev,
                              [currentQuizIndex]: index,
                            }));
                          }}
                          className="text-blue-600"
                        />
                        <span className="text-sm">{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {showQuizResult && (
                  <div
                    className={`p-4 rounded-lg ${
                      quizAnswer === currentQuiz.correctAnswer
                        ? "bg-green-50 border border-green-200 text-green-800"
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}
                  >
                    <p className="font-medium mb-2">
                      {quizAnswer === currentQuiz.correctAnswer
                        ? "✅ Correct!"
                        : "❌ Incorrect"}
                    </p>
                    <p className="text-sm">{currentQuiz.explanation}</p>
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowQuiz(false)}>
                    Close
                  </Button>
                  <Button
                    onClick={handleQuizSubmit}
                    disabled={quizAnswer === null || showQuizResult}
                    className={
                      user
                        ? "bg-gradient-to-r from-green-500 to-blue-500 text-white"
                        : ""
                    }
                  >
                    {user ? "Submit & Save Progress" : "Submit Answer"}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Sandbox Dialog */}
        <Dialog open={showSandbox} onOpenChange={setShowSandbox}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" /> Try It Yourself Sandbox
              </DialogTitle>
              <DialogDescription>
                Upload your own CSV file to run this project with your data.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <p className="text-sm text-gray-600 mb-2">
                  Upload your CSV file
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload">
                  <Button variant="outline" className="cursor-pointer">
                    Choose File
                  </Button>
                </label>
                {userFile && (
                  <p className="text-sm text-green-600 mt-2">
                    ✅ {userFile.name} uploaded
                  </p>
                )}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-800 mb-2">
                  Requirements:
                </h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• CSV file with time series data</li>
                  <li>• Date column and numeric value column</li>
                  <li>• Maximum file size: 10MB</li>
                </ul>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowSandbox(false)}>
                  Cancel
                </Button>
                <Button disabled={!userFile}>Run with My Data</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Certificate Dialog */}
        <Dialog open={showCertificate} onOpenChange={setShowCertificate}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" /> Certificate of
                Completion
              </DialogTitle>
              <DialogDescription>
                Congratulations! You've completed this project.
              </DialogDescription>
            </DialogHeader>

            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-lg border-2 border-blue-200 text-center">
              <div className="mb-4">
                <Trophy className="h-16 w-16 mx-auto text-yellow-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Certificate of Completion
                </h2>
                <p className="text-gray-600">This certifies that</p>
                <p className="text-xl font-semibold text-blue-600 my-2">
                  {userName || "Student Name"}
                </p>
                <p className="text-gray-600">has successfully completed</p>
                <p className="text-lg font-medium text-purple-600 my-2">
                  {currentProject.title}
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  Completed on {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => setShowCertificate(false)}
              >
                Close
              </Button>
              <Button
                onClick={async () => {
                  try {
                    // First, save the certificate to the database
                    await createCertificate({
                      projectId: currentProject.id,
                      projectTitle: currentProject.title,
                      difficulty: currentProject.difficulty,
                      completionPercentage: Math.round(progressPercentage),
                      certificateData: {
                        userName: userName,
                        completedAt: new Date().toISOString(),
                        technologies: currentProject.technologies || [],
                        certificateId: `${currentProject.id}-${Date.now()}`,
                      },
                    });

                    // Create a simple certificate HTML
                    const certificateHTML = `
                      <!DOCTYPE html>
                      <html>
                      <head>
                        <title>Certificate of Completion</title>
                        <style>
                          body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
                          .certificate { background: white; padding: 60px; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); max-width: 800px; margin: 0 auto; }
                          .title { font-size: 48px; color: #2c3e50; margin-bottom: 20px; font-weight: bold; }
                          .subtitle { font-size: 24px; color: #7f8c8d; margin-bottom: 40px; }
                          .name { font-size: 36px; color: #3498db; margin: 30px 0; font-weight: bold; }
                          .course { font-size: 28px; color: #8e44ad; margin: 30px 0; font-weight: bold; }
                          .date { font-size: 18px; color: #95a5a6; margin-top: 40px; }
                          .signature { margin-top: 60px; font-size: 16px; color: #2c3e50; }
                          .certificate-id { font-size: 12px; color: #bdc3c7; margin-top: 20px; }
                        </style>
                      </head>
                      <body>
                        <div class="certificate">
                          <div class="title">🏆 Certificate of Completion</div>
                          <div class="subtitle">This certifies that</div>
                          <div class="name">${userName}</div>
                          <div class="subtitle">has successfully completed</div>
                          <div class="course">${currentProject.title}</div>
                          <div class="date">Completed on ${new Date().toLocaleDateString()}</div>
                          <div class="signature">
                            <strong>DATAWRLD LABS</strong><br>
                            Data Science Education Platform<br>
                            <div class="certificate-id">Certificate ID: ${currentProject.id}-${Date.now()}</div>
                          </div>
                        </div>
                      </body>
                      </html>
                    `;

                    const blob = new Blob([certificateHTML], {
                      type: "text/html",
                    });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement("a");
                    a.href = url;
                    a.download = `${userName.replace(/\s+/g, "_")}_${currentProject.title.replace(/\s+/g, "_")}_Certificate.html`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);

                    // Show success message
                    alert(
                      "Certificate downloaded successfully! Your achievement has been saved to your profile.",
                    );
                  } catch (error) {
                    console.error("Error creating certificate:", error);
                    alert(
                      "There was an error saving your certificate. Please try again.",
                    );
                  }
                }}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white"
              >
                Download Certificate
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Formula Explorer Dialog */}
        <Dialog
          open={showFormulaExplorer}
          onOpenChange={setShowFormulaExplorer}
        >
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" /> Formula Explorer
              </DialogTitle>
              <DialogDescription>
                Interactive formula calculator and step-by-step breakdown.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Select Formula:
                </label>
                <select
                  className="w-full p-2 border rounded-md"
                  value={selectedFormula}
                  onChange={(e) => setSelectedFormula(e.target.value)}
                >
                  <option value="rmse">Root Mean Square Error (RMSE)</option>
                  <option value="mse">Mean Square Error (MSE)</option>
                  <option value="mae">Mean Absolute Error (MAE)</option>
                </select>
              </div>

              {selectedFormula === "rmse" && (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">RMSE Formula:</h4>
                    <div className="bg-white p-3 rounded border font-mono text-center">
                      RMSE = √[(Σ(y_actual - y_predicted)²) / n]
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Actual Value:
                      </label>
                      <Input
                        type="number"
                        placeholder="Enter actual value"
                        onChange={(e) =>
                          setFormulaInputs((prev) => ({
                            ...prev,
                            actual: parseFloat(e.target.value),
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1 block">
                        Predicted Value:
                      </label>
                      <Input
                        type="number"
                        placeholder="Enter predicted value"
                        onChange={(e) =>
                          setFormulaInputs((prev) => ({
                            ...prev,
                            predicted: parseFloat(e.target.value),
                          }))
                        }
                      />
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Result:</h4>
                    <div className="text-2xl font-bold text-green-700">
                      RMSE = {calculateFormula().toFixed(4)}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Concept Check Dialog */}
        <Dialog open={showConceptCheck} onOpenChange={setShowConceptCheck}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" /> Concept Check
              </DialogTitle>
              <DialogDescription>
                Quick quiz to test your understanding of this step.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-lg">
                <h3 className="font-medium mb-3">What does LSTM stand for?</h3>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="concept-check"
                      value="a"
                      className="text-blue-600"
                    />
                    <span className="text-sm">Long Short-Term Memory</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="concept-check"
                      value="b"
                      className="text-blue-600"
                    />
                    <span className="text-sm">
                      Linear Statistical Time Model
                    </span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="concept-check"
                      value="c"
                      className="text-blue-600"
                    />
                    <span className="text-sm">Large Scale Training Method</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowConceptCheck(false)}
                >
                  Skip
                </Button>
                <Button
                  onClick={handleConceptCheckSubmit}
                  className="bg-gradient-to-r from-green-500 to-blue-500 text-white"
                >
                  Submit (+10 XP)
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Name Prompt Dialog */}
        <Dialog open={showNamePrompt} onOpenChange={setShowNamePrompt}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-yellow-500" /> Enter Your Name
              </DialogTitle>
              <DialogDescription>
                Please enter your name for the certificate.
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Full Name:
                </label>
                <Input
                  type="text"
                  placeholder="Enter your full name"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full"
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowNamePrompt(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    if (userName.trim()) {
                      setShowNamePrompt(false);
                      setShowCertificate(true);
                    }
                  }}
                  disabled={!userName.trim()}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white"
                >
                  Generate Certificate
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* AI Chat Component */}
        {hasPremiumAccess ? (
          <AIChat />
        ) : (
          <div className="mt-8">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-500" /> AI Assistant
                </CardTitle>
                <CardDescription>
                  Unlock our AI assistant for personalized help with Premium.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="mb-4 text-muted-foreground">
                  Get step-by-step guidance, code explanations, and answers to
                  your questions in real-time.
                </p>
                <Button
                  onClick={() => navigate("/pricing")}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                >
                  <Star className="h-4 w-4 mr-2" /> Upgrade to Premium
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectTutorial;
