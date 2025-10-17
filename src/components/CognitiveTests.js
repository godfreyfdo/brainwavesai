import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { Brain, Clock, RotateCcw, ArrowRight } from 'lucide-react';

const CognitiveContainer = styled.div`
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

const TestGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`;

const TestCard = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #00ff88, #00cc6a);
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover {
    transform: translateY(-5px);
    border-color: #00ff88;
    box-shadow: 0 20px 40px rgba(0, 255, 136, 0.1);

    &::before {
      transform: scaleX(1);
    }
  }

  &.active {
    border-color: #00ff88;
    background: rgba(0, 255, 136, 0.05);
  }
`;

const TestIcon = styled.div`
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #00ff88, #00cc6a);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: #000000;
`;

const TestTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
`;

const TestDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const TestDuration = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #00ff88;
  font-weight: 600;
`;

const TestModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 2rem;
`;

const ModalContent = styled.div`
  background: #111111;
  border: 1px solid #333333;
  border-radius: 20px;
  padding: 3rem;
  max-width: 600px;
  width: 100%;
  max-height: 80vh;
  overflow-y: auto;
  position: relative;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #cccccc;
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #00ff88;
  }
`;

const ModalTitle = styled.h2`
  font-size: 2rem;
  font-weight: 800;
  color: #00ff88;
  margin-bottom: 1rem;
`;

const ModalDescription = styled.p`
  color: #cccccc;
  margin-bottom: 2rem;
  line-height: 1.6;
`;

const TestArea = styled.div`
  background: #000000;
  border: 1px solid #333333;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  min-height: 300px;
`;

const QuestionText = styled.div`
  font-size: 1.2rem;
  color: #ffffff;
  margin-bottom: 1.5rem;
  line-height: 1.6;
`;

const AnswerInput = styled.input`
  width: 100%;
  padding: 1rem;
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  color: #ffffff;
  font-size: 1rem;
  margin-bottom: 1rem;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: #00ff88;
    box-shadow: 0 0 15px rgba(0, 255, 136, 0.2);
  }
`;

const AnswerGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
`;

const AnswerButton = styled.button`
  padding: 1rem;
  background: #111111;
  border: 1px solid #333333;
  border-radius: 8px;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 1rem;

  &:hover {
    border-color: #00ff88;
    background: rgba(0, 255, 136, 0.1);
  }

  &.selected {
    border-color: #00ff88;
    background: rgba(0, 255, 136, 0.2);
    color: #00ff88;
  }
`;

const TestControls = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2rem;
`;

const ProgressInfo = styled.div`
  color: #cccccc;
  font-weight: 500;
`;

const ControlButton = styled.button`
  background: linear-gradient(135deg, #00ff88, #00cc6a);
  color: #000000;
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;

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

const ResultsSection = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  margin-top: 2rem;
`;

const ScoreCard = styled.div`
  background: #111111;
  border: 1px solid #333333;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 1rem;
  text-align: center;
`;

const ScoreValue = styled.div`
  font-size: 2rem;
  font-weight: 900;
  color: #00ff88;
  margin-bottom: 0.5rem;
`;

const ScoreLabel = styled.div`
  color: #cccccc;
  font-weight: 500;
`;

