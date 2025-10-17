from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import pandas as pd
import joblib
import os
from datetime import datetime
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Load the trained model
MODEL_PATH = 'models/dementia_model.pkl'
SCALER_PATH = 'models/scaler.pkl'

try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    logger.info("Model and scaler loaded successfully")
except FileNotFoundError:
    logger.warning("Model files not found. Please train the model first.")
    model = None
    scaler = None

class DementiaPredictor:
    def __init__(self):
        self.feature_names = [
            'age', 'gender_male', 'gender_female', 'gender_other',
            'diabetes', 'hypertension', 'heart_disease', 'stroke', 
            'depression', 'anxiety', 'family_history_parent', 
            'family_history_sibling', 'family_history_grandparent',
            'family_history_multiple', 'exercise_daily', 'exercise_3-4x',
            'exercise_1-2x', 'exercise_rarely', 'exercise_never',
            'diet_excellent', 'diet_good', 'diet_fair', 'diet_poor',
            'sleep_excellent', 'sleep_good', 'sleep_fair', 'sleep_poor',
            'stress_low', 'stress_moderate', 'stress_high', 'stress_very-high',
            'social_very-active', 'social_active', 'social_moderate',
            'social_low', 'social_isolated'
        ]
    
    def preprocess_assessment_data(self, data):
        """Convert assessment data to model features"""
        features = np.zeros(len(self.feature_names))
        
        # Age
        features[0] = int(data.get('age', 0))
        
        # Gender (one-hot encoding)
        gender = data.get('gender', '').lower()
        if gender == 'male':
            features[1] = 1
        elif gender == 'female':
            features[2] = 1
        else:
            features[3] = 1
        
        # Medical conditions
        conditions = data.get('conditions', [])
        if 'Diabetes' in conditions:
            features[4] = 1
        if 'Hypertension' in conditions:
            features[5] = 1
        if 'Heart Disease' in conditions:
            features[6] = 1
        if 'Stroke' in conditions:
            features[7] = 1
        if 'Depression' in conditions:
            features[8] = 1
        if 'Anxiety' in conditions:
            features[9] = 1
        
        # Family history
        family_history = data.get('familyHistory', '')
        if family_history == 'parent':
            features[10] = 1
        elif family_history == 'sibling':
            features[11] = 1
        elif family_history == 'grandparent':
            features[12] = 1
        elif family_history == 'multiple':
            features[13] = 1
        
        # Exercise frequency
        exercise = data.get('exercise', '')
        if exercise == 'daily':
            features[14] = 1
        elif exercise == '3-4x':
            features[15] = 1
        elif exercise == '1-2x':
            features[16] = 1
        elif exercise == 'rarely':
            features[17] = 1
        elif exercise == 'never':
            features[18] = 1
        
        # Diet quality
        diet = data.get('diet', '')
        if diet == 'excellent':
            features[19] = 1
        elif diet == 'good':
            features[20] = 1
        elif diet == 'fair':
            features[21] = 1
        elif diet == 'poor':
            features[22] = 1
        
        # Sleep quality
        sleep = data.get('sleep', '')
        if sleep == 'excellent':
            features[23] = 1
        elif sleep == 'good':
            features[24] = 1
        elif sleep == 'fair':
            features[25] = 1
        elif sleep == 'poor':
            features[26] = 1
        
        # Stress level
        stress = data.get('stress', '')
        if stress == 'low':
            features[27] = 1
        elif stress == 'moderate':
            features[28] = 1
        elif stress == 'high':
            features[29] = 1
        elif stress == 'very-high':
            features[30] = 1
        
        # Social activity
        social = data.get('socialActivity', '')
        if social == 'very-active':
            features[31] = 1
        elif social == 'active':
            features[32] = 1
        elif social == 'moderate':
            features[33] = 1
        elif social == 'low':
            features[34] = 1
        elif social == 'isolated':
            features[35] = 1
        
        return features.reshape(1, -1)
    
    def predict_risk(self, assessment_data, cognitive_scores=None, speech_scores=None):
        """Predict dementia risk based on assessment data"""
        if model is None or scaler is None:
            return {
                'error': 'Model not trained yet. Please train the model first.',
                'risk_score': 50,
                'risk_level': 'unknown'
            }
        
        try:
            # Preprocess assessment data
            features = self.preprocess_assessment_data(assessment_data)
            
            # Scale features
            features_scaled = scaler.transform(features)
            
            # Get base prediction
            base_risk = model.predict_proba(features_scaled)[0][1] * 100
            
            # Adjust based on cognitive scores if available
            if cognitive_scores:
                cognitive_avg = np.mean(list(cognitive_scores.values()))
                cognitive_adjustment = (cognitive_avg - 80) * 0.5  # Adjust risk based on cognitive performance
                base_risk += cognitive_adjustment
            
            # Adjust based on speech scores if available
            if speech_scores:
                speech_avg = np.mean(list(speech_scores.values()))
                speech_adjustment = (speech_avg - 80) * 0.3  # Adjust risk based on speech performance
                base_risk += speech_adjustment
            
            # Ensure risk score is between 0 and 100
            risk_score = max(0, min(100, base_risk))
            
            # Determine risk level
            if risk_score >= 80:
                risk_level = 'high'
            elif risk_score >= 60:
                risk_level = 'moderate'
            else:
                risk_level = 'low'
            
            return {
                'risk_score': round(risk_score, 1),
                'risk_level': risk_level,
                'confidence': round(model.predict_proba(features_scaled)[0].max() * 100, 1),
                'features_used': len([f for f in features[0] if f != 0]),
                'timestamp': datetime.now().isoformat()
            }
            
        except Exception as e:
            logger.error(f"Prediction error: {str(e)}")
            return {
                'error': f'Prediction failed: {str(e)}',
                'risk_score': 50,
                'risk_level': 'unknown'
            }

predictor = DementiaPredictor()

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/api/predict', methods=['POST'])
def predict_dementia_risk():
    """Predict dementia risk based on assessment data"""
    try:
        data = request.get_json()
        
        if not data:
            return jsonify({'error': 'No data provided'}), 400
        
        # Extract assessment data
        assessment_data = data.get('assessment', {})
        cognitive_scores = data.get('cognitive_scores')
        speech_scores = data.get('speech_scores')
        
        # Make prediction
        result = predictor.predict_risk(assessment_data, cognitive_scores, speech_scores)
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"API error: {str(e)}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/features', methods=['GET'])
def get_feature_info():
    """Get information about model features"""
    return jsonify({
        'feature_names': predictor.feature_names,
        'total_features': len(predictor.feature_names),
        'description': 'Features used for dementia risk prediction'
    })

if __name__ == '__main__':
    # Create models directory if it doesn't exist
    os.makedirs('models', exist_ok=True)
    
    # Run the app
    app.run(debug=True, host='0.0.0.0', port=5000)


