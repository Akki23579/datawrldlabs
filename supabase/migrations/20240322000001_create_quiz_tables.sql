-- Create quiz_attempts table to track user quiz attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    module_id TEXT NOT NULL,
    module_name TEXT NOT NULL,
    score INTEGER NOT NULL CHECK (score >= 0 AND score <= 100),
    total_questions INTEGER NOT NULL CHECK (total_questions > 0),
    correct_answers INTEGER NOT NULL CHECK (correct_answers >= 0),
    time_spent INTEGER NOT NULL CHECK (time_spent >= 0), -- in minutes
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_achievements table to track user achievements
CREATE TABLE IF NOT EXISTS public.user_achievements (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    achievement_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    progress INTEGER DEFAULT 0,
    max_progress INTEGER NOT NULL,
    unlocked_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Create user_skill_levels table to track skill proficiency
CREATE TABLE IF NOT EXISTS public.user_skill_levels (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
    skill_name TEXT NOT NULL,
    proficiency_level INTEGER DEFAULT 0 CHECK (proficiency_level >= 0 AND proficiency_level <= 100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, skill_name)
);

-- Create user_quiz_stats table to track overall quiz statistics
CREATE TABLE IF NOT EXISTS public.user_quiz_stats (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
    total_quizzes_taken INTEGER DEFAULT 0,
    average_score INTEGER DEFAULT 0 CHECK (average_score >= 0 AND average_score <= 100),
    best_score INTEGER DEFAULT 0 CHECK (best_score >= 0 AND best_score <= 100),
    total_time_spent INTEGER DEFAULT 0, -- in minutes
    streak_days INTEGER DEFAULT 0,
    last_quiz_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function to initialize user quiz data
CREATE OR REPLACE FUNCTION public.initialize_user_quiz_data(user_uuid UUID)
RETURNS VOID AS $$
BEGIN
    -- Initialize quiz stats with zero values
    INSERT INTO public.user_quiz_stats (user_id, total_quizzes_taken, average_score, best_score, total_time_spent, streak_days)
    VALUES (user_uuid, 0, 0, 0, 0, 0)
    ON CONFLICT (user_id) DO NOTHING;

    -- Initialize default skill levels with 0%
    INSERT INTO public.user_skill_levels (user_id, skill_name, proficiency_level) VALUES
    (user_uuid, 'Statistics', 0),
    (user_uuid, 'Data Visualization', 0),
    (user_uuid, 'Machine Learning', 0),
    (user_uuid, 'Deep Learning', 0),
    (user_uuid, 'Python Programming', 0)
    ON CONFLICT (user_id, skill_name) DO NOTHING;

    -- Initialize default achievements
    INSERT INTO public.user_achievements (user_id, achievement_id, title, description, progress, max_progress) VALUES
    (user_uuid, 'first-quiz', 'First Steps', 'Complete your first quiz', 0, 1),
    (user_uuid, 'perfect-score', 'Perfectionist', 'Score 100% on any quiz', 0, 1),
    (user_uuid, 'quiz-streak', 'On Fire!', 'Complete quizzes for 7 consecutive days', 0, 7),
    (user_uuid, 'module-master', 'Module Master', 'Complete all quizzes in 3 different modules', 0, 3),
    (user_uuid, 'high-scorer', 'High Achiever', 'Maintain an average score above 85%', 0, 85)
    ON CONFLICT (user_id, achievement_id) DO NOTHING;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update the handle_new_user function to initialize quiz data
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
  
  -- Initialize quiz data with error handling
  BEGIN
    PERFORM public.initialize_user_quiz_data(NEW.id);
    RAISE LOG 'Successfully initialized quiz data for: %', NEW.id;
  EXCEPTION
    WHEN OTHERS THEN
      RAISE LOG 'Error initializing quiz data for %: %', NEW.id, SQLERRM;
      -- Continue execution, don't fail the auth process
  END;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to update quiz statistics after a quiz attempt
CREATE OR REPLACE FUNCTION public.update_quiz_stats_after_attempt()
RETURNS TRIGGER AS $$
DECLARE
    new_average INTEGER;
    new_best INTEGER;
    total_time INTEGER;
    total_attempts INTEGER;
    current_streak INTEGER;
BEGIN
    -- Calculate new statistics
    SELECT
        ROUND(AVG(score))::INTEGER,
        MAX(score),
        SUM(time_spent),
        COUNT(*)
    INTO new_average, new_best, total_time, total_attempts
    FROM public.quiz_attempts
    WHERE user_id = NEW.user_id;

    -- Calculate streak (simplified - consecutive days with quizzes)
    SELECT COUNT(DISTINCT DATE(completed_at))
    INTO current_streak
    FROM public.quiz_attempts
    WHERE user_id = NEW.user_id
    AND completed_at >= NOW() - INTERVAL '7 days';

    -- Update user quiz stats
    UPDATE public.user_quiz_stats
    SET
        total_quizzes_taken = total_attempts,
        average_score = new_average,
        best_score = new_best,
        total_time_spent = total_time,
        streak_days = current_streak,
        last_quiz_date = DATE(NEW.completed_at),
        updated_at = NOW()
    WHERE user_id = NEW.user_id;

    -- Update achievements
    -- First quiz achievement
    UPDATE public.user_achievements
    SET progress = 1, unlocked_at = CASE WHEN unlocked_at IS NULL THEN NOW() ELSE unlocked_at END
    WHERE user_id = NEW.user_id AND achievement_id = 'first-quiz' AND progress = 0;

    -- Perfect score achievement
    IF NEW.score = 100 THEN
        UPDATE public.user_achievements
        SET progress = 1, unlocked_at = CASE WHEN unlocked_at IS NULL THEN NOW() ELSE unlocked_at END
        WHERE user_id = NEW.user_id AND achievement_id = 'perfect-score' AND progress = 0;
    END IF;

    -- Streak achievement
    UPDATE public.user_achievements
    SET
        progress = current_streak,
        unlocked_at = CASE WHEN current_streak >= 7 AND unlocked_at IS NULL THEN NOW() ELSE unlocked_at END
    WHERE user_id = NEW.user_id AND achievement_id = 'quiz-streak';

    -- High scorer achievement
    UPDATE public.user_achievements
    SET
        progress = new_average,
        unlocked_at = CASE WHEN new_average >= 85 AND unlocked_at IS NULL THEN NOW() ELSE unlocked_at END
    WHERE user_id = NEW.user_id AND achievement_id = 'high-scorer';

    -- Module master achievement (count unique modules)
    UPDATE public.user_achievements
    SET
        progress = (
            SELECT COUNT(DISTINCT module_id)
            FROM public.quiz_attempts
            WHERE user_id = NEW.user_id
        ),
        unlocked_at = CASE
            WHEN (
                SELECT COUNT(DISTINCT module_id)
                FROM public.quiz_attempts
                WHERE user_id = NEW.user_id
            ) >= 3 AND unlocked_at IS NULL THEN NOW()
            ELSE unlocked_at
        END
    WHERE user_id = NEW.user_id AND achievement_id = 'module-master';

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create update_updated_at_column function if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update stats after quiz attempt
DROP TRIGGER IF EXISTS update_quiz_stats_trigger ON public.quiz_attempts;
CREATE TRIGGER update_quiz_stats_trigger
AFTER INSERT ON public.quiz_attempts
FOR EACH ROW EXECUTE FUNCTION public.update_quiz_stats_after_attempt();

-- Add updated_at triggers
DROP TRIGGER IF EXISTS update_quiz_attempts_updated_at ON public.quiz_attempts;
CREATE TRIGGER update_quiz_attempts_updated_at
BEFORE UPDATE ON public.quiz_attempts
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_achievements_updated_at ON public.user_achievements;
CREATE TRIGGER update_user_achievements_updated_at
BEFORE UPDATE ON public.user_achievements
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_skill_levels_updated_at ON public.user_skill_levels;
CREATE TRIGGER update_user_skill_levels_updated_at
BEFORE UPDATE ON public.user_skill_levels
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

DROP TRIGGER IF EXISTS update_user_quiz_stats_updated_at ON public.user_quiz_stats;
CREATE TRIGGER update_user_quiz_stats_updated_at
BEFORE UPDATE ON public.user_quiz_stats
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime for quiz tables (drop first to avoid conflicts)
DO $$
BEGIN
    -- Remove tables from publication if they exist
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE quiz_attempts;
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE user_achievements;
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE user_skill_levels;
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
    
    BEGIN
        ALTER PUBLICATION supabase_realtime DROP TABLE user_quiz_stats;
    EXCEPTION
        WHEN OTHERS THEN NULL;
    END;
END
$$;

-- Add tables to realtime publication
alter publication supabase_realtime add table quiz_attempts;
alter publication supabase_realtime add table user_achievements;
alter publication supabase_realtime add table user_skill_levels;
alter publication supabase_realtime add table user_quiz_stats;