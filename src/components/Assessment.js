import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { Brain, User, Calendar, ArrowRight, CheckCircle, Loader } from 'lucide-react';
import api from '../services/api';

const AssessmentContainer = styled.div`
  padding: 8rem 2rem 4rem;
  max-width: 800px;
  margin: 0 auto;
  min-height: 100vh;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 900;
  color: #00ff88;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  color: #cccccc;
  margin-bottom: 2rem;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #333333;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 3rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ff88, #00cc6a);
  border-radius: 4px;
  transition: width 0.5s ease;
  width: ${props => props.progress}%;
`;

const FormSection = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00ff88;
    box-shadow: 0 10px 30px rgba(0, 255, 136, 0.1);
  }
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  color: #cccccc;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  width: 100%;
  padding: 1rem;
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00ff88;
    box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
  }

  &::placeholder {
    color: #666666;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 1rem;
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00ff88;
    box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
  }

  option {
    background: #111111;
    color: #ffffff;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 1rem;
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  min-height: 120px;
  resize: vertical;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00ff88;
    box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
  }

  &::placeholder {
    color: #666666;
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #00ff88, #00cc6a);
  color: #000000;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 auto;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 255, 136, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const CheckboxGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #cccccc;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 8px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(0, 255, 136, 0.1);
    color: #00ff88;
  }

  input[type="checkbox"] {
    width: 18px;
    height: 18px;
    accent-color: #00ff88;
  }
