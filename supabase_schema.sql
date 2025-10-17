-- Dementia Detection App - Supabase Database Schema
-- This script creates all necessary tables for the dementia detection application

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================
-- USER MANAGEMENT TABLES
-- =============================================

-- User profiles table (extends Supabase auth.users)
CREATE TABLE public.user_profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    phone TEXT,
    address TEXT,
    date_of_birth DATE,
    gender TEXT CHECK (gender IN ('male', 'female', 'other')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- ASSESSMENT TABLES
-- =============================================

-- Main assessments table
CREATE TABLE public.assessments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    assessment_type TEXT NOT NULL CHECK (assessment_type IN ('initial', 'follow_up', 'cognitive', 'speech')),
    status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'cancelled')),
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Personal information from assessments
CREATE TABLE public.personal_information (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    age INTEGER NOT NULL CHECK (age > 0 AND age < 150),
    gender TEXT NOT NULL CHECK (gender IN ('male', 'female', 'other')),
    phone TEXT,
    email TEXT,
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Medical history data
CREATE TABLE public.medical_history (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    conditions TEXT[] DEFAULT '{}', -- Array of medical conditions
    medications TEXT,
    family_history TEXT CHECK (family_history IN ('none', 'parent', 'sibling', 'grandparent', 'multiple')),
    symptoms TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Lifestyle information
CREATE TABLE public.lifestyle_data (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    exercise_frequency TEXT CHECK (exercise_frequency IN ('daily', '3-4x', '1-2x', 'rarely', 'never')),
    diet_quality TEXT CHECK (diet_quality IN ('excellent', 'good', 'fair', 'poor')),
    sleep_quality TEXT CHECK (sleep_quality IN ('excellent', 'good', 'fair', 'poor')),
    stress_level TEXT CHECK (stress_level IN ('low', 'moderate', 'high', 'very-high')),
    social_activity TEXT CHECK (social_activity IN ('very-active', 'active', 'moderate', 'low', 'isolated')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- COGNITIVE TEST TABLES
-- =============================================

-- Cognitive test sessions
CREATE TABLE public.cognitive_test_sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    test_type TEXT NOT NULL CHECK (test_type IN ('memory', 'attention', 'language', 'executive')),
    test_name TEXT NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    total_questions INTEGER NOT NULL,
    total_score DECIMAL(5,2),
    percentage_score DECIMAL(5,2),
    status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Individual test questions and answers
CREATE TABLE public.cognitive_test_questions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id UUID REFERENCES public.cognitive_test_sessions(id) ON DELETE CASCADE NOT NULL,
    question_number INTEGER NOT NULL,
    question_type TEXT NOT NULL,
    question_text TEXT NOT NULL,
    correct_answer TEXT,
    user_answer TEXT,
    is_correct BOOLEAN,
    time_taken_seconds INTEGER,
    score DECIMAL(5,2),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- SPEECH ANALYSIS TABLES
-- =============================================

-- Speech analysis sessions
CREATE TABLE public.speech_analysis_sessions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    language_code TEXT DEFAULT 'en',
    recording_duration_seconds INTEGER,
    transcription TEXT,
    audio_file_url TEXT, -- URL to stored audio file
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE,
    status TEXT DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'failed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Speech analysis metrics
CREATE TABLE public.speech_analysis_metrics (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    session_id UUID REFERENCES public.speech_analysis_sessions(id) ON DELETE CASCADE NOT NULL,
    metric_name TEXT NOT NULL CHECK (metric_name IN ('fluency', 'vocabulary', 'grammar', 'coherence', 'memory', 'emotional')),
    score DECIMAL(5,2) NOT NULL CHECK (score >= 0 AND score <= 100),
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- AI PREDICTION TABLES
-- =============================================

-- AI predictions and risk assessments
CREATE TABLE public.ai_predictions (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    model_version TEXT DEFAULT '1.0',
    risk_score DECIMAL(5,2) NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
    risk_level TEXT NOT NULL CHECK (risk_level IN ('low', 'moderate', 'high')),
    confidence_score DECIMAL(5,2) CHECK (confidence_score >= 0 AND confidence_score <= 100),
    features_used INTEGER,
    prediction_data JSONB, -- Store the full prediction response
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Feature importance tracking
CREATE TABLE public.feature_importance (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    prediction_id UUID REFERENCES public.ai_predictions(id) ON DELETE CASCADE NOT NULL,
    feature_name TEXT NOT NULL,
    importance_score DECIMAL(8,4),
    feature_value DECIMAL(8,4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- RESULTS AND RECOMMENDATIONS
-- =============================================

-- Assessment results summary
CREATE TABLE public.assessment_results (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    overall_risk_score DECIMAL(5,2) NOT NULL,
    overall_risk_level TEXT NOT NULL CHECK (overall_risk_level IN ('low', 'moderate', 'high')),
    cognitive_score DECIMAL(5,2),
    speech_score DECIMAL(5,2),
    recommendations JSONB, -- Array of recommendation objects
    report_generated BOOLEAN DEFAULT FALSE,
    report_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User recommendations and follow-ups
CREATE TABLE public.user_recommendations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE NOT NULL,
    recommendation_type TEXT NOT NULL CHECK (recommendation_type IN ('lifestyle', 'medical', 'cognitive', 'urgent')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    is_completed BOOLEAN DEFAULT FALSE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- AUDIT AND TRACKING TABLES
-- =============================================

-- User activity tracking
CREATE TABLE public.user_activity (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE NOT NULL,
    activity_type TEXT NOT NULL,
    activity_data JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- System configuration and feature flags
CREATE TABLE public.system_config (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    config_key TEXT UNIQUE NOT NULL,
    config_value TEXT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================
-- INDEXES FOR PERFORMANCE
-- =============================================

-- User profiles indexes
CREATE INDEX idx_user_profiles_email ON public.user_profiles(email);
CREATE INDEX idx_user_profiles_created_at ON public.user_profiles(created_at);

-- Assessment indexes
CREATE INDEX idx_assessments_user_id ON public.assessments(user_id);
CREATE INDEX idx_assessments_type ON public.assessments(assessment_type);
CREATE INDEX idx_assessments_status ON public.assessments(status);
CREATE INDEX idx_assessments_created_at ON public.assessments(created_at);

-- Cognitive test indexes
CREATE INDEX idx_cognitive_sessions_assessment_id ON public.cognitive_test_sessions(assessment_id);
CREATE INDEX idx_cognitive_sessions_test_type ON public.cognitive_test_sessions(test_type);
CREATE INDEX idx_cognitive_questions_session_id ON public.cognitive_test_questions(session_id);

-- Speech analysis indexes
CREATE INDEX idx_speech_sessions_assessment_id ON public.speech_analysis_sessions(assessment_id);
CREATE INDEX idx_speech_metrics_session_id ON public.speech_analysis_metrics(session_id);

-- AI prediction indexes
CREATE INDEX idx_ai_predictions_assessment_id ON public.ai_predictions(assessment_id);
CREATE INDEX idx_ai_predictions_risk_level ON public.ai_predictions(risk_level);
CREATE INDEX idx_ai_predictions_created_at ON public.ai_predictions(created_at);

-- Results indexes
CREATE INDEX idx_assessment_results_assessment_id ON public.assessment_results(assessment_id);
CREATE INDEX idx_user_recommendations_user_id ON public.user_recommendations(user_id);
CREATE INDEX idx_user_recommendations_priority ON public.user_recommendations(priority);

-- Activity tracking indexes
CREATE INDEX idx_user_activity_user_id ON public.user_activity(user_id);
CREATE INDEX idx_user_activity_type ON public.user_activity(activity_type);
CREATE INDEX idx_user_activity_created_at ON public.user_activity(created_at);

-- =============================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.personal_information ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medical_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lifestyle_data ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cognitive_test_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cognitive_test_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.speech_analysis_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.speech_analysis_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_predictions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.feature_importance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_activity ENABLE ROW LEVEL SECURITY;

-- User profiles policies
CREATE POLICY "Users can view own profile" ON public.user_profiles
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.user_profiles
    FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON public.user_profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

-- Assessments policies
CREATE POLICY "Users can view own assessments" ON public.assessments
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own assessments" ON public.assessments
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own assessments" ON public.assessments
    FOR UPDATE USING (auth.uid() = user_id);

-- Personal information policies
CREATE POLICY "Users can view own personal info" ON public.personal_information
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = personal_information.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own personal info" ON public.personal_information
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = personal_information.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- Medical history policies
CREATE POLICY "Users can view own medical history" ON public.medical_history
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = medical_history.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own medical history" ON public.medical_history
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = medical_history.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- Lifestyle data policies
CREATE POLICY "Users can view own lifestyle data" ON public.lifestyle_data
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = lifestyle_data.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own lifestyle data" ON public.lifestyle_data
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = lifestyle_data.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- Cognitive test policies
CREATE POLICY "Users can view own cognitive tests" ON public.cognitive_test_sessions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = cognitive_test_sessions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own cognitive tests" ON public.cognitive_test_sessions
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = cognitive_test_sessions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- Speech analysis policies
CREATE POLICY "Users can view own speech analysis" ON public.speech_analysis_sessions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = speech_analysis_sessions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own speech analysis" ON public.speech_analysis_sessions
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = speech_analysis_sessions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- AI predictions policies
CREATE POLICY "Users can view own predictions" ON public.ai_predictions
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = ai_predictions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own predictions" ON public.ai_predictions
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = ai_predictions.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- Assessment results policies
CREATE POLICY "Users can view own results" ON public.assessment_results
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = assessment_results.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

CREATE POLICY "Users can insert own results" ON public.assessment_results
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessments 
            WHERE assessments.id = assessment_results.assessment_id 
            AND assessments.user_id = auth.uid()
        )
    );

-- User recommendations policies
CREATE POLICY "Users can view own recommendations" ON public.user_recommendations
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own recommendations" ON public.user_recommendations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own recommendations" ON public.user_recommendations
    FOR UPDATE USING (auth.uid() = user_id);

-- User activity policies
CREATE POLICY "Users can view own activity" ON public.user_activity
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own activity" ON public.user_activity
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- =============================================
-- FUNCTIONS AND TRIGGERS
-- =============================================

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON public.user_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_assessments_updated_at BEFORE UPDATE ON public.assessments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_system_config_updated_at BEFORE UPDATE ON public.system_config
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.user_profiles (id, email, full_name)
    VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- =============================================
-- INITIAL DATA
-- =============================================

-- Insert default system configuration
INSERT INTO public.system_config (config_key, config_value, description) VALUES
('app_version', '1.0.0', 'Current application version'),
('ai_model_version', '1.0', 'Current AI model version'),
('max_assessments_per_user', '10', 'Maximum assessments per user per month'),
('assessment_timeout_minutes', '60', 'Assessment session timeout in minutes'),
('enable_speech_analysis', 'true', 'Enable speech analysis feature'),
('enable_cognitive_tests', 'true', 'Enable cognitive tests feature'),
('data_retention_days', '365', 'Data retention period in days'),
('privacy_mode', 'strict', 'Privacy protection level');

-- =============================================
-- VIEWS FOR COMMON QUERIES
-- =============================================

-- Complete assessment view
CREATE VIEW public.complete_assessments AS
SELECT 
    a.id as assessment_id,
    a.user_id,
    a.assessment_type,
    a.status,
    a.started_at,
    a.completed_at,
    p.name,
    p.age,
    p.gender,
    m.conditions,
    m.family_history,
    l.exercise_frequency,
    l.diet_quality,
    l.sleep_quality,
    l.stress_level,
    l.social_activity,
    ai.risk_score,
    ai.risk_level,
    ai.confidence_score,
    ar.overall_risk_score,
    ar.overall_risk_level
FROM public.assessments a
LEFT JOIN public.personal_information p ON a.id = p.assessment_id
LEFT JOIN public.medical_history m ON a.id = m.assessment_id
LEFT JOIN public.lifestyle_data l ON a.id = l.assessment_id
LEFT JOIN public.ai_predictions ai ON a.id = ai.assessment_id
LEFT JOIN public.assessment_results ar ON a.id = ar.assessment_id;

-- User dashboard view
CREATE VIEW public.user_dashboard AS
SELECT 
    up.id as user_id,
    up.email,
    up.full_name,
    COUNT(a.id) as total_assessments,
    COUNT(CASE WHEN a.status = 'completed' THEN 1 END) as completed_assessments,
    MAX(a.completed_at) as last_assessment_date,
    AVG(ai.risk_score) as average_risk_score,
    MAX(ai.risk_level) as latest_risk_level
FROM public.user_profiles up
LEFT JOIN public.assessments a ON up.id = a.user_id
LEFT JOIN public.ai_predictions ai ON a.id = ai.assessment_id
GROUP BY up.id, up.email, up.full_name;

-- =============================================
-- GRANTS AND PERMISSIONS
-- =============================================

-- Grant necessary permissions to authenticated users
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL FUNCTIONS IN SCHEMA public TO authenticated;

-- Grant read access to views
GRANT SELECT ON public.complete_assessments TO authenticated;
GRANT SELECT ON public.user_dashboard TO authenticated;

-- =============================================
-- COMMENTS FOR DOCUMENTATION
-- =============================================

COMMENT ON TABLE public.user_profiles IS 'User profile information extending Supabase auth';
COMMENT ON TABLE public.assessments IS 'Main assessment sessions tracking';
COMMENT ON TABLE public.personal_information IS 'Personal details from assessments';
COMMENT ON TABLE public.medical_history IS 'Medical history and conditions';
COMMENT ON TABLE public.lifestyle_data IS 'Lifestyle and daily activity information';
COMMENT ON TABLE public.cognitive_test_sessions IS 'Cognitive test session tracking';
COMMENT ON TABLE public.cognitive_test_questions IS 'Individual cognitive test questions and answers';
COMMENT ON TABLE public.speech_analysis_sessions IS 'Speech analysis session tracking';
COMMENT ON TABLE public.speech_analysis_metrics IS 'Speech analysis performance metrics';
COMMENT ON TABLE public.ai_predictions IS 'AI model predictions and risk assessments';
COMMENT ON TABLE public.feature_importance IS 'Feature importance for AI predictions';
COMMENT ON TABLE public.assessment_results IS 'Final assessment results and recommendations';
COMMENT ON TABLE public.user_recommendations IS 'Personalized recommendations for users';
COMMENT ON TABLE public.user_activity IS 'User activity and interaction tracking';
COMMENT ON TABLE public.system_config IS 'System configuration and feature flags';
