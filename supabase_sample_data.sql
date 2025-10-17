-- Dementia Detection App - Sample Data
-- This script inserts sample data for testing and development

-- =============================================
-- SAMPLE USER PROFILES
-- =============================================

-- Note: In production, users will be created through Supabase Auth
-- These are sample profiles for testing purposes

-- Sample user 1: John Doe
INSERT INTO public.user_profiles (id, email, full_name, phone, address, date_of_birth, gender) VALUES
('11111111-1111-1111-1111-111111111111', 'john.doe@example.com', 'John Doe', '+1234567890', '123 Main St, New York, NY', '1955-03-15', 'male')
ON CONFLICT (id) DO NOTHING;

-- Sample user 2: Jane Smith
INSERT INTO public.user_profiles (id, email, full_name, phone, address, date_of_birth, gender) VALUES
('22222222-2222-2222-2222-222222222222', 'jane.smith@example.com', 'Jane Smith', '+1234567891', '456 Oak Ave, Los Angeles, CA', '1960-07-22', 'female')
ON CONFLICT (id) DO NOTHING;

-- Sample user 3: Robert Johnson
INSERT INTO public.user_profiles (id, email, full_name, phone, address, date_of_birth, gender) VALUES
('33333333-3333-3333-3333-333333333333', 'robert.johnson@example.com', 'Robert Johnson', '+1234567892', '789 Pine St, Chicago, IL', '1948-11-08', 'male')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE ASSESSMENTS
-- =============================================

-- Assessment 1: John Doe's initial assessment
INSERT INTO public.assessments (id, user_id, assessment_type, status, started_at, completed_at) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'initial', 'completed', '2024-01-15 10:00:00+00', '2024-01-15 10:45:00+00')
ON CONFLICT (id) DO NOTHING;

-- Assessment 2: Jane Smith's follow-up assessment
INSERT INTO public.assessments (id, user_id, assessment_type, status, started_at, completed_at) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'follow_up', 'completed', '2024-01-20 14:30:00+00', '2024-01-20 15:15:00+00')
ON CONFLICT (id) DO NOTHING;

-- Assessment 3: Robert Johnson's cognitive assessment
INSERT INTO public.assessments (id, user_id, assessment_type, status, started_at, completed_at) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', '33333333-3333-3333-3333-333333333333', 'cognitive', 'completed', '2024-01-25 09:15:00+00', '2024-01-25 10:00:00+00')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE PERSONAL INFORMATION
-- =============================================

-- John Doe's personal info
INSERT INTO public.personal_information (assessment_id, name, age, gender, phone, email, address) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'John Doe', 69, 'male', '+1234567890', 'john.doe@example.com', '123 Main St, New York, NY')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's personal info
INSERT INTO public.personal_information (assessment_id, name, age, gender, phone, email, address) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Jane Smith', 64, 'female', '+1234567891', 'jane.smith@example.com', '456 Oak Ave, Los Angeles, CA')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's personal info
INSERT INTO public.personal_information (assessment_id, name, age, gender, phone, email, address) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Robert Johnson', 76, 'male', '+1234567892', 'robert.johnson@example.com', '789 Pine St, Chicago, IL')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE MEDICAL HISTORY
-- =============================================

-- John Doe's medical history
INSERT INTO public.medical_history (assessment_id, conditions, medications, family_history, symptoms) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
 ARRAY['Hypertension', 'Diabetes'], 
 'Metformin 500mg daily, Lisinopril 10mg daily', 
 'parent', 
 'Occasional memory lapses, difficulty finding words')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's medical history
INSERT INTO public.medical_history (assessment_id, conditions, medications, family_history, symptoms) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 
 ARRAY['Depression'], 
 'Sertraline 50mg daily', 
 'sibling', 
 'Mild forgetfulness, trouble concentrating')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's medical history
INSERT INTO public.medical_history (assessment_id, conditions, medications, family_history, symptoms) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', 
 ARRAY['Heart Disease', 'Stroke'], 
 'Aspirin 81mg daily, Atorvastatin 20mg daily', 
 'multiple', 
 'Significant memory problems, confusion, difficulty with daily tasks')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE LIFESTYLE DATA
-- =============================================

-- John Doe's lifestyle
INSERT INTO public.lifestyle_data (assessment_id, exercise_frequency, diet_quality, sleep_quality, stress_level, social_activity) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '3-4x', 'good', 'fair', 'moderate', 'active')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's lifestyle
INSERT INTO public.lifestyle_data (assessment_id, exercise_frequency, diet_quality, sleep_quality, stress_level, social_activity) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '1-2x', 'excellent', 'good', 'low', 'very-active')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's lifestyle
INSERT INTO public.lifestyle_data (assessment_id, exercise_frequency, diet_quality, sleep_quality, stress_level, social_activity) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'rarely', 'poor', 'poor', 'high', 'low')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE COGNITIVE TEST SESSIONS
-- =============================================

