import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
import joblib
import os
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class DementiaDatasetGenerator:
    """Generate synthetic dataset for dementia risk prediction"""
    
    def __init__(self, n_samples=10000):
        self.n_samples = n_samples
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
    
    def generate_synthetic_data(self):
        """Generate synthetic dataset with realistic patterns"""
        np.random.seed(42)
        
        data = []
        targets = []
        
        for _ in range(self.n_samples):
            # Age (higher risk with age)
            age = np.random.normal(65, 15)
            age = max(18, min(100, age))
            
            # Gender (slightly higher risk for females)
            gender = np.random.choice(['male', 'female', 'other'], p=[0.45, 0.50, 0.05])
            
            # Medical conditions (higher risk with more conditions)
            diabetes = np.random.choice([0, 1], p=[0.85, 0.15])
            hypertension = np.random.choice([0, 1], p=[0.70, 0.30])
            heart_disease = np.random.choice([0, 1], p=[0.90, 0.10])
            stroke = np.random.choice([0, 1], p=[0.95, 0.05])
            depression = np.random.choice([0, 1], p=[0.80, 0.20])
            anxiety = np.random.choice([0, 1], p=[0.75, 0.25])
            
            # Family history (strong predictor)
            family_history = np.random.choice(['none', 'parent', 'sibling', 'grandparent', 'multiple'], 
                                            p=[0.60, 0.20, 0.10, 0.08, 0.02])
            
            # Lifestyle factors
            exercise = np.random.choice(['daily', '3-4x', '1-2x', 'rarely', 'never'], 
                                      p=[0.15, 0.25, 0.30, 0.20, 0.10])
            diet = np.random.choice(['excellent', 'good', 'fair', 'poor'], 
                                  p=[0.10, 0.30, 0.45, 0.15])
            sleep = np.random.choice(['excellent', 'good', 'fair', 'poor'], 
                                   p=[0.20, 0.35, 0.35, 0.10])
            stress = np.random.choice(['low', 'moderate', 'high', 'very-high'], 
                                    p=[0.20, 0.40, 0.30, 0.10])
            social = np.random.choice(['very-active', 'active', 'moderate', 'low', 'isolated'], 
                                    p=[0.15, 0.30, 0.35, 0.15, 0.05])
            
            # Calculate dementia risk based on known risk factors
            risk_score = 0
            
            # Age factor (exponential increase with age)
            if age >= 75:
                risk_score += 30
            elif age >= 65:
                risk_score += 15
            elif age >= 55:
                risk_score += 5
            
            # Gender factor
            if gender == 'female':
                risk_score += 5
            
            # Medical conditions
            risk_score += diabetes * 8
            risk_score += hypertension * 6
            risk_score += heart_disease * 10
            risk_score += stroke * 15
            risk_score += depression * 8
            risk_score += anxiety * 5
            
            # Family history (strong predictor)
            if family_history == 'parent':
                risk_score += 25
            elif family_history == 'sibling':
                risk_score += 20
            elif family_history == 'grandparent':
                risk_score += 10
            elif family_history == 'multiple':
                risk_score += 35
            
            # Lifestyle factors (protective or risk factors)
            if exercise == 'daily':
                risk_score -= 10
            elif exercise == '3-4x':
                risk_score -= 5
            elif exercise == 'rarely':
                risk_score += 5
            elif exercise == 'never':
                risk_score += 10
            
            if diet == 'excellent':
                risk_score -= 8
            elif diet == 'good':
                risk_score -= 3
            elif diet == 'poor':
                risk_score += 8
            
            if sleep == 'excellent':
                risk_score -= 5
            elif sleep == 'poor':
                risk_score += 10
            
            if stress == 'low':
                risk_score -= 5
            elif stress == 'high':
                risk_score += 8
            elif stress == 'very-high':
                risk_score += 15
            
            if social == 'very-active':
                risk_score -= 8
            elif social == 'active':
                risk_score -= 3
            elif social == 'isolated':
                risk_score += 12
            
            # Add some randomness
            risk_score += np.random.normal(0, 10)
            
            # Convert to binary classification (dementia/no dementia)
            dementia_risk = 1 if risk_score > 50 else 0
            
            # Create feature vector
            features = np.zeros(len(self.feature_names))
            
            # Age
            features[0] = age
            
            # Gender (one-hot encoding)
            if gender == 'male':
                features[1] = 1
            elif gender == 'female':
                features[2] = 1
            else:
                features[3] = 1
            
            # Medical conditions
            features[4] = diabetes
            features[5] = hypertension
            features[6] = heart_disease
            features[7] = stroke
            features[8] = depression
            features[9] = anxiety
            
            # Family history
            if family_history == 'parent':
                features[10] = 1
            elif family_history == 'sibling':
                features[11] = 1
            elif family_history == 'grandparent':
                features[12] = 1
            elif family_history == 'multiple':
                features[13] = 1
            
            # Exercise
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
            
            # Diet
            if diet == 'excellent':
                features[19] = 1
            elif diet == 'good':
                features[20] = 1
            elif diet == 'fair':
                features[21] = 1
            elif diet == 'poor':
                features[22] = 1
            
            # Sleep
            if sleep == 'excellent':
                features[23] = 1
            elif sleep == 'good':
                features[24] = 1
            elif sleep == 'fair':
                features[25] = 1
            elif sleep == 'poor':
                features[26] = 1
            
            # Stress
            if stress == 'low':
                features[27] = 1
            elif stress == 'moderate':
                features[28] = 1
            elif stress == 'high':
                features[29] = 1
            elif stress == 'very-high':
                features[30] = 1
            
            # Social activity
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
            
            data.append(features)
            targets.append(dementia_risk)
        
        return np.array(data), np.array(targets)
    
    def save_dataset(self, X, y, filename='dementia_dataset.csv'):
        """Save dataset to CSV file"""
        df = pd.DataFrame(X, columns=self.feature_names)
        df['dementia_risk'] = y
        df.to_csv(filename, index=False)
        logger.info(f"Dataset saved to {filename}")
        return df

