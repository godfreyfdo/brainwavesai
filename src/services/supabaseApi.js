import { supabase } from '../config/supabase'

class SupabaseDementiaAPI {
  constructor() {
    this.supabase = supabase
  }

  // =============================================
  // AUTHENTICATION METHODS
  // =============================================

  async signUp(email, password, userData = {}) {
    try {
      const { data, error } = await this.supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: userData.full_name || email.split('@')[0],
            ...userData
          }
        }
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async signIn(email, password) {
    try {
      const { data, error } = await this.supabase.auth.signInWithPassword({
        email,
        password
      })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async signOut() {
    try {
      const { error } = await this.supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error }
    }
  }

  async getCurrentUser() {
    try {
      const { data: { user }, error } = await this.supabase.auth.getUser()
      return { user, error }
    } catch (error) {
      return { user: null, error }
    }
  }

  async getCurrentSession() {
    try {
      const { data: { session }, error } = await this.supabase.auth.getSession()
      return { session, error }
    } catch (error) {
      return { session: null, error }
    }
  }

  // =============================================
  // USER PROFILE METHODS
  // =============================================

  async getUserProfile(userId) {
    try {
      const { data, error } = await this.supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateUserProfile(userId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('user_profiles')
        .update(updates)
        .eq('id', userId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // ASSESSMENT METHODS
  // =============================================

  async createAssessment(assessmentData) {
    try {
      const { data, error } = await this.supabase
        .from('assessments')
        .insert([assessmentData])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateAssessment(assessmentId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('assessments')
        .update(updates)
        .eq('id', assessmentId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAssessment(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('assessments')
        .select('*')
        .eq('id', assessmentId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAssessments(userId, limit = 10) {
    try {
      const { data, error } = await this.supabase
        .from('assessments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getCompleteAssessment(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('complete_assessments')
        .select('*')
        .eq('assessment_id', assessmentId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // PERSONAL INFORMATION METHODS
  // =============================================

  async savePersonalInformation(assessmentId, personalData) {
    try {
      const { data, error } = await this.supabase
        .from('personal_information')
        .insert([{ assessment_id: assessmentId, ...personalData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updatePersonalInformation(assessmentId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('personal_information')
        .update(updates)
        .eq('assessment_id', assessmentId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // MEDICAL HISTORY METHODS
  // =============================================

  async saveMedicalHistory(assessmentId, medicalData) {
    try {
      const { data, error } = await this.supabase
        .from('medical_history')
        .insert([{ assessment_id: assessmentId, ...medicalData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateMedicalHistory(assessmentId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('medical_history')
        .update(updates)
        .eq('assessment_id', assessmentId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // LIFESTYLE DATA METHODS
  // =============================================

  async saveLifestyleData(assessmentId, lifestyleData) {
    try {
      const { data, error } = await this.supabase
        .from('lifestyle_data')
        .insert([{ assessment_id: assessmentId, ...lifestyleData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateLifestyleData(assessmentId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('lifestyle_data')
        .update(updates)
        .eq('assessment_id', assessmentId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // COGNITIVE TEST METHODS
  // =============================================

  async createCognitiveTestSession(assessmentId, testData) {
    try {
      const { data, error } = await this.supabase
        .from('cognitive_test_sessions')
        .insert([{ assessment_id: assessmentId, ...testData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateCognitiveTestSession(sessionId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('cognitive_test_sessions')
        .update(updates)
        .eq('id', sessionId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async saveCognitiveTestQuestion(sessionId, questionData) {
    try {
      const { data, error } = await this.supabase
        .from('cognitive_test_questions')
        .insert([{ session_id: sessionId, ...questionData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getCognitiveTestSession(sessionId) {
    try {
      const { data, error } = await this.supabase
        .from('cognitive_test_sessions')
        .select(`
          *,
          cognitive_test_questions (*)
        `)
        .eq('id', sessionId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getCognitiveTestSessions(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('cognitive_test_sessions')
        .select('*')
        .eq('assessment_id', assessmentId)
        .order('created_at', { ascending: false })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // SPEECH ANALYSIS METHODS
  // =============================================

  async createSpeechAnalysisSession(assessmentId, sessionData) {
    try {
      const { data, error } = await this.supabase
        .from('speech_analysis_sessions')
        .insert([{ assessment_id: assessmentId, ...sessionData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateSpeechAnalysisSession(sessionId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('speech_analysis_sessions')
        .update(updates)
        .eq('id', sessionId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async saveSpeechAnalysisMetrics(sessionId, metrics) {
    try {
      const metricsData = metrics.map(metric => ({
        session_id: sessionId,
        metric_name: metric.name,
        score: metric.score,
        description: metric.description
      }))

      const { data, error } = await this.supabase
        .from('speech_analysis_metrics')
        .insert(metricsData)
        .select()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getSpeechAnalysisSession(sessionId) {
    try {
      const { data, error } = await this.supabase
        .from('speech_analysis_sessions')
        .select(`
          *,
          speech_analysis_metrics (*)
        `)
        .eq('id', sessionId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getSpeechAnalysisSessions(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('speech_analysis_sessions')
        .select('*')
        .eq('assessment_id', assessmentId)
        .order('created_at', { ascending: false })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // AI PREDICTION METHODS
  // =============================================

  async saveAIPrediction(assessmentId, predictionData) {
    try {
      const { data, error } = await this.supabase
        .from('ai_predictions')
        .insert([{ assessment_id: assessmentId, ...predictionData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAIPrediction(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('ai_predictions')
        .select('*')
        .eq('assessment_id', assessmentId)
        .order('created_at', { ascending: false })
        .limit(1)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAIPredictions(userId) {
    try {
      const { data, error } = await this.supabase
        .from('ai_predictions')
        .select(`
          *,
          assessments!inner(user_id)
        `)
        .eq('assessments.user_id', userId)
        .order('created_at', { ascending: false })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // ASSESSMENT RESULTS METHODS
  // =============================================

  async saveAssessmentResults(assessmentId, resultsData) {
    try {
      const { data, error } = await this.supabase
        .from('assessment_results')
        .insert([{ assessment_id: assessmentId, ...resultsData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateAssessmentResults(assessmentId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('assessment_results')
        .update(updates)
        .eq('assessment_id', assessmentId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAssessmentResults(assessmentId) {
    try {
      const { data, error } = await this.supabase
        .from('assessment_results')
        .select('*')
        .eq('assessment_id', assessmentId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // USER RECOMMENDATIONS METHODS
  // =============================================

  async saveUserRecommendation(userId, assessmentId, recommendationData) {
    try {
      const { data, error } = await this.supabase
        .from('user_recommendations')
        .insert([{ user_id: userId, assessment_id: assessmentId, ...recommendationData }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async saveUserRecommendations(userId, assessmentId, recommendations) {
    try {
      const recommendationsData = recommendations.map(rec => ({
        user_id: userId,
        assessment_id: assessmentId,
        recommendation_type: rec.type,
        title: rec.title,
        description: rec.text,
        priority: rec.priority || 'normal'
      }))

      const { data, error } = await this.supabase
        .from('user_recommendations')
        .insert(recommendationsData)
        .select()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getUserRecommendations(userId, limit = 20) {
    try {
      const { data, error } = await this.supabase
        .from('user_recommendations')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async updateUserRecommendation(recommendationId, updates) {
    try {
      const { data, error } = await this.supabase
        .from('user_recommendations')
        .update(updates)
        .eq('id', recommendationId)
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // DASHBOARD AND ANALYTICS METHODS
  // =============================================

  async getUserDashboard(userId) {
    try {
      const { data, error } = await this.supabase
        .from('user_dashboard')
        .select('*')
        .eq('user_id', userId)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getUserActivity(userId, limit = 50) {
    try {
      const { data, error } = await this.supabase
        .from('user_activity')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit)
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async logUserActivity(userId, activityType, activityData = {}) {
    try {
      const { data, error } = await this.supabase
        .from('user_activity')
        .insert([{
          user_id: userId,
          activity_type: activityType,
          activity_data: activityData,
          ip_address: null, // Will be set by trigger or backend
          user_agent: navigator.userAgent
        }])
        .select()
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // SYSTEM CONFIGURATION METHODS
  // =============================================

  async getSystemConfig(configKey) {
    try {
      const { data, error } = await this.supabase
        .from('system_config')
        .select('*')
        .eq('config_key', configKey)
        .eq('is_active', true)
        .single()
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAllSystemConfig() {
    try {
      const { data, error } = await this.supabase
        .from('system_config')
        .select('*')
        .eq('is_active', true)
        .order('config_key')
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // FILE STORAGE METHODS (for audio files)
  // =============================================

  async uploadAudioFile(file, fileName, bucket = 'speech-recordings') {
    try {
      const { data, error } = await this.supabase.storage
        .from(bucket)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        })
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  async getAudioFileUrl(fileName, bucket = 'speech-recordings') {
    try {
      const { data } = this.supabase.storage
        .from(bucket)
        .getPublicUrl(fileName)
      return { data }
    } catch (error) {
      return { data: null, error }
    }
  }

  async deleteAudioFile(fileName, bucket = 'speech-recordings') {
    try {
      const { data, error } = await this.supabase.storage
        .from(bucket)
        .remove([fileName])
      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // =============================================
  // REAL-TIME SUBSCRIPTIONS
  // =============================================

  subscribeToUserRecommendations(userId, callback) {
    return this.supabase
      .channel('user_recommendations')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'user_recommendations',
        filter: `user_id=eq.${userId}`
      }, callback)
      .subscribe()
  }

  subscribeToAssessmentUpdates(assessmentId, callback) {
    return this.supabase
      .channel('assessment_updates')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'assessments',
        filter: `id=eq.${assessmentId}`
      }, callback)
      .subscribe()
  }

  // =============================================
  // UTILITY METHODS
  // =============================================

  async healthCheck() {
    try {
      const { data, error } = await this.supabase
        .from('system_config')
        .select('config_key')
        .limit(1)
      return { 
        status: error ? 'unhealthy' : 'healthy',
        error 
      }
    } catch (error) {
      return { 
        status: 'unhealthy',
        error 
      }
    }
  }

  // Legacy method for backward compatibility with existing API
  async predictDementiaRisk(assessmentData, cognitiveScores = null, speechScores = null, assessmentId = null) {
    try {
      // This would typically call your Flask backend
      // For now, we'll simulate the prediction
      const response = await fetch('http://localhost:5000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          assessment: assessmentData,
          cognitive_scores: cognitiveScores,
          speech_scores: speechScores,
          assessment_id: assessmentId
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      
      // Save prediction to Supabase if assessmentId is provided
      if (assessmentId && !result.error) {
        await this.saveAIPrediction(assessmentId, {
          model_version: '1.0',
          risk_score: result.risk_score,
          risk_level: result.risk_level,
          confidence_score: result.confidence || 0,
          features_used: result.features_used || 0,
          prediction_data: result
        })
      }

      return result
    } catch (error) {
      console.error('Prediction API error:', error)
      throw error
    }
  }
}

// Create singleton instance
const supabaseApi = new SupabaseDementiaAPI()

export default supabaseApi
