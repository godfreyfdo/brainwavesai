import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { Mic, MicOff, RotateCcw, Languages, Brain } from 'lucide-react';

const SpeechContainer = styled.div`
  padding: 8rem 2rem 4rem;
  max-width: 1000px;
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

const AnalysisGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const RecordingSection = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const RecordingButton = styled.button`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: none;
  background: ${props => props.recording ? 'linear-gradient(135deg, #ff4444, #cc0000)' : 'linear-gradient(135deg, #00ff88, #00cc6a)'};
  color: #000000;
  font-size: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 1rem auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(0, 255, 136, 0.3);

  &:hover {
    transform: scale(1.1);
    box-shadow: 0 15px 40px rgba(0, 255, 136, 0.4);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const RecordingStatus = styled.div`
  color: ${props => props.recording ? '#ff4444' : '#00ff88'};
  font-weight: 600;
  margin-top: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const RecordingTime = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin: 1rem 0;
`;

const LanguageSelector = styled.select`
  background: #111111;
  color: #ffffff;
  border: 1px solid #333333;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  cursor: pointer;
  margin: 1rem 0;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00ff88;
    box-shadow: 0 0 10px rgba(0, 255, 136, 0.2);
  }

  &:focus {
    outline: none;
    border-color: #00ff88;
    box-shadow: 0 0 15px rgba(0, 255, 136, 0.3);
  }
`;

const TranscriptionSection = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
`;

const TranscriptionText = styled.div`
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  padding: 1rem;
  min-height: 200px;
  color: #ffffff;
  font-size: 1rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  white-space: pre-wrap;
`;

const AnalysisResults = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  margin-top: 2rem;
`;

const MetricCard = styled.div`
  background: #111111;
  border: 1px solid #333333;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  transition: all 0.3s ease;

  &:hover {
    border-color: #00ff88;
    box-shadow: 0 5px 20px rgba(0, 255, 136, 0.1);
  }
`;

const MetricTitle = styled.h3`
  color: #00ff88;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const MetricValue = styled.div`
  color: #ffffff;
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const MetricDescription = styled.p`
  color: #cccccc;
  font-size: 0.9rem;
  line-height: 1.4;
`;

const ProgressBar = styled.div`
  width: 100%;
  height: 8px;
  background: #333333;
  border-radius: 4px;
  overflow: hidden;
  margin-top: 0.5rem;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #00ff88, #00cc6a);
  border-radius: 4px;
  transition: width 0.5s ease;
  width: ${props => props.progress}%;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-top: 1rem;
`;

const ControlButton = styled.button`
  background: #333333;
  color: #ffffff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: #00ff88;
    color: #000000;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SpeechAnalysis = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcription, setTranscription] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const containerRef = useRef();
  const intervalRef = useRef();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'es', name: 'Español (Spanish)' },
    { code: 'fr', name: 'Français (French)' },
    { code: 'de', name: 'Deutsch (German)' },
    { code: 'zh', name: '中文 (Chinese)' },
    { code: 'ja', name: '日本語 (Japanese)' },
    { code: 'ar', name: 'العربية (Arabic)' },
    { code: 'pt', name: 'Português (Portuguese)' },
    { code: 'ru', name: 'Русский (Russian)' }
  ];

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (isRecording) {
      intervalRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRecording]);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    setTranscription('');
    setAnalysisResults(null);
    
    // Simulate speech recognition
    setTimeout(() => {
      const sampleTranscription = `Hello, my name is John. I am 65 years old and I live in New York. I have been experiencing some memory problems lately. Sometimes I forget where I put my keys or I can't remember what I had for breakfast. My family has noticed that I repeat myself sometimes and I get confused about dates and times. I used to be very good at remembering names and faces, but now I struggle with that. I'm worried about these changes and I want to understand what might be causing them.`;
      setTranscription(sampleTranscription);
    }, 3000);
  };

  const stopRecording = () => {
    setIsRecording(false);
    analyzeSpeech();
  };

  const analyzeSpeech = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      const results = {
        fluency: {
          score: 75,
          description: "Speech shows some hesitations and repetitions"
        },
        vocabulary: {
          score: 82,
          description: "Good vocabulary range with appropriate word choice"
        },
        grammar: {
          score: 88,
          description: "Generally correct grammar with minor errors"
        },
        coherence: {
          score: 70,
          description: "Some difficulty maintaining topic coherence"
        },
        memory: {
          score: 65,
          description: "Multiple references to memory difficulties"
        },
        emotional: {
          score: 60,
          description: "Shows concern and awareness of cognitive changes"
        }
      };
      
      setAnalysisResults(results);
      setIsAnalyzing(false);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const resetAnalysis = () => {
    setTranscription('');
    setAnalysisResults(null);
    setRecordingTime(0);
  };

  return (
    <SpeechContainer ref={containerRef}>
      <Header>
        <Title>Speech Analysis</Title>
        <Subtitle>
          Advanced AI-powered speech pattern analysis to detect early cognitive changes
        </Subtitle>
      </Header>

      <AnalysisGrid>
        <RecordingSection>
          <SectionTitle>
            <Mic size={24} />
            Voice Recording
          </SectionTitle>
          
          <LanguageSelector
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </LanguageSelector>

          <RecordingButton
            recording={isRecording}
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isAnalyzing}
          >
            {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
          </RecordingButton>

          <RecordingStatus recording={isRecording}>
            {isRecording ? (
              <>
                <div style={{ width: '10px', height: '10px', background: '#ff4444', borderRadius: '50%', animation: 'pulse 1s infinite' }} />
                Recording...
              </>
            ) : (
              <>
                <div style={{ width: '10px', height: '10px', background: '#00ff88', borderRadius: '50%' }} />
                Ready to Record
              </>
            )}
          </RecordingStatus>

          {recordingTime > 0 && (
            <RecordingTime>{formatTime(recordingTime)}</RecordingTime>
          )}

          <ButtonGroup>
            <ControlButton onClick={resetAnalysis} disabled={isRecording}>
              <RotateCcw size={16} />
              Reset
            </ControlButton>
          </ButtonGroup>
        </RecordingSection>

        <TranscriptionSection>
          <SectionTitle>
            <Languages size={24} />
            Transcription
          </SectionTitle>
          
          <TranscriptionText>
            {transcription || 'Transcription will appear here after recording...'}
          </TranscriptionText>

          {isAnalyzing && (
            <div style={{ textAlign: 'center', color: '#00ff88' }}>
              <Brain size={24} style={{ animation: 'spin 1s linear infinite' }} />
              <p>Analyzing speech patterns...</p>
            </div>
          )}
        </TranscriptionSection>
      </AnalysisGrid>

      {analysisResults && (
        <AnalysisResults>
          <SectionTitle>
            <Brain size={24} />
            Analysis Results
          </SectionTitle>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {Object.entries(analysisResults).map(([metric, data]) => (
              <MetricCard key={metric}>
                <MetricTitle>{metric.charAt(0).toUpperCase() + metric.slice(1)}</MetricTitle>
                <MetricValue>{data.score}%</MetricValue>
                <ProgressBar>
                  <ProgressFill progress={data.score} />
                </ProgressBar>
                <MetricDescription>{data.description}</MetricDescription>
              </MetricCard>
            ))}
          </div>
        </AnalysisResults>
      )}

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </SpeechContainer>
  );
};

export default SpeechAnalysis;

