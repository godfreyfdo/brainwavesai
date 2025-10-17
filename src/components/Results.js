import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Brain, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Download, Share2, Mail } from 'lucide-react';

const ResultsContainer = styled.div`
  padding: 8rem 2rem 4rem;
  max-width: 1200px;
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

const RiskScoreCard = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: ${props => {
      if (props.riskLevel === 'low') return 'linear-gradient(90deg, #00ff88, #00cc6a)';
      if (props.riskLevel === 'moderate') return 'linear-gradient(90deg, #ffaa00, #ff8800)';
      return 'linear-gradient(90deg, #ff4444, #cc0000)';
    }};
  }
`;

const RiskScore = styled.div`
  font-size: 4rem;
  font-weight: 900;
  color: ${props => {
    if (props.riskLevel === 'low') return '#00ff88';
    if (props.riskLevel === 'moderate') return '#ffaa00';
    return '#ff4444';
  }};
  margin-bottom: 1rem;
`;

const RiskLabel = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
`;

const RiskDescription = styled.p`
  color: #cccccc;
  font-size: 1.1rem;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
`;

const ChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const ChartCard = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00ff88;
    box-shadow: 0 10px 30px rgba(0, 255, 136, 0.1);
  }
`;

const ChartTitle = styled.h3`
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const RecommendationsSection = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 3rem;
`;

const RecommendationCard = styled.div`
  background: #111111;
  border: 1px solid #333333;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00ff88;
    box-shadow: 0 5px 20px rgba(0, 255, 136, 0.1);
  }
`;

const RecommendationIcon = styled.div`
  width: 40px;
  height: 40px;
  background: ${props => {
    if (props.type === 'urgent') return 'linear-gradient(135deg, #ff4444, #cc0000)';
    if (props.type === 'moderate') return 'linear-gradient(135deg, #ffaa00, #ff8800)';
    return 'linear-gradient(135deg, #00ff88, #00cc6a)';
  }};
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000000;
  flex-shrink: 0;
`;

const RecommendationContent = styled.div`
  flex: 1;
`;

const RecommendationTitle = styled.h4`
  color: #ffffff;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const RecommendationText = styled.p`
  color: #cccccc;
  line-height: 1.5;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const ActionButton = styled.button`
  background: ${props => {
    if (props.variant === 'primary') return 'linear-gradient(135deg, #00ff88, #00cc6a)';
    if (props.variant === 'secondary') return '#333333';
    return 'transparent';
  }};
  color: ${props => props.variant === 'primary' ? '#000000' : '#ffffff'};
  border: ${props => props.variant === 'outline' ? '1px solid #00ff88' : 'none'};
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0, 255, 136, 0.3);
  }
`;

