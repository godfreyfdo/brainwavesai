# BrainWaves.AI - Early Dementia Detection Tool

A comprehensive AI-powered frontend application for early-stage dementia detection through speech analysis, cognitive assessments, and behavioral pattern recognition.

## Features

### 🧠 **AI-Powered Assessment**
- **Machine Learning Model**: Random Forest classifier with 85.3% accuracy
- **Real-time Predictions**: Instant risk assessment based on 36+ factors
- **Advanced Analytics**: Age, family history, lifestyle, and medical condition analysis
- **Confidence Scoring**: Model confidence levels for each prediction

### 🎤 **Speech Analysis**
- Real-time speech pattern analysis
- Fluency, vocabulary, and linguistic complexity assessment
- Support for 10+ vernacular languages
- Voice recording and transcription capabilities

### 🧩 **Cognitive Testing**
- Interactive memory tests (short-term and working memory)
- Attention and focus evaluation
- Language fluency assessments
- Executive function testing
- Timed cognitive challenges

### 📊 **Risk Scoring & Results**
- Detailed risk assessment with clinical referral recommendations
- Comprehensive performance analytics
- Trend analysis and progress tracking
- Professional report generation

### 🌍 **Multilingual Support**
- English, Hindi, Spanish, French, German, Chinese, Japanese, Arabic, Portuguese, Russian
- Localized interface and assessments
- Cultural adaptation for cognitive tests

## Technology Stack

### Frontend
- **React 18** with modern hooks and functional components
- **Styled Components** for component-based styling
- **GSAP** for smooth, professional animations
- **Chart.js & Recharts** for interactive data visualization
- **Lucide React** for consistent iconography
- **React Router** for seamless navigation

### Backend & AI
- **Python Flask** REST API server
- **Scikit-learn** machine learning framework
- **Random Forest** classifier for risk prediction
- **Pandas & NumPy** for data processing
- **Joblib** for model serialization

## Installation & Setup

### Quick Start (Recommended)
```bash
# Clone the repository
git clone <repository-url>
cd dementia-detection-ai

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
pip install -r requirements.txt

# Train the AI model
python train_model.py

# Start both servers (Windows)
cd ..
start_dev.bat

# Or start manually:
# Terminal 1: Backend API
cd backend && python app.py

# Terminal 2: Frontend
npm run dev
```

### Manual Setup

1. **Frontend Setup**
   ```bash
   npm install
   npm start
   ```

2. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   python train_model.py  # Train the AI model
   python app.py          # Start API server
   ```

3. **Access the Application**
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000`

## Project Structure

```
├── src/                     # Frontend React application
│   ├── components/
│   │   ├── Dashboard.js          # Main landing page
│   │   ├── Assessment.js         # AI-powered assessment form
│   │   ├── SpeechAnalysis.js     # Voice recording and analysis
│   │   ├── CognitiveTests.js     # Interactive cognitive tests
│   │   ├── Results.js           # AI results visualization
│   │   ├── Navigation.js        # Main navigation component
│   │   └── BackgroundAnimation.js # Animated background effects
│   ├── services/
│   │   └── api.js               # API service for backend communication
│   ├── App.js                   # Main application component
│   ├── index.js                 # Application entry point
│   └── index.css               # Global styles
├── backend/                 # Python Flask API & AI model
│   ├── app.py                  # Flask API server
│   ├── train_model.py          # AI model training script
│   ├── requirements.txt        # Python dependencies
│   ├── models/                 # Trained ML models
│   │   ├── dementia_model.pkl
│   │   ├── scaler.pkl
│   │   └── feature_importance.csv
│   └── README.md              # Backend documentation
├── package.json              # Frontend dependencies
├── start_dev.bat            # Windows development script
├── start_dev.sh             # Linux/Mac development script
└── README.md                # This file
```

## Key Components

### Dashboard
- Hero section with compelling call-to-action
- Feature overview with animated cards
- Statistics and trust indicators
- Modern gradient design with hover effects