-- John Doe's memory test
INSERT INTO public.cognitive_test_sessions (id, assessment_id, test_type, test_name, started_at, completed_at, total_questions, total_score, percentage_score, status) VALUES
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'memory', 'Memory Test', '2024-01-15 10:15:00+00', '2024-01-15 10:25:00+00', 3, 75.0, 75.0, 'completed')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's attention test
INSERT INTO public.cognitive_test_sessions (id, assessment_id, test_type, test_name, started_at, completed_at, total_questions, total_score, percentage_score, status) VALUES
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'attention', 'Attention Test', '2024-01-20 14:45:00+00', '2024-01-20 14:55:00+00', 2, 85.0, 85.0, 'completed')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's executive function test
INSERT INTO public.cognitive_test_sessions (id, assessment_id, test_type, test_name, started_at, completed_at, total_questions, total_score, percentage_score, status) VALUES
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'executive', 'Executive Function Test', '2024-01-25 09:30:00+00', '2024-01-25 09:45:00+00', 2, 45.0, 45.0, 'completed')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE COGNITIVE TEST QUESTIONS
-- =============================================

-- John Doe's memory test questions
INSERT INTO public.cognitive_test_questions (session_id, question_number, question_type, question_text, correct_answer, user_answer, is_correct, time_taken_seconds, score) VALUES
('dddddddd-dddd-dddd-dddd-dddddddddddd', 1, 'recall', 'Remember these words: Apple, Car, Book, Tree, Ocean', 'Apple, Car, Book, Tree, Ocean', 'Apple, Car, Book, Tree', false, 45, 80.0),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 2, 'sequence', 'Repeat this sequence: 3-7-1-9-4', '3-7-1-9-4', '3-7-1-9-4', true, 20, 100.0),
('dddddddd-dddd-dddd-dddd-dddddddddddd', 3, 'delayed', 'Recall the words from earlier', 'Apple, Car, Book, Tree, Ocean', 'Apple, Car, Book', false, 60, 60.0)
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE SPEECH ANALYSIS SESSIONS
-- =============================================

-- John Doe's speech analysis
INSERT INTO public.speech_analysis_sessions (id, assessment_id, language_code, recording_duration_seconds, transcription, started_at, completed_at, status) VALUES
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'en', 120, 'Hello, my name is John. I am 69 years old and I live in New York. I have been experiencing some memory problems lately. Sometimes I forget where I put my keys or I cannot remember what I had for breakfast.', '2024-01-15 10:30:00+00', '2024-01-15 10:35:00+00', 'completed')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's speech analysis
INSERT INTO public.speech_analysis_sessions (id, assessment_id, language_code, recording_duration_seconds, transcription, started_at, completed_at, status) VALUES
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'en', 90, 'Hi, I am Jane Smith. I am 64 years old and I work as a teacher. I have noticed some mild forgetfulness recently, but I am still able to function well in my daily life.', '2024-01-20 15:00:00+00', '2024-01-20 15:02:00+00', 'completed')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE SPEECH ANALYSIS METRICS
-- =============================================

-- John Doe's speech metrics
INSERT INTO public.speech_analysis_metrics (session_id, metric_name, score, description) VALUES
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'fluency', 70.0, 'Some hesitations and repetitions noted'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'vocabulary', 75.0, 'Appropriate word choice with minor limitations'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'grammar', 80.0, 'Generally correct grammar with minor errors'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'coherence', 65.0, 'Some difficulty maintaining topic coherence'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'memory', 60.0, 'Multiple references to memory difficulties'),
('gggggggg-gggg-gggg-gggg-gggggggggggg', 'emotional', 55.0, 'Shows concern about cognitive changes')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's speech metrics
INSERT INTO public.speech_analysis_metrics (session_id, metric_name, score, description) VALUES
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'fluency', 85.0, 'Good speech fluency with minimal hesitations'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'vocabulary', 90.0, 'Rich vocabulary and appropriate word choice'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'grammar', 92.0, 'Excellent grammar and sentence structure'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'coherence', 88.0, 'Good topic coherence and logical flow'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'memory', 75.0, 'Some minor memory references but overall good'),
('hhhhhhhh-hhhh-hhhh-hhhh-hhhhhhhhhhhh', 'emotional', 80.0, 'Positive outlook with mild concern')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE AI PREDICTIONS
-- =============================================

-- John Doe's AI prediction
INSERT INTO public.ai_predictions (assessment_id, model_version, risk_score, risk_level, confidence_score, features_used, prediction_data) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '1.0', 65.5, 'moderate', 78.2, 12, 
 '{"risk_score": 65.5, "risk_level": "moderate", "confidence": 78.2, "features_used": 12, "timestamp": "2024-01-15T10:45:00Z"}')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's AI prediction
INSERT INTO public.ai_predictions (assessment_id, model_version, risk_score, risk_level, confidence_score, features_used, prediction_data) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '1.0', 35.2, 'low', 85.1, 10, 
 '{"risk_score": 35.2, "risk_level": "low", "confidence": 85.1, "features_used": 10, "timestamp": "2024-01-20T15:15:00Z"}')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's AI prediction
