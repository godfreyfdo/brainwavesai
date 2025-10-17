import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'https://your-project-id.supabase.co'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'your-anon-key-here'

// Validate environment variables
if (!process.env.REACT_APP_SUPABASE_URL) {
  console.warn('REACT_APP_SUPABASE_URL is not set. Using default value.')
}

if (!process.env.REACT_APP_SUPABASE_ANON_KEY) {
  console.warn('REACT_APP_SUPABASE_ANON_KEY is not set. Using default value.')
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
})

// Export configuration for use in other files
export const supabaseConfig = {
  url: supabaseUrl,
  anonKey: supabaseAnonKey
}

// Helper function to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return supabaseUrl !== 'https://your-project-id.supabase.co' && 
         supabaseAnonKey !== 'your-anon-key-here'
}

// Helper function to get current user
export const getCurrentUser = async () => {
  try {
    const { data: { user }, error } = await supabase.auth.getUser()
    if (error) throw error
    return user
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}

// Helper function to check authentication status
export const isAuthenticated = async () => {
  try {
    const { data: { session } } = await supabase.auth.getSession()
    return !!session
  } catch (error) {
    console.error('Error checking authentication:', error)
    return false
  }
}

// Helper function to sign out
export const signOut = async () => {
  try {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
    return true
  } catch (error) {
    console.error('Error signing out:', error)
    return false
  }
}

// Helper function to get user profile
export const getUserProfile = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error getting user profile:', error)
    return null
  }
}

// Helper function to update user profile
export const updateUserProfile = async (userId, updates) => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error updating user profile:', error)
    return null
  }
}

// Helper function to create user profile
export const createUserProfile = async (userData) => {
  try {
    const { data, error } = await supabase
      .from('user_profiles')
      .insert([userData])
      .select()
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error creating user profile:', error)
    return null
  }
}

// Helper function to test database connection
export const testConnection = async () => {
  try {
    const { data, error } = await supabase
      .from('system_config')
      .select('config_key')
      .limit(1)
    
    if (error) throw error
    return { success: true, data }
  } catch (error) {
    console.error('Database connection test failed:', error)
    return { success: false, error }
  }
}

// Helper function to get system configuration
export const getSystemConfig = async (key) => {
  try {
    const { data, error } = await supabase
      .from('system_config')
      .select('*')
      .eq('config_key', key)
      .eq('is_active', true)
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error getting system config:', error)
    return null
  }
}

// Helper function to log user activity
export const logActivity = async (userId, activityType, activityData = {}) => {
  try {
    const { data, error } = await supabase
      .from('user_activity')
      .insert([{
        user_id: userId,
        activity_type: activityType,
        activity_data: activityData,
        user_agent: navigator.userAgent
      }])
      .select()
      .single()
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error logging activity:', error)
    return null
  }
}

// Real-time subscription helpers
export const subscribeToTable = (table, callback, filter = null) => {
  const channel = supabase
    .channel(`${table}_changes`)
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: table,
      ...(filter && { filter })
    }, callback)
    .subscribe()

  return channel
}

export const unsubscribeFromChannel = (channel) => {
  if (channel) {
    supabase.removeChannel(channel)
  }
}

// Storage helpers
export const uploadFile = async (bucket, fileName, file, options = {}) => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
        ...options
      })
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error uploading file:', error)
    return null
  }
}

export const getFileUrl = (bucket, fileName) => {
  try {
    const { data } = supabase.storage
      .from(bucket)
      .getPublicUrl(fileName)
    return data.publicUrl
  } catch (error) {
    console.error('Error getting file URL:', error)
    return null
  }
}

export const deleteFile = async (bucket, fileName) => {
  try {
    const { data, error } = await supabase.storage
      .from(bucket)
      .remove([fileName])
    
    if (error) throw error
    return data
  } catch (error) {
    console.error('Error deleting file:', error)
    return null
  }
}

// Error handling helpers
export const handleSupabaseError = (error, context = '') => {
  console.error(`Supabase error ${context}:`, error)
  
  // Common error messages
  const errorMessages = {
    'JWT expired': 'Your session has expired. Please sign in again.',
    'Invalid JWT': 'Invalid session. Please sign in again.',
    'Row Level Security': 'You do not have permission to access this data.',
    'relation does not exist': 'Database table not found. Please contact support.',
    'duplicate key value': 'This record already exists.',
    'foreign key constraint': 'Cannot delete this record as it is referenced by other data.'
  }

  // Find matching error message
  for (const [key, message] of Object.entries(errorMessages)) {
    if (error.message.includes(key)) {
      return message
    }
  }

  // Return generic error message
  return error.message || 'An unexpected error occurred. Please try again.'
}

// Validation helpers
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validatePassword = (password) => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/
  return passwordRegex.test(password)
}

export const validateAge = (age) => {
  const ageNum = parseInt(age)
  return ageNum >= 18 && ageNum <= 120
}

// Constants
export const SUPABASE_CONSTANTS = {
  TABLES: {
    USER_PROFILES: 'user_profiles',
    ASSESSMENTS: 'assessments',
    PERSONAL_INFORMATION: 'personal_information',
    MEDICAL_HISTORY: 'medical_history',
    LIFESTYLE_DATA: 'lifestyle_data',
    COGNITIVE_TEST_SESSIONS: 'cognitive_test_sessions',
    COGNITIVE_TEST_QUESTIONS: 'cognitive_test_questions',
    SPEECH_ANALYSIS_SESSIONS: 'speech_analysis_sessions',
    SPEECH_ANALYSIS_METRICS: 'speech_analysis_metrics',
    AI_PREDICTIONS: 'ai_predictions',
    ASSESSMENT_RESULTS: 'assessment_results',
    USER_RECOMMENDATIONS: 'user_recommendations',
    USER_ACTIVITY: 'user_activity',
    SYSTEM_CONFIG: 'system_config'
  },
  STORAGE_BUCKETS: {
    SPEECH_RECORDINGS: 'speech-recordings',
    REPORTS: 'reports',
    AVATARS: 'avatars'
  },
  ACTIVITY_TYPES: {
    LOGIN: 'login',
    LOGOUT: 'logout',
    ASSESSMENT_STARTED: 'assessment_started',
    ASSESSMENT_COMPLETED: 'assessment_completed',
    COGNITIVE_TEST_TAKEN: 'cognitive_test_taken',
    SPEECH_ANALYSIS_COMPLETED: 'speech_analysis_completed',
    RESULTS_VIEWED: 'results_viewed',
    REPORT_DOWNLOADED: 'report_downloaded'
  }
}

export default supabase