const Results = () => {
  const [riskScore, setRiskScore] = useState(0);
  const [riskLevel, setRiskLevel] = useState('low');
  const [assessmentData, setAssessmentData] = useState(null);
  const [aiPrediction, setAiPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef();

  // Sample data - in real app, this would come from API
  const cognitiveScores = [
    { name: 'Memory', score: 75, baseline: 85 },
    { name: 'Attention', score: 82, baseline: 88 },
    { name: 'Language', score: 78, baseline: 90 },
    { name: 'Executive', score: 70, baseline: 85 },
    { name: 'Processing', score: 68, baseline: 82 }
  ];

  const speechAnalysis = [
    { name: 'Fluency', score: 75 },
    { name: 'Vocabulary', score: 82 },
    { name: 'Grammar', score: 88 },
    { name: 'Coherence', score: 70 },
    { name: 'Memory', score: 65 },
    { name: 'Emotional', score: 60 }
  ];

  const riskDistribution = [
    { name: 'Low Risk', value: 60, color: '#00ff88' },
    { name: 'Moderate Risk', value: 25, color: '#ffaa00' },
    { name: 'High Risk', value: 15, color: '#ff4444' }
  ];

  const trendData = [
    { month: 'Jan', score: 85 },
    { month: 'Feb', score: 83 },
    { month: 'Mar', score: 80 },
    { month: 'Apr', score: 78 },
    { month: 'May', score: 75 },
    { month: 'Jun', score: 72 }
  ];

  useEffect(() => {
    // Load assessment results from localStorage
    const loadResults = () => {
      try {
        const storedResults = localStorage.getItem('assessmentResults');
        if (storedResults) {
          const results = JSON.parse(storedResults);
          setAssessmentData(results.assessmentData);
          setAiPrediction(results.prediction);
          
          // Use AI prediction if available
          if (results.prediction && !results.prediction.error) {
            setRiskScore(results.prediction.risk_score);
            setRiskLevel(results.prediction.risk_level);
          } else {
            // Fallback to calculated score
            const avgCognitive = cognitiveScores.reduce((sum, item) => sum + item.score, 0) / cognitiveScores.length;
            const avgSpeech = speechAnalysis.reduce((sum, item) => sum + item.score, 0) / speechAnalysis.length;
            const overallScore = (avgCognitive + avgSpeech) / 2;
            
            setRiskScore(Math.round(overallScore));
            
            if (overallScore >= 80) {
              setRiskLevel('low');
            } else if (overallScore >= 60) {
              setRiskLevel('moderate');
            } else {
              setRiskLevel('high');
            }
          }
        } else {
          // No stored results, use sample data
          const avgCognitive = cognitiveScores.reduce((sum, item) => sum + item.score, 0) / cognitiveScores.length;
          const avgSpeech = speechAnalysis.reduce((sum, item) => sum + item.score, 0) / speechAnalysis.length;
          const overallScore = (avgCognitive + avgSpeech) / 2;
          
          setRiskScore(Math.round(overallScore));
          
          if (overallScore >= 80) {
            setRiskLevel('low');
          } else if (overallScore >= 60) {
            setRiskLevel('moderate');
          } else {
            setRiskLevel('high');
          }
        }
      } catch (error) {
        console.error('Error loading results:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadResults();

    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const getRiskDescription = () => {
    switch (riskLevel) {
      case 'low':
        return 'Your cognitive assessment shows results within normal ranges. Continue maintaining a healthy lifestyle with regular mental stimulation and physical activity.';
      case 'moderate':
        return 'Some areas show mild concerns that warrant monitoring. Consider lifestyle modifications and regular follow-up assessments.';
      case 'high':
        return 'Results indicate significant concerns that require professional evaluation. We strongly recommend consulting with a healthcare provider specializing in cognitive health.';
      default:
        return '';
    }
  };

  const getRecommendations = () => {
    const baseRecommendations = [
      {
        type: 'normal',
        title: 'Maintain Healthy Lifestyle',
        text: 'Continue regular exercise, balanced diet, and adequate sleep to support cognitive health.'
      },
      {
        type: 'normal',
        title: 'Mental Stimulation',
        text: 'Engage in activities that challenge your brain: puzzles, reading, learning new skills, or social interactions.'
      }
    ];

    if (riskLevel === 'moderate' || riskLevel === 'high') {
      baseRecommendations.push(
        {
          type: 'moderate',
          title: 'Professional Consultation',
          text: 'Schedule an appointment with a neurologist or geriatrician for comprehensive evaluation.'
        },
        {
          type: 'moderate',
          title: 'Regular Monitoring',
          text: 'Consider quarterly cognitive assessments to track changes over time.'
        }
      );
    }

    if (riskLevel === 'high') {
      baseRecommendations.push(
        {
          type: 'urgent',
          title: 'Immediate Medical Attention',
          text: 'Seek prompt evaluation from a healthcare professional. Early intervention can significantly improve outcomes.'
        }
      );
    }

    return baseRecommendations;
  };

  const handleDownloadReport = () => {
    // In a real app, this would generate and download a PDF report
    console.log('Downloading report...');
  };

  const handleShareResults = () => {
    // In a real app, this would share results with healthcare providers
    console.log('Sharing results...');
  };

  const handleEmailResults = () => {
    // In a real app, this would email results to the patient
    console.log('Emailing results...');
  };

  if (isLoading) {
    return (
      <ResultsContainer ref={containerRef}>
        <Header>
          <Title>Loading Results...</Title>
          <Subtitle>
            Analyzing your assessment data with AI
          </Subtitle>
        </Header>
        <div style={{ textAlign: 'center', padding: '4rem' }}>
          <div style={{ 
            width: '60px', 
            height: '60px', 
            border: '4px solid #333333',
            borderTop: '4px solid #00ff88',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite',
            margin: '0 auto 2rem'
          }} />
          <p style={{ color: '#cccccc', fontSize: '1.1rem' }}>
            Processing your assessment with our AI model...
          </p>
        </div>
      </ResultsContainer>
    );
  }

  return (
    <ResultsContainer ref={containerRef}>
      <Header>
        <Title>Assessment Results</Title>
        <Subtitle>
          {aiPrediction && !aiPrediction.error ? 
            'AI-powered analysis of your cognitive assessment and risk evaluation' :
            'Comprehensive analysis of your cognitive assessment and risk evaluation'
          }
        </Subtitle>
        {aiPrediction && !aiPrediction.error && (
          <div style={{ 
            background: 'rgba(0, 255, 136, 0.1)', 
            border: '1px solid #00ff88', 
            borderRadius: '8px', 
            padding: '1rem', 
            marginTop: '1rem',
            textAlign: 'center'
          }}>
            <p style={{ color: '#00ff88', fontWeight: '600', margin: 0 }}>
              🤖 AI Model Confidence: {aiPrediction.confidence}%
            </p>
            <p style={{ color: '#cccccc', fontSize: '0.9rem', margin: '0.5rem 0 0 0' }}>
              Based on {aiPrediction.features_used} assessment factors
            </p>
          </div>
        )}
      </Header>

      <RiskScoreCard riskLevel={riskLevel}>
        <RiskScore riskLevel={riskLevel}>{riskScore}%</RiskScore>
        <RiskLabel>
          {riskLevel === 'low' ? 'Low Risk' : riskLevel === 'moderate' ? 'Moderate Risk' : 'High Risk'}
        </RiskLabel>
        <RiskDescription>{getRiskDescription()}</RiskDescription>
      </RiskScoreCard>

      <ChartsGrid>
        <ChartCard>
          <ChartTitle>
            <Brain size={20} />
            Cognitive Performance
          </ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={cognitiveScores}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="name" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111111', 
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
              <Bar dataKey="score" fill="#00ff88" radius={[4, 4, 0, 0]} />
              <Bar dataKey="baseline" fill="#333333" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard>
          <ChartTitle>
            <TrendingUp size={20} />
            Speech Analysis
          </ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={speechAnalysis}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="name" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111111', 
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
              <Bar dataKey="score" fill="#00cc6a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard>
          <ChartTitle>
            <AlertTriangle size={20} />
            Risk Distribution
          </ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111111', 
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard>
          <ChartTitle>
            <TrendingDown size={20} />
            Performance Trend
          </ChartTitle>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#333333" />
              <XAxis dataKey="month" stroke="#cccccc" />
              <YAxis stroke="#cccccc" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#111111', 
                  border: '1px solid #333333',
                  borderRadius: '8px',
                  color: '#ffffff'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#00ff88" 
                strokeWidth={3}
                dot={{ fill: '#00ff88', strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </ChartsGrid>

      <RecommendationsSection>
        <ChartTitle>
          <CheckCircle size={20} />
          Recommendations
        </ChartTitle>
        {getRecommendations().map((rec, index) => (
          <RecommendationCard key={index}>
            <RecommendationIcon type={rec.type}>
              {rec.type === 'urgent' ? <AlertTriangle size={20} /> : 
               rec.type === 'moderate' ? <TrendingUp size={20} /> : 
               <CheckCircle size={20} />}
            </RecommendationIcon>
            <RecommendationContent>
              <RecommendationTitle>{rec.title}</RecommendationTitle>
              <RecommendationText>{rec.text}</RecommendationText>
            </RecommendationContent>
          </RecommendationCard>
        ))}
      </RecommendationsSection>

      <ActionButtons>
        <ActionButton variant="primary" onClick={handleDownloadReport}>
          <Download size={18} />
          Download Report
        </ActionButton>
        <ActionButton variant="outline" onClick={handleShareResults}>
          <Share2 size={18} />
          Share with Doctor
        </ActionButton>
        <ActionButton variant="secondary" onClick={handleEmailResults}>
          <Mail size={18} />
          Email Results
        </ActionButton>
      </ActionButtons>
    </ResultsContainer>
  );
};

export default Results;