def train_dementia_model():
    """Train the dementia prediction model"""
    logger.info("Starting model training...")
    
    # Generate synthetic dataset
    generator = DementiaDatasetGenerator(n_samples=10000)
    X, y = generator.generate_synthetic_data()
    
    # Save dataset for inspection
    df = generator.save_dataset(X, y)
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Train model
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        min_samples_split=5,
        min_samples_leaf=2,
        random_state=42,
        class_weight='balanced'
    )
    
    logger.info("Training Random Forest model...")
    model.fit(X_train_scaled, y_train)
    
    # Evaluate model
    y_pred = model.predict(X_test_scaled)
    y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]
    
    # Print evaluation metrics
    logger.info("Model Evaluation:")
    logger.info(f"Accuracy: {model.score(X_test_scaled, y_test):.3f}")
    logger.info(f"ROC AUC: {roc_auc_score(y_test, y_pred_proba):.3f}")
    logger.info("\nClassification Report:")
    logger.info(classification_report(y_test, y_pred))
    
    # Cross-validation
    cv_scores = cross_val_score(model, X_train_scaled, y_train, cv=5, scoring='roc_auc')
    logger.info(f"Cross-validation ROC AUC: {cv_scores.mean():.3f} (+/- {cv_scores.std() * 2:.3f})")
    
    # Feature importance
    feature_importance = pd.DataFrame({
        'feature': generator.feature_names,
        'importance': model.feature_importances_
    }).sort_values('importance', ascending=False)
    
    logger.info("\nTop 10 Most Important Features:")
    logger.info(feature_importance.head(10).to_string(index=False))
    
    # Save model and scaler
    os.makedirs('models', exist_ok=True)
    joblib.dump(model, 'models/dementia_model.pkl')
    joblib.dump(scaler, 'models/scaler.pkl')
    
    logger.info("Model and scaler saved successfully!")
    
    return model, scaler, feature_importance

if __name__ == '__main__':
    model, scaler, feature_importance = train_dementia_model()
    
    # Save feature importance
    feature_importance.to_csv('models/feature_importance.csv', index=False)
    
    print("\n" + "="*50)
    print("MODEL TRAINING COMPLETED SUCCESSFULLY!")
    print("="*50)
    print(f"Model saved to: models/dementia_model.pkl")
    print(f"Scaler saved to: models/scaler.pkl")
    print(f"Feature importance saved to: models/feature_importance.csv")
    print(f"Dataset saved to: dementia_dataset.csv")
    print("\nTo start the API server, run:")
    print("python app.py")