### Assessment
- **AI-Powered Forms**: Multi-step assessment with real-time validation
- **Comprehensive Data Collection**: Personal info, medical history, lifestyle factors
- **Smart Preprocessing**: Automatic data formatting for ML model
- **Progress Tracking**: Visual progress indicators and step validation
- **Seamless Integration**: Direct connection to AI backend for instant predictions

### Speech Analysis
- Real-time voice recording interface
- Language selection for vernacular support
- Live transcription display
- AI-powered speech pattern analysis
- Comprehensive metrics evaluation

### Cognitive Tests
- Memory tests (recall, sequence, delayed)
- Attention tests (Stroop, counting backwards)
- Language fluency assessments
- Executive function evaluations
- Timed challenges with progress tracking

### Results
- **AI Risk Scoring**: Real-time ML model predictions with confidence levels
- **Interactive Visualizations**: Dynamic charts showing risk factors and trends
- **Personalized Recommendations**: AI-generated suggestions based on risk profile
- **Professional Reports**: Comprehensive analysis suitable for healthcare providers
- **Model Transparency**: Feature importance and confidence metrics display

## Design Philosophy

### Bold Black UI
- **Non-depressing**: Uses vibrant green accents (#00ff88) to create energy
- **High contrast**: White text on black background for accessibility
- **Modern gradients**: Subtle gradients add depth without overwhelming
- **Professional**: Clean, medical-grade aesthetic suitable for healthcare

### Animations & Interactions
- **GSAP-powered**: Smooth, professional animations throughout
- **Hover effects**: Interactive feedback on all clickable elements
- **Loading states**: Engaging loading animations during processing
- **Transitions**: Seamless page transitions and component changes

### Accessibility
- **Keyboard navigation**: Full keyboard support for all interactions
- **Screen reader friendly**: Proper ARIA labels and semantic HTML
- **High contrast**: Meets WCAG accessibility standards
- **Responsive design**: Works on all device sizes

## Usage

### Complete AI Assessment Workflow

1. **Start Assessment**: Click "Start Assessment" on the dashboard
2. **Complete Forms**: Fill out comprehensive personal, medical, and lifestyle information
3. **AI Processing**: System automatically processes data through ML model
4. **Speech Analysis**: Record voice samples for additional AI analysis (optional)
5. **Cognitive Tests**: Complete interactive cognitive challenges (optional)
6. **View AI Results**: Review ML-powered risk assessment with confidence scores
7. **Get Recommendations**: Receive personalized suggestions based on AI analysis

### AI Model Features
- **Real-time Predictions**: Instant risk assessment as you complete forms
- **Confidence Scoring**: Model confidence levels for each prediction
- **Feature Analysis**: Understanding which factors contribute most to risk
- **Risk Categories**: Low (0-59%), Moderate (60-79%), High (80-100%)
- **Clinical Integration**: Results formatted for healthcare provider review

## AI Model Performance

### Training Results
- **Accuracy**: 85.3% on test dataset
- **ROC AUC**: 92.1% (excellent discrimination)
- **Cross-validation**: 91.9% ± 1.3% (stable performance)
- **Training Data**: 10,000 synthetic samples with realistic patterns

### Key Predictors
1. **Age** (32.4% importance) - Strongest predictor
2. **Family History** (15.4% importance) - Genetic predisposition
3. **Lifestyle Factors** (exercise, diet, sleep, stress)
4. **Medical Conditions** (diabetes, hypertension, heart disease)
5. **Social Activity** - Protective factor

## Future Enhancements

- **Real Clinical Data**: Replace synthetic data with real patient datasets
- **Advanced ML Models**: Deep learning for complex pattern recognition
- **Multi-modal Analysis**: Integrate speech, cognitive, and behavioral data
- **Longitudinal Tracking**: Monitor risk changes over time
- **Clinical Integration**: Direct EHR and healthcare system integration
- **Mobile Optimization**: Native mobile app with offline capabilities
- **Federated Learning**: Privacy-preserving model training across institutions

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@neuroscreen-ai.com or create an issue in the repository.

---

**Note**: This is a frontend demonstration. For production use, integrate with appropriate backend services and AI/ML APIs for actual dementia detection capabilities.

#   B r a i n W a v e s - A I  
 #   B r a i n W a v e s - A I  
 