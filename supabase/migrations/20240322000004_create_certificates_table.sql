-- Create certificates table to track user certifications
CREATE TABLE IF NOT EXISTS public.user_certificates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
    project_id TEXT NOT NULL,
    project_title TEXT NOT NULL,
    difficulty TEXT NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
    completion_percentage INTEGER NOT NULL DEFAULT 100,
    certificate_data JSONB,
    issued_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_certificates_user_id ON public.user_certificates(user_id);
CREATE INDEX IF NOT EXISTS idx_user_certificates_project_id ON public.user_certificates(project_id);
CREATE INDEX IF NOT EXISTS idx_user_certificates_issued_at ON public.user_certificates(issued_at);

-- Create unique constraint to prevent duplicate certificates for same project
CREATE UNIQUE INDEX IF NOT EXISTS idx_user_certificates_unique ON public.user_certificates(user_id, project_id);

-- Enable RLS (Row Level Security)
ALTER TABLE public.user_certificates ENABLE ROW LEVEL SECURITY;

-- Create policies for RLS
DROP POLICY IF EXISTS "Users can view their own certificates" ON public.user_certificates;
CREATE POLICY "Users can view their own certificates"
    ON public.user_certificates FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can insert their own certificates" ON public.user_certificates;
CREATE POLICY "Users can insert their own certificates"
    ON public.user_certificates FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own certificates" ON public.user_certificates;
CREATE POLICY "Users can update their own certificates"
    ON public.user_certificates FOR UPDATE
    USING (auth.uid() = user_id);

-- Enable realtime for certificates
ALTER PUBLICATION supabase_realtime ADD TABLE public.user_certificates;

-- Create function to get certificate statistics
CREATE OR REPLACE FUNCTION get_certificate_stats()
RETURNS TABLE (
    total_certificates BIGINT,
    certificates_by_difficulty JSONB,
    recent_certificates BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_certificates,
        jsonb_object_agg(
            difficulty, 
            count
        ) as certificates_by_difficulty,
        COUNT(*) FILTER (WHERE issued_at >= NOW() - INTERVAL '30 days') as recent_certificates
    FROM (
        SELECT 
            difficulty,
            COUNT(*) as count
        FROM public.user_certificates 
        GROUP BY difficulty
    ) difficulty_counts;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Grant necessary permissions
GRANT SELECT, INSERT, UPDATE ON public.user_certificates TO authenticated;
GRANT EXECUTE ON FUNCTION get_certificate_stats() TO authenticated;
