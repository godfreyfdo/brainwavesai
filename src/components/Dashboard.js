import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import styled from 'styled-components';
import { Brain, Mic, TestTube, BarChart3, ArrowRight } from 'lucide-react';

const DashboardContainer = styled.div`
  padding: 8rem 2rem 4rem;
  max-width: 1200px;
  margin: 0 auto;
  min-height: 100vh;
`;

const HeroSection = styled.section`
  text-align: center;
  margin-bottom: 6rem;
`;

const HeroTitle = styled.h1`
  font-size: 4rem;
  font-weight: 900;
  background: linear-gradient(135deg, #00ff88, #00cc6a, #00994d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
  line-height: 1.1;
`;

const HeroSubtitle = styled.p`
  font-size: 1.5rem;
  color: #cccccc;
  margin-bottom: 3rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #00ff88, #00cc6a);
  color: #000000;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0, 255, 136, 0.3);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 40px rgba(0, 255, 136, 0.4);
  }
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 6rem;
`;

const FeatureCard = styled.div`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 16px;
  padding: 2rem;
  transition: all 0.3s ease;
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
`;

const FeatureIcon = styled.div`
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

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 1rem;
`;

const FeatureDescription = styled.p`
  color: #cccccc;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const FeatureLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #00ff88;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    gap: 1rem;
  }
`;

const StatsSection = styled.section`
  background: rgba(17, 17, 17, 0.8);
  border: 1px solid #333333;
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
`;

const StatsTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffffff;
  margin-bottom: 3rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-size: 3rem;
  font-weight: 900;
  color: #00ff88;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: #cccccc;
  font-weight: 500;
`;

const Dashboard = () => {
  const heroRef = useRef();
  const featuresRef = useRef();
  const statsRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(heroRef.current.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
    )
    .fromTo(featuresRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" },
      "-=0.5"
    )
    .fromTo(statsRef.current.children,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: "back.out(1.7)" },
      "-=0.3"
    );
  }, []);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Assessment",
      description: "Advanced machine learning algorithms analyze cognitive patterns and behavioral indicators to detect early signs of dementia.",
      link: "/assessment"
    },
    {
      icon: Mic,
      title: "Speech Analysis",
      description: "Comprehensive speech pattern analysis including fluency, vocabulary, and linguistic complexity assessment.",
      link: "/speech"
    },
    {
      icon: TestTube,
      title: "Cognitive Testing",
      description: "Interactive cognitive tasks designed to evaluate memory, attention, and executive function capabilities.",
      link: "/cognitive"
    },
    {
      icon: BarChart3,
      title: "Risk Scoring",
      description: "Detailed risk assessment with clinical referral recommendations based on comprehensive analysis results.",
      link: "/results"
    }
  ];

  const stats = [
    { number: "95%", label: "Accuracy Rate" },
    { number: "10K+", label: "Assessments Completed" },
    { number: "15+", label: "Languages Supported" },
    { number: "24/7", label: "Available Support" }
  ];

  return (
    <DashboardContainer>
      <HeroSection ref={heroRef}>
        <HeroTitle>Early Dementia Detection</HeroTitle>
        <HeroSubtitle>
          Advanced AI-powered screening tool that analyzes speech, behavior, and cognitive patterns 
          to detect early signs of dementia with unprecedented accuracy.
        </HeroSubtitle>
        <CTAButton to="/assessment">
          Start Assessment
          <ArrowRight size={20} />
        </CTAButton>
      </HeroSection>

      <FeaturesGrid ref={featuresRef}>
        {features.map((feature, index) => (
          <FeatureCard key={index}>
            <FeatureIcon>
              <feature.icon size={28} />
            </FeatureIcon>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
            <FeatureLink to={feature.link}>
              Learn More
              <ArrowRight size={16} />
            </FeatureLink>
          </FeatureCard>
        ))}
      </FeaturesGrid>

      <StatsSection ref={statsRef}>
        <StatsTitle>Trusted by Healthcare Professionals</StatsTitle>
        <StatsGrid>
          {stats.map((stat, index) => (
            <StatItem key={index}>
              <StatNumber>{stat.number}</StatNumber>
              <StatLabel>{stat.label}</StatLabel>
            </StatItem>
          ))}
        </StatsGrid>
      </StatsSection>
    </DashboardContainer>
  );
};

export default Dashboard;

