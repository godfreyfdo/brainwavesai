-- Dementia Detection App - Supabase Setup Script
-- This script provides easy setup commands for the database

-- =============================================
-- QUICK SETUP COMMANDS
-- =============================================

-- 1. Run the main schema
-- Execute: supabase_schema.sql

-- 2. Verify tables were created
SELECT table_name, table_type 
FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- 3. Check RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND rowsecurity = true;

-- 4. Verify policies are created
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- =============================================
-- SAMPLE DATA INSERTION
-- =============================================

-- Insert sample system configuration (if not already inserted)
INSERT INTO public.system_config (config_key, config_value, description) VALUES
('app_version', '1.0.0', 'Current application version'),
('ai_model_version', '1.0', 'Current AI model version'),
('max_assessments_per_user', '10', 'Maximum assessments per user per month'),
('assessment_timeout_minutes', '60', 'Assessment session timeout in minutes'),
('enable_speech_analysis', 'true', 'Enable speech analysis feature'),
('enable_cognitive_tests', 'true', 'Enable cognitive tests feature'),
('data_retention_days', '365', 'Data retention period in days'),
('privacy_mode', 'strict', 'Privacy protection level')
ON CONFLICT (config_key) DO NOTHING;

-- =============================================
-- USEFUL QUERIES FOR TESTING
-- =============================================

-- Check user profiles
SELECT * FROM public.user_profiles LIMIT 5;

-- Check assessments
SELECT * FROM public.assessments LIMIT 5;

-- Check system configuration
SELECT * FROM public.system_config;

-- Test the complete assessments view
SELECT * FROM public.complete_assessments LIMIT 5;

-- Test the user dashboard view
SELECT * FROM public.user_dashboard LIMIT 5;

-- =============================================
-- CLEANUP COMMANDS (USE WITH CAUTION)
-- =============================================

-- WARNING: These commands will delete all data!
-- Uncomment only if you need to reset the database

-- DROP SCHEMA public CASCADE;
-- CREATE SCHEMA public;
-- GRANT ALL ON SCHEMA public TO postgres;
-- GRANT ALL ON SCHEMA public TO public;