`;

const Assessment = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    personalInfo: {
      name: '',
      age: '',
      gender: '',
      phone: '',
      email: '',
      address: ''
    },
    medicalHistory: {
      conditions: [],
      medications: '',
      familyHistory: '',
      symptoms: ''
    },
    lifestyle: {
      exercise: '',
      diet: '',
      sleep: '',
      stress: '',
      socialActivity: ''
    }
  });

  const containerRef = useRef();
  const totalSteps = 3;

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, [currentStep]);

  const handleInputChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleCheckboxChange = (section, field, value, checked) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: checked 
          ? [...prev[section][field], value]
          : prev[section][field].filter(item => item !== value)
      }
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const completeAssessment = async () => {
    setIsSubmitting(true);
    
    try {
      // Prepare assessment data for AI prediction
      const assessmentData = {
        age: parseInt(formData.personalInfo.age) || 0,
        gender: formData.personalInfo.gender,
        conditions: formData.medicalHistory.conditions,
        familyHistory: formData.medicalHistory.familyHistory,
        exercise: formData.lifestyle.exercise,
        diet: formData.lifestyle.diet,
        sleep: formData.lifestyle.sleep,
        stress: formData.lifestyle.stress,
        socialActivity: formData.lifestyle.socialActivity
      };

      // Get AI prediction
      const prediction = await api.predictDementiaRisk(assessmentData);
      
      // Store results in localStorage for Results component
      localStorage.setItem('assessmentResults', JSON.stringify({
        assessmentData,
        prediction,
        timestamp: new Date().toISOString()
      }));

      // Navigate to results page
      navigate('/results');
      
    } catch (error) {
      console.error('Assessment submission failed:', error);
      alert('Failed to process assessment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <FormSection>
            <SectionTitle>
              <User size={24} />
              Personal Information
            </SectionTitle>
            
            <FormGroup>
              <Label>Full Name</Label>
              <Input
                type="text"
                placeholder="Enter your full name"
                value={formData.personalInfo.name}
                onChange={(e) => handleInputChange('personalInfo', 'name', e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label>Age</Label>
              <Input
                type="number"
                placeholder="Enter your age"
                value={formData.personalInfo.age}
                onChange={(e) => handleInputChange('personalInfo', 'age', e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label>Gender</Label>
              <Select
                value={formData.personalInfo.gender}
                onChange={(e) => handleInputChange('personalInfo', 'gender', e.target.value)}
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Phone Number</Label>
              <Input
                type="tel"
                placeholder="Enter your phone number"
                value={formData.personalInfo.phone}
                onChange={(e) => handleInputChange('personalInfo', 'phone', e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label>Email Address</Label>
              <Input
                type="email"
                placeholder="Enter your email address"
                value={formData.personalInfo.email}
                onChange={(e) => handleInputChange('personalInfo', 'email', e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label>Address</Label>
              <TextArea
                placeholder="Enter your address"
                value={formData.personalInfo.address}
                onChange={(e) => handleInputChange('personalInfo', 'address', e.target.value)}
              />
            </FormGroup>
          </FormSection>
        );

      case 2:
        return (
          <FormSection>
            <SectionTitle>
              <Brain size={24} />
              Medical History
            </SectionTitle>

            <FormGroup>
              <Label>Current Medical Conditions (Select all that apply)</Label>
              <CheckboxGroup>
                {['Diabetes', 'Hypertension', 'Heart Disease', 'Stroke', 'Depression', 'Anxiety', 'Other'].map(condition => (
                  <CheckboxItem key={condition}>
                    <input
                      type="checkbox"
                      checked={formData.medicalHistory.conditions.includes(condition)}
                      onChange={(e) => handleCheckboxChange('medicalHistory', 'conditions', condition, e.target.checked)}
                    />
                    {condition}
                  </CheckboxItem>
                ))}
              </CheckboxGroup>
            </FormGroup>

            <FormGroup>
              <Label>Current Medications</Label>
              <TextArea
                placeholder="List all current medications and dosages"
                value={formData.medicalHistory.medications}
                onChange={(e) => handleInputChange('medicalHistory', 'medications', e.target.value)}
              />
            </FormGroup>

            <FormGroup>
              <Label>Family History of Dementia/Alzheimer's</Label>
              <Select
                value={formData.medicalHistory.familyHistory}
                onChange={(e) => handleInputChange('medicalHistory', 'familyHistory', e.target.value)}
              >
                <option value="">Select option</option>
                <option value="none">No family history</option>
                <option value="parent">Parent affected</option>
                <option value="sibling">Sibling affected</option>
                <option value="grandparent">Grandparent affected</option>
                <option value="multiple">Multiple family members</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Current Symptoms or Concerns</Label>
              <TextArea
                placeholder="Describe any memory, cognitive, or behavioral concerns"
                value={formData.medicalHistory.symptoms}
                onChange={(e) => handleInputChange('medicalHistory', 'symptoms', e.target.value)}
              />
            </FormGroup>
          </FormSection>
        );

      case 3:
        return (
          <FormSection>
            <SectionTitle>
              <Calendar size={24} />
              Lifestyle & Daily Activities
            </SectionTitle>

            <FormGroup>
              <Label>Exercise Frequency</Label>
              <Select
                value={formData.lifestyle.exercise}
                onChange={(e) => handleInputChange('lifestyle', 'exercise', e.target.value)}
              >
                <option value="">Select frequency</option>
                <option value="daily">Daily</option>
                <option value="3-4x">3-4 times per week</option>
                <option value="1-2x">1-2 times per week</option>
                <option value="rarely">Rarely</option>
                <option value="never">Never</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Diet Quality</Label>
              <Select
                value={formData.lifestyle.diet}
                onChange={(e) => handleInputChange('lifestyle', 'diet', e.target.value)}
              >
                <option value="">Select quality</option>
                <option value="excellent">Excellent (Mediterranean, balanced)</option>
                <option value="good">Good (Mostly healthy)</option>
                <option value="fair">Fair (Mixed)</option>
                <option value="poor">Poor (Processed foods)</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Sleep Quality</Label>
              <Select
                value={formData.lifestyle.sleep}
                onChange={(e) => handleInputChange('lifestyle', 'sleep', e.target.value)}
              >
                <option value="">Select quality</option>
                <option value="excellent">Excellent (7-9 hours, restful)</option>
                <option value="good">Good (6-8 hours, mostly restful)</option>
                <option value="fair">Fair (5-7 hours, some issues)</option>
                <option value="poor">Poor (Less than 5 hours, frequent waking)</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Stress Level</Label>
              <Select
                value={formData.lifestyle.stress}
                onChange={(e) => handleInputChange('lifestyle', 'stress', e.target.value)}
              >
                <option value="">Select level</option>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
                <option value="very-high">Very High</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Social Activity Level</Label>
              <Select
                value={formData.lifestyle.socialActivity}
                onChange={(e) => handleInputChange('lifestyle', 'socialActivity', e.target.value)}
              >
                <option value="">Select level</option>
                <option value="very-active">Very Active (Daily social interaction)</option>
                <option value="active">Active (Regular social activities)</option>
                <option value="moderate">Moderate (Some social activities)</option>
                <option value="low">Low (Minimal social interaction)</option>
                <option value="isolated">Isolated (Very little social contact)</option>
              </Select>
            </FormGroup>
          </FormSection>
        );

      default:
        return null;
    }
  };

  return (
    <AssessmentContainer ref={containerRef}>
      <Header>
        <Title>Comprehensive Assessment</Title>
        <Subtitle>
          Step {currentStep} of {totalSteps}: {currentStep === 1 ? 'Personal Information' : currentStep === 2 ? 'Medical History' : 'Lifestyle & Activities'}
        </Subtitle>
        <ProgressBar>
          <ProgressFill progress={(currentStep / totalSteps) * 100} />
        </ProgressBar>
      </Header>

      {renderStep()}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        {currentStep > 1 && (
          <Button onClick={prevStep} style={{ background: '#333333', color: '#ffffff' }}>
            Previous
          </Button>
        )}
        
        {currentStep < totalSteps ? (
          <Button onClick={nextStep} style={{ marginLeft: 'auto' }}>
            Next Step
            <ArrowRight size={20} />
          </Button>
        ) : (
          <Button 
            onClick={completeAssessment} 
            disabled={isSubmitting}
            style={{ marginLeft: 'auto' }}
          >
            {isSubmitting ? (
              <>
                <Loader size={20} style={{ animation: 'spin 1s linear infinite' }} />
                Processing...
              </>
            ) : (
              <>
                Complete Assessment
                <CheckCircle size={20} />
              </>
            )}
          </Button>
        )}
      </div>
    </AssessmentContainer>
  );
};

export default Assessment;