const CognitiveTests = () => {
  const [selectedTest, setSelectedTest] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [testResults, setTestResults] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const containerRef = useRef();
  const intervalRef = useRef();

  const tests = [
    {
      id: 'memory',
      title: 'Memory Test',
      description: 'Assess short-term and working memory through recall exercises',
      duration: '5 minutes',
      icon: Brain,
      questions: [
        {
          type: 'recall',
          question: 'I will show you 5 words. Please remember them: Apple, Car, Book, Tree, Ocean. Now, what were the 5 words?',
          correct: ['Apple', 'Car', 'Book', 'Tree', 'Ocean'],
          timeLimit: 60
        },
        {
          type: 'sequence',
          question: 'Repeat this sequence of numbers: 3-7-1-9-4',
          correct: '3-7-1-9-4',
          timeLimit: 30
        },
        {
          type: 'delayed',
          question: 'Earlier I asked you to remember 5 words. Can you recall them now?',
          correct: ['Apple', 'Car', 'Book', 'Tree', 'Ocean'],
          timeLimit: 60
        }
      ]
    },
    {
      id: 'attention',
      title: 'Attention Test',
      description: 'Evaluate sustained attention and focus capabilities',
      duration: '3 minutes',
      icon: Clock,
      questions: [
        {
          type: 'stroop',
          question: 'What color is this text? (Ignore the word meaning)',
          text: 'RED',
          color: 'blue',
          correct: 'blue',
          timeLimit: 10
        },
        {
          type: 'counting',
          question: 'Count backwards from 100 by 7s. Start now.',
          correct: '93, 86, 79, 72, 65, 58, 51, 44, 37, 30',
          timeLimit: 60
        }
      ]
    },
    {
      id: 'language',
      title: 'Language Test',
      description: 'Test verbal fluency and language comprehension',
      duration: '4 minutes',
      icon: Brain,
      questions: [
        {
          type: 'fluency',
          question: 'Name as many animals as you can in 60 seconds.',
          timeLimit: 60,
          scoring: 'count'
        },
        {
          type: 'naming',
          question: 'What is this object called?',
          image: '🔑',
          correct: 'key',
          timeLimit: 10
        }
      ]
    },
    {
      id: 'executive',
      title: 'Executive Function',
      description: 'Assess planning, problem-solving, and cognitive flexibility',
      duration: '6 minutes',
      icon: Brain,
      questions: [
        {
          type: 'trails',
          question: 'Connect the numbers and letters in order: 1-A-2-B-3-C-4-D',
          correct: '1-A-2-B-3-C-4-D',
          timeLimit: 90
        },
        {
          type: 'clock',
          question: 'Draw a clock showing 2:45',
          timeLimit: 60,
          scoring: 'visual'
        }
      ]
    }
  ];

  useEffect(() => {
    gsap.fromTo(containerRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && selectedTest) {
      handleNextQuestion();
    }

    return () => clearInterval(intervalRef.current);
  }, [timeRemaining]);

  const startTest = (test) => {
    setSelectedTest(test);
    setCurrentQuestion(0);
    setAnswers({});
    setTestResults(null);
    setTimeRemaining(test.questions[0].timeLimit);
  };

  const handleAnswer = (answer) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: answer
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < selectedTest.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setTimeRemaining(selectedTest.questions[currentQuestion + 1].timeLimit);
    } else {
      completeTest();
    }
  };

  const completeTest = () => {
    // Calculate score based on answers
    let score = 0;
    let totalQuestions = selectedTest.questions.length;

    selectedTest.questions.forEach((question, index) => {
      const answer = answers[index];
      if (question.type === 'recall' || question.type === 'delayed') {
        const correctCount = question.correct.filter(word => 
          answer && answer.toLowerCase().includes(word.toLowerCase())
        ).length;
        score += (correctCount / question.correct.length) * 100;
      } else if (question.type === 'sequence' || question.type === 'stroop') {
        score += answer === question.correct ? 100 : 0;
      } else if (question.type === 'fluency') {
        const wordCount = answer ? answer.split(',').length : 0;
        score += Math.min(wordCount * 5, 100); // 5 points per word, max 100
      } else {
        score += 50; // Partial credit for attempted questions
      }
    });

    const finalScore = Math.round(score / totalQuestions);
    
    setTestResults({
      score: finalScore,
      category: getScoreCategory(finalScore),
      recommendations: getRecommendations(finalScore)
    });
  };

  const getScoreCategory = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Fair';
    if (score >= 60) return 'Below Average';
    return 'Concerning';
  };

  const getRecommendations = (score) => {
    if (score >= 80) {
      return 'Your cognitive performance is within normal range. Continue maintaining a healthy lifestyle.';
    } else if (score >= 60) {
      return 'Consider lifestyle modifications and regular cognitive exercises. Monitor for changes.';
    } else {
      return 'We recommend consulting with a healthcare professional for further evaluation.';
    }
  };

  const resetTest = () => {
    setSelectedTest(null);
    setCurrentQuestion(0);
    setAnswers({});
    setTestResults(null);
    setTimeRemaining(0);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderQuestion = () => {
    if (!selectedTest) return null;

    const question = selectedTest.questions[currentQuestion];
    const currentAnswer = answers[currentQuestion];

    return (
      <TestArea>
        <QuestionText>{question.question}</QuestionText>
        
        {question.type === 'recall' || question.type === 'delayed' ? (
          <AnswerInput
            type="text"
            placeholder="Type your answer here..."
            value={currentAnswer || ''}
            onChange={(e) => handleAnswer(e.target.value)}
          />
        ) : question.type === 'sequence' ? (
          <AnswerInput
            type="text"
            placeholder="Enter the sequence..."
            value={currentAnswer || ''}
            onChange={(e) => handleAnswer(e.target.value)}
          />
        ) : question.type === 'stroop' ? (
          <div>
            <div style={{ 
              color: question.color, 
              fontSize: '2rem', 
              fontWeight: 'bold',
              marginBottom: '1rem'
            }}>
              {question.text}
            </div>
            <AnswerGrid>
              {['red', 'blue', 'green', 'yellow'].map(color => (
                <AnswerButton
                  key={color}
                  className={currentAnswer === color ? 'selected' : ''}
                  onClick={() => handleAnswer(color)}
                >
                  {color}
                </AnswerButton>
              ))}
            </AnswerGrid>
          </div>
        ) : question.type === 'fluency' ? (
          <AnswerInput
            type="text"
            placeholder="List animals separated by commas..."
            value={currentAnswer || ''}
            onChange={(e) => handleAnswer(e.target.value)}
          />
        ) : (
          <AnswerInput
            type="text"
            placeholder="Enter your answer..."
            value={currentAnswer || ''}
            onChange={(e) => handleAnswer(e.target.value)}
          />
        )}

        <TestControls>
          <ProgressInfo>
            Question {currentQuestion + 1} of {selectedTest.questions.length}
            {timeRemaining > 0 && ` • Time: ${formatTime(timeRemaining)}`}
          </ProgressInfo>
          <ControlButton onClick={handleNextQuestion}>
            {currentQuestion < selectedTest.questions.length - 1 ? 'Next' : 'Complete'}
            <ArrowRight size={16} />
          </ControlButton>
        </TestControls>
      </TestArea>
    );
  };

  if (selectedTest && !testResults) {
    return (
      <TestModal>
        <ModalContent>
          <CloseButton onClick={resetTest}>×</CloseButton>
          <ModalTitle>{selectedTest.title}</ModalTitle>
          <ModalDescription>{selectedTest.description}</ModalDescription>
          {renderQuestion()}
        </ModalContent>
      </TestModal>
    );
  }

  if (testResults) {
    return (
      <TestModal>
        <ModalContent>
          <CloseButton onClick={resetTest}>×</CloseButton>
          <ModalTitle>Test Results</ModalTitle>
          
          <ResultsSection>
            <ScoreCard>
              <ScoreValue>{testResults.score}%</ScoreValue>
              <ScoreLabel>{testResults.category}</ScoreLabel>
            </ScoreCard>
            
            <div style={{ color: '#cccccc', lineHeight: '1.6' }}>
              {testResults.recommendations}
            </div>
          </ResultsSection>

          <ControlButton onClick={resetTest} style={{ marginTop: '2rem' }}>
            <RotateCcw size={16} />
            Take Another Test
          </ControlButton>
        </ModalContent>
      </TestModal>
    );
  }

  return (
    <CognitiveContainer ref={containerRef}>
      <Header>
        <Title>Cognitive Assessment</Title>
        <Subtitle>
          Comprehensive cognitive tests to evaluate memory, attention, language, and executive function
        </Subtitle>
      </Header>

      <TestGrid>
        {tests.map((test) => (
          <TestCard
            key={test.id}
            onClick={() => startTest(test)}
          >
            <TestIcon>
              <test.icon size={28} />
            </TestIcon>
            <TestTitle>{test.title}</TestTitle>
            <TestDescription>{test.description}</TestDescription>
            <TestDuration>
              <Clock size={16} />
              {test.duration}
            </TestDuration>
          </TestCard>
        ))}
      </TestGrid>
    </CognitiveContainer>
  );
};

export default CognitiveTests;

