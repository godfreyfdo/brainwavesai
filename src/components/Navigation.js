import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { Brain, Mic, TestTube, BarChart3, Home } from 'lucide-react';

// BrainWaves.AI Logo Component
const BrainWavesLogo = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Circle */}
    <circle cx="50" cy="50" r="45" stroke="#000000" strokeWidth="3" fill="none"/>
    
    {/* Brain Silhouette */}
    <path d="M25 35 C25 25, 35 20, 45 25 C50 20, 55 20, 60 25 C70 25, 75 35, 75 45 C75 55, 70 65, 60 70 C55 75, 50 75, 45 70 C35 75, 25 65, 25 55 Z" 
          fill="#000000" 
          stroke="#000000" 
          strokeWidth="1"/>
    
    {/* Brain Surface Details */}
    <path d="M30 40 C35 35, 40 35, 45 40" stroke="#ffffff" strokeWidth="1" fill="none"/>
    <path d="M55 40 C60 35, 65 35, 70 40" stroke="#ffffff" strokeWidth="1" fill="none"/>
    <path d="M30 50 C35 45, 40 45, 45 50" stroke="#ffffff" strokeWidth="1" fill="none"/>
    <path d="M55 50 C60 45, 65 45, 70 50" stroke="#ffffff" strokeWidth="1" fill="none"/>
    <path d="M30 60 C35 55, 40 55, 45 60" stroke="#ffffff" strokeWidth="1" fill="none"/>
    <path d="M55 60 C60 55, 65 55, 70 60" stroke="#ffffff" strokeWidth="1" fill="none"/>
    
    {/* Central W Element */}
    <path d="M40 45 L42 55 L45 50 L48 55 L50 45" stroke="#ffffff" strokeWidth="2" fill="none"/>
    
    {/* External Sensors */}
    <circle cx="20" cy="40" r="2" fill="#000000"/>
    <circle cx="20" cy="60" r="2" fill="#000000"/>
    <circle cx="80" cy="40" r="2" fill="#000000"/>
    <circle cx="80" cy="60" r="2" fill="#000000"/>
    
    {/* Input/Output Wires */}
    <line x1="10" y1="50" x2="25" y2="50" stroke="#000000" strokeWidth="3"/>
    <line x1="75" y1="50" x2="90" y2="50" stroke="#000000" strokeWidth="3"/>
    
    {/* Active Sensor (Green) */}
    <circle cx="88" cy="50" r="3" fill="#00ff88"/>
  </svg>
);

const NavContainer = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid #333333;
  padding: 1rem 2rem;
`;

const NavContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: #00ff88;
  font-size: 1.5rem;
  font-weight: 800;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    text-shadow: 0 0 20px #00ff88;
  }
`;

const LogoText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
`;

const BrandName = styled.span`
  font-size: 1.5rem;
  font-weight: 800;
  color: #00ff88;
  
  .ai-part {
    color: #20b2aa;
  }
`;

const Tagline = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  color: #ffffff;
  opacity: 0.8;
`;

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  color: #ffffff;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(0, 255, 136, 0.1), transparent);
    transition: left 0.5s ease;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    color: #00ff88;
    background: rgba(0, 255, 136, 0.1);
    transform: translateY(-2px);
  }

  &.active {
    color: #00ff88;
    background: rgba(0, 255, 136, 0.2);
    box-shadow: 0 0 20px rgba(0, 255, 136, 0.3);
  }
`;

const LanguageSelector = styled.select`
  background: #111111;
  color: #ffffff;
  border: 1px solid #333333;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.9rem;
  cursor: pointer;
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

const Navigation = () => {
  const location = useLocation();
  const navRef = useRef();

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    );
  }, []);

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/assessment', label: 'Assessment', icon: Brain },
    { path: '/speech', label: 'Speech Analysis', icon: Mic },
    { path: '/cognitive', label: 'Cognitive Tests', icon: TestTube },
    { path: '/results', label: 'Results', icon: BarChart3 }
  ];

  return (
    <NavContainer ref={navRef}>
      <NavContent>
        <Logo to="/">
          <BrainWavesLogo size={40} />
          <LogoText>
            <BrandName>
              BrainWaves<span className="ai-part">.AI</span>
            </BrandName>
            <Tagline>Early Dementia Detection</Tagline>
          </LogoText>
        </Logo>
        
        <NavLinks>
          {navItems.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={location.pathname === path ? 'active' : ''}
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
          
          <LanguageSelector>
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="de">Deutsch</option>
            <option value="zh">中文</option>
            <option value="ja">日本語</option>
          </LanguageSelector>
        </NavLinks>
      </NavContent>
    </NavContainer>
  );
};

export default Navigation;


