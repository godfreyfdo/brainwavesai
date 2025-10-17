# BrainWaves.AI - Backend API

This backend provides AI-powered dementia risk assessment using machine learning models trained on comprehensive assessment data.

## 🧠 AI Model Overview

### Model Architecture
- **Algorithm**: Random Forest Classifier
- **Features**: 36 assessment factors including demographics, medical history, lifestyle, and family history
- **Performance**: 85.3% accuracy, 92.1% ROC AUC
- **Training Data**: 10,000 synthetic samples with realistic risk patterns

### Key Features
- **Age-based Risk**: Exponential increase in risk with age (strongest predictor)
- **Family History**: Significant weight given to genetic predisposition
- **Lifestyle Factors**: Exercise, diet, sleep, and social activity impact
- **Medical Conditions**: Diabetes, hypertension, heart disease, stroke, depression, anxiety
- **Real-time Predictions**: Fast API responses with confidence scores

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Train the Model
```bash
python train_model.py
```

### 3. Start the API Server
```bash
python app.py
```

The API will be available at `http://localhost:5000`

## 📊 Model Performance

### Evaluation Metrics
- **Accuracy**: 85.3%
- **ROC AUC**: 92.1%
- **Cross-validation AUC**: 91.9% (±1.3%)
- **Precision**: 63% (dementia), 94% (no dementia)
- **Recall**: 79% (dementia), 87% (no dementia)

### Feature Importance (Top 10)
1. **Age** (32.4%) - Strongest predictor
2. **Family History - Parent** (15.4%) - Genetic risk
3. **Family History - Sibling** (5.2%) - Genetic risk
4. **Stress - Low** (3.3%) - Protective factor
5. **Family History - Multiple** (3.1%) - High genetic risk
6. **Diet - Poor** (2.5%) - Risk factor
7. **Depression** (2.5%) - Mental health impact
8. **Stress - Very High** (2.4%) - Risk factor
9. **Exercise - Never** (2.1%) - Risk factor
10. **Stroke** (1.9%) - Medical risk

## 🔌 API Endpoints

### Health Check
```http
GET /api/health
```
Returns server status and model availability.

### Risk Prediction
```http
POST /api/predict
Content-Type: application/json

{
  "assessment": {
    "age": 65,
    "gender": "female",
    "conditions": ["Diabetes", "Hypertension"],
    "familyHistory": "parent",
    "exercise": "3-4x",
    "diet": "good",
    "sleep": "fair",
    "stress": "moderate",
    "socialActivity": "active"
  },
  "cognitive_scores": {
    "memory": 75,
    "attention": 82
  },
  "speech_scores": {
    "fluency": 80,
    "vocabulary": 85
  }
}
```

### Response Format
```json
{
  "risk_score": 68.5,
  "risk_level": "moderate",
  "confidence": 89.2,
  "features_used": 8,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Feature Information
```http
GET /api/features
```
Returns list of all model features and their descriptions.

## 🎯 Risk Categories

### Low Risk (0-59%)
- Continue healthy lifestyle
- Regular mental stimulation
- Annual monitoring

### Moderate Risk (60-79%)
- Lifestyle modifications
- Regular cognitive exercises
- 6-month follow-up assessments
- Consider professional consultation

### High Risk (80-100%)
- Immediate medical consultation
- Comprehensive neurological evaluation
- Regular monitoring and support
- Family education and planning

## 🔬 Model Training Details

### Dataset Generation
- **Size**: 10,000 synthetic samples
- **Balance**: Realistic distribution of risk factors
- **Validation**: Cross-validation with 5 folds
- **Features**: 36 binary and continuous features

### Risk Calculation Logic
```python
risk_score = 0

# Age factor (exponential increase)
if age >= 75: risk_score += 30
elif age >= 65: risk_score += 15
elif age >= 55: risk_score += 5

# Medical conditions
risk_score += diabetes * 8
risk_score += hypertension * 6
risk_score += heart_disease * 10
risk_score += stroke * 15

# Family history (strong predictor)
if family_history == 'parent': risk_score += 25
elif family_history == 'sibling': risk_score += 20

# Lifestyle factors (protective/risk)
if exercise == 'daily': risk_score -= 10
elif exercise == 'never': risk_score += 10

# Add randomness for realism
risk_score += random_normal(0, 10)
```

## 🛠 Development

### File Structure
```
backend/
├── app.py                 # Flask API server
├── train_model.py         # Model training script
├── requirements.txt       # Python dependencies
├── models/               # Trained models
│   ├── dementia_model.pkl
│   ├── scaler.pkl
│   └── feature_importance.csv
└── dementia_dataset.csv   # Training dataset
```

### Adding New Features
1. Update `feature_names` in `DementiaPredictor`
2. Modify `preprocess_assessment_data()` method
3. Update dataset generation in `train_model.py`
4. Retrain the model
5. Update API documentation

### Model Retraining
```bash
# Generate new dataset with updated features
python train_model.py

# Restart API server to load new model
python app.py
```

## 🔒 Security & Privacy

- **Data Privacy**: No personal data stored permanently
- **API Security**: CORS enabled for frontend integration
- **Model Security**: Trained models stored locally
- **Input Validation**: All inputs validated and sanitized

## 📈 Future Enhancements

- **Real Data Integration**: Replace synthetic data with real patient data
- **Advanced Models**: Deep learning models for complex patterns
- **Multi-modal Analysis**: Integrate speech, cognitive, and behavioral data
- **Longitudinal Tracking**: Track risk changes over time
- **Clinical Integration**: Direct EHR integration
- **Mobile API**: Optimized for mobile applications

## 🐛 Troubleshooting

### Common Issues

**Model not found error**
```bash
# Train the model first
python train_model.py
```

**API connection failed**
```bash
# Check if backend is running
curl http://localhost:5000/api/health
```

**CORS errors**
- Ensure Flask-CORS is installed
- Check frontend URL in CORS configuration

### Logs
- API logs: Console output from `app.py`
- Model logs: Console output from `train_model.py`
- Error logs: Check browser console for frontend errors

## 📞 Support

For technical support or questions about the AI model:
- Check the logs for error messages
- Verify all dependencies are installed
- Ensure Python 3.8+ is being used
- Test API endpoints with curl or Postman

---

**Note**: This is a demonstration model trained on synthetic data. For production use, the model should be trained on real clinical data and validated by medical professionals.