INSERT INTO public.ai_predictions (assessment_id, model_version, risk_score, risk_level, confidence_score, features_used, prediction_data) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', '1.0', 82.7, 'high', 91.3, 15, 
 '{"risk_score": 82.7, "risk_level": "high", "confidence": 91.3, "features_used": 15, "timestamp": "2024-01-25T10:00:00Z"}')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE ASSESSMENT RESULTS
-- =============================================

-- John Doe's assessment results
INSERT INTO public.assessment_results (assessment_id, overall_risk_score, overall_risk_level, cognitive_score, speech_score, recommendations, report_generated) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 65.5, 'moderate', 75.0, 67.5, 
 '[{"type": "lifestyle", "title": "Increase Physical Activity", "description": "Consider adding more regular exercise to your routine"}, {"type": "medical", "title": "Monitor Blood Sugar", "description": "Continue managing diabetes with regular checkups"}]', 
 true)
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's assessment results
INSERT INTO public.assessment_results (assessment_id, overall_risk_score, overall_risk_level, cognitive_score, speech_score, recommendations, report_generated) VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 35.2, 'low', 85.0, 85.0, 
 '[{"type": "lifestyle", "title": "Maintain Current Lifestyle", "description": "Continue your healthy habits and regular mental stimulation"}]', 
 true)
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's assessment results
INSERT INTO public.assessment_results (assessment_id, overall_risk_score, overall_risk_level, cognitive_score, speech_score, recommendations, report_generated) VALUES
('cccccccc-cccc-cccc-cccc-cccccccccccc', 82.7, 'high', 45.0, 60.0, 
 '[{"type": "urgent", "title": "Immediate Medical Consultation", "description": "Schedule an appointment with a neurologist for comprehensive evaluation"}, {"type": "medical", "title": "Regular Monitoring", "description": "Consider regular cognitive assessments and medical follow-ups"}]', 
 true)
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- SAMPLE USER RECOMMENDATIONS
-- =============================================

-- John Doe's recommendations
INSERT INTO public.user_recommendations (user_id, assessment_id, recommendation_type, title, description, priority) VALUES
('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'lifestyle', 'Increase Physical Activity', 'Aim for at least 30 minutes of moderate exercise most days of the week', 'normal'),
('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'medical', 'Monitor Blood Sugar', 'Continue regular diabetes management and blood sugar monitoring', 'normal'),
('11111111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'cognitive', 'Memory Exercises', 'Engage in memory training exercises and brain games', 'normal')
ON CONFLICT (id) DO NOTHING;

-- Jane Smith's recommendations
INSERT INTO public.user_recommendations (user_id, assessment_id, recommendation_type, title, description, priority) VALUES
('22222222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'lifestyle', 'Maintain Healthy Habits', 'Continue your current healthy lifestyle and regular mental stimulation', 'low')
ON CONFLICT (id) DO NOTHING;

-- Robert Johnson's recommendations
INSERT INTO public.user_recommendations (user_id, assessment_id, recommendation_type, title, description, priority) VALUES
('33333333-3333-3333-3333-333333333333', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'urgent', 'Immediate Medical Consultation', 'Schedule an appointment with a neurologist for comprehensive evaluation', 'urgent'),
('33333333-3333-3333-3333-333333333333', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'medical', 'Regular Monitoring', 'Consider regular cognitive assessments and medical follow-ups', 'high'),
('33333333-3333-3333-3333-333333333333', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'lifestyle', 'Lifestyle Modifications', 'Improve diet, increase physical activity, and ensure adequate sleep', 'high')
ON CONFLICT (id) DO NOTHING;

-- =============================================
-- VERIFICATION QUERIES
-- =============================================

-- Check if sample data was inserted correctly
SELECT 'User Profiles' as table_name, COUNT(*) as record_count FROM public.user_profiles
UNION ALL
SELECT 'Assessments', COUNT(*) FROM public.assessments
UNION ALL
SELECT 'Personal Information', COUNT(*) FROM public.personal_information
UNION ALL
SELECT 'Medical History', COUNT(*) FROM public.medical_history
UNION ALL
SELECT 'Lifestyle Data', COUNT(*) FROM public.lifestyle_data
UNION ALL
SELECT 'Cognitive Test Sessions', COUNT(*) FROM public.cognitive_test_sessions
UNION ALL
SELECT 'Speech Analysis Sessions', COUNT(*) FROM public.speech_analysis_sessions
UNION ALL
SELECT 'AI Predictions', COUNT(*) FROM public.ai_predictions
UNION ALL
SELECT 'Assessment Results', COUNT(*) FROM public.assessment_results
UNION ALL
SELECT 'User Recommendations', COUNT(*) FROM public.user_recommendations;

-- Test the complete assessments view with sample data
SELECT 
    assessment_id,
    name,
    age,
    risk_level,
    overall_risk_score
FROM public.complete_assessments
ORDER BY overall_risk_score DESC;

-- Test the user dashboard view
SELECT 
    full_name,
    total_assessments,
    completed_assessments,
    latest_risk_level,
    average_risk_score
FROM public.user_dashboard
ORDER BY average_risk_score DESC;
