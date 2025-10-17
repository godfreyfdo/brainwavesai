const API_BASE_URL = 'http://localhost:5000/api';

class DementiaAPI {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async makeRequest(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async healthCheck() {
    return this.makeRequest('/health');
  }

  async predictDementiaRisk(assessmentData, cognitiveScores = null, speechScores = null) {
    const payload = {
      assessment: assessmentData,
      cognitive_scores: cognitiveScores,
      speech_scores: speechScores,
    };

    return this.makeRequest('/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }

  async getFeatureInfo() {
    return this.makeRequest('/features');
  }
}

// Create singleton instance
const api = new DementiaAPI();

export default api;


