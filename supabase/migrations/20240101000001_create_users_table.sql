-- Create users table that mirrors auth.users
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_profiles table for additional user data
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID REFERENCES public.users(id) ON DELETE CASCADE PRIMARY KEY,
  bio TEXT,
  learning_goals TEXT[],
  skill_level TEXT CHECK (skill_level IN ('beginner', 'intermediate', 'advanced')),
  preferred_topics TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_progress table to track learning progress
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  project_id TEXT NOT NULL,
  step_id TEXT NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, project_id, step_id)
);

-- Create projects table to store project information
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  difficulty_level TEXT CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
  tags TEXT[],
  is_premium BOOLEAN DEFAULT FALSE,
  thumbnail_url TEXT,
  colab_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create project_steps table to store tutorial steps
CREATE TABLE IF NOT EXISTS public.project_steps (
  id TEXT PRIMARY KEY,
  project_id TEXT REFERENCES public.projects(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  code_cell TEXT,
  step_order INTEGER NOT NULL,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function to handle user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Log the trigger execution
  RAISE LOG 'handle_new_user trigger fired for user: %', NEW.id;
  
  -- Insert into users table with error handling
  BEGIN
    INSERT INTO public.users (id, email, full_name, avatar_url)
    VALUES (
      NEW.id,
      COALESCE(NEW.email, ''),
      COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
      COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', '')
    )
    ON CONFLICT (id) DO UPDATE SET
      email = EXCLUDED.email,
      full_name = EXCLUDED.full_name,
      avatar_url = EXCLUDED.avatar_url,
      updated_at = NOW();
    
    RAISE LOG 'Successfully inserted/updated user: %', NEW.id;
  EXCEPTION
    WHEN OTHERS THEN
      RAISE LOG 'Error inserting user %: %', NEW.id, SQLERRM;
      -- Continue execution, don't fail the auth process
  END;
  
  -- Create default user profile with error handling
  BEGIN
    INSERT INTO public.user_profiles (id, skill_level)
    VALUES (NEW.id, 'beginner')
    ON CONFLICT (id) DO UPDATE SET
      skill_level = COALESCE(EXCLUDED.skill_level, user_profiles.skill_level),
      updated_at = NOW();
    
    RAISE LOG 'Successfully created user profile for: %', NEW.id;
  EXCEPTION
    WHEN OTHERS THEN
      RAISE LOG 'Error inserting user profile for %: %', NEW.id, SQLERRM;
      -- Continue execution, don't fail the auth process
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to automatically create user record when auth user is created
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add updated_at triggers
DROP TRIGGER IF EXISTS update_users_updated_at ON public.users;
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON public.users
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_progress_updated_at ON public.user_progress;
CREATE TRIGGER update_user_progress_updated_at
  BEFORE UPDATE ON public.user_progress
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_projects_updated_at ON public.projects;
CREATE TRIGGER update_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_project_steps_updated_at ON public.project_steps;
CREATE TRIGGER update_project_steps_updated_at
  BEFORE UPDATE ON public.project_steps
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for tables (drop first if exists to avoid conflicts)
DO $$
BEGIN
    -- Remove tables from publication if they exist
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE users;
    EXCEPTION
        WHEN undefined_table THEN NULL;
        WHEN undefined_object THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE user_profiles;
    EXCEPTION
        WHEN undefined_table THEN NULL;
        WHEN undefined_object THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE user_progress;
    EXCEPTION
        WHEN undefined_table THEN NULL;
        WHEN undefined_object THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE projects;
    EXCEPTION
        WHEN undefined_table THEN NULL;
        WHEN undefined_object THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE project_steps;
    EXCEPTION
        WHEN undefined_table THEN NULL;
        WHEN undefined_object THEN NULL;
    END;
END $$;

-- Now add tables to publication
alter publication supabase_realtime add table users;
alter publication supabase_realtime add table user_profiles;
alter publication supabase_realtime add table user_progress;
alter publication supabase_realtime add table projects;
alter publication supabase_realtime add table project_steps;

-- Insert sample projects
INSERT INTO public.projects (id, title, description, difficulty_level, tags, is_premium, thumbnail_url, colab_url) VALUES
('lstm-stock-predictor', 'LSTM Stock Price Predictor', 'Learn to build a Long Short-Term Memory neural network to predict stock prices using historical data and technical indicators.', 'intermediate', ARRAY['LSTM', 'TensorFlow', 'Stock Market', 'Time Series'], false, 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80', 'https://colab.research.google.com/drive/example-lstm'),
('linear-regression-basics', 'Linear Regression from Scratch', 'Build a linear regression model from scratch using NumPy and understand the mathematical foundations behind it.', 'beginner', ARRAY['Linear Regression', 'NumPy', 'Statistics'], false, 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80', 'https://colab.research.google.com/drive/example-linear'),
('neural-networks-deep-dive', 'Neural Networks Deep Dive', 'Advanced tutorial on building neural networks with backpropagation, optimization techniques, and regularization.', 'advanced', ARRAY['Neural Networks', 'Deep Learning', 'PyTorch'], true, 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&q=80', 'https://colab.research.google.com/drive/example-neural');

-- Insert sample project steps for LSTM project
INSERT INTO public.project_steps (id, project_id, title, content, code_cell, step_order, is_premium) VALUES
('lstm-step-1', 'lstm-stock-predictor', 'Data Collection and Preprocessing', 'In this step, we will collect historical stock data and preprocess it for our LSTM model. We will use yfinance to download stock data and pandas for data manipulation.', 'import yfinance as yf\nimport pandas as pd\nimport numpy as np\n\n# Download stock data\nstock_symbol = "AAPL"\ndata = yf.download(stock_symbol, start="2020-01-01", end="2024-01-01")\nprint(data.head())', 1, false),
('lstm-step-2', 'lstm-stock-predictor', 'Feature Engineering', 'Create technical indicators and features that will help our LSTM model make better predictions.', 'from sklearn.preprocessing import MinMaxScaler\n\n# Calculate moving averages\ndata["MA_10"] = data["Close"].rolling(window=10).mean()\ndata["MA_50"] = data["Close"].rolling(window=50).mean()\n\n# Normalize the data\nscaler = MinMaxScaler()\nscaled_data = scaler.fit_transform(data[["Close", "MA_10", "MA_50"]].dropna())', 2, false),
('lstm-step-3', 'lstm-stock-predictor', 'Building the LSTM Model', 'Now we will build our LSTM neural network using TensorFlow and Keras.', 'import tensorflow as tf\nfrom tensorflow.keras.models import Sequential\nfrom tensorflow.keras.layers import LSTM, Dense, Dropout\n\n# Build LSTM model\nmodel = Sequential([\n    LSTM(50, return_sequences=True, input_shape=(60, 3)),\n    Dropout(0.2),\n    LSTM(50, return_sequences=False),\n    Dropout(0.2),\n    Dense(25),\n    Dense(1)\n])\n\nmodel.compile(optimizer="adam", loss="mean_squared_error")', 3, true);