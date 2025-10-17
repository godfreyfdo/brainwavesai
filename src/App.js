import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { gsap } from 'gsap';
import styled from 'styled-components';
import Dashboard from './components/Dashboard';
import Assessment from './components/Assessment';
import SpeechAnalysis from './components/SpeechAnalysis';
import CognitiveTests from './components/CognitiveTests';
import Results from './components/Results';
import Navigation from './components/Navigation';
import BackgroundAnimation from './components/BackgroundAnimation';

const AppContainer = styled.div`
  min-height: 100vh;
  background: #000000;
  position: relative;
  overflow-x: hidden;
`;

const MainContent = styled.main`
  position: relative;
  z-index: 2;
  min-height: 100vh;
`;

function App() {
  useEffect(() => {
    // Initialize GSAP animations
    gsap.fromTo("body", 
      { opacity: 0 }, 
      { opacity: 1, duration: 1, ease: "power2.out" }
    );
  }, []);

  return (
    <Router>
      <AppContainer>
        <BackgroundAnimation />
        <Navigation />
        <MainContent>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/speech" element={<SpeechAnalysis />} />
            <Route path="/cognitive" element={<CognitiveTests />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </MainContent>
      </AppContainer>
    </Router>
  );
}

export default App;
