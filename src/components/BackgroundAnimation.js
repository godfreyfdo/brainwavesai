import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import styled from 'styled-components';

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
`;

const Particle = styled.div`
  position: absolute;
  width: 2px;
  height: 2px;
  background: #00ff88;
  border-radius: 50%;
  opacity: 0.3;
`;

const GridLine = styled.div`
  position: absolute;
  background: linear-gradient(90deg, transparent, #00ff88, transparent);
  opacity: 0.1;
`;

const GridLineVertical = styled(GridLine)`
  width: 1px;
  height: 100%;
`;

const GridLineHorizontal = styled(GridLine)`
  height: 1px;
  width: 100%;
`;

const BackgroundAnimation = () => {
  const particlesRef = useRef([]);
  const gridRef = useRef([]);

  useEffect(() => {
    // Create floating particles
    const createParticles = () => {
      for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '2px';
        particle.style.height = '2px';
        particle.style.background = '#00ff88';
        particle.style.borderRadius = '50%';
        particle.style.opacity = '0.3';
        particle.style.left = Math.random() * window.innerWidth + 'px';
        particle.style.top = Math.random() * window.innerHeight + 'px';
        
        document.querySelector('[data-background]').appendChild(particle);
        particlesRef.current.push(particle);

        // Animate particles
        gsap.to(particle, {
          y: Math.random() * 200 - 100,
          x: Math.random() * 200 - 100,
          duration: Math.random() * 10 + 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }
    };

    // Create grid lines
    const createGrid = () => {
      const container = document.querySelector('[data-background]');
      
      // Vertical lines
      for (let i = 0; i < 20; i++) {
        const line = document.createElement('div');
        line.style.position = 'absolute';
        line.style.width = '1px';
        line.style.height = '100%';
        line.style.background = 'linear-gradient(180deg, transparent, #00ff88, transparent)';
        line.style.opacity = '0.1';
        line.style.left = (i * window.innerWidth / 20) + 'px';
        line.style.top = '0';
        
        container.appendChild(line);
        gridRef.current.push(line);
      }

      // Horizontal lines
      for (let i = 0; i < 15; i++) {
        const line = document.createElement('div');
        line.style.position = 'absolute';
        line.style.height = '1px';
        line.style.width = '100%';
        line.style.background = 'linear-gradient(90deg, transparent, #00ff88, transparent)';
        line.style.opacity = '0.1';
        line.style.left = '0';
        line.style.top = (i * window.innerHeight / 15) + 'px';
        
        container.appendChild(line);
        gridRef.current.push(line);
      }
    };

    createParticles();
    createGrid();

    // Animate grid lines
    gsap.to(gridRef.current, {
      opacity: 0.2,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 0.1
    });

    return () => {
      // Cleanup
      particlesRef.current.forEach(particle => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      });
      gridRef.current.forEach(line => {
        if (line.parentNode) {
          line.parentNode.removeChild(line);
        }
      });
    };
  }, []);

  return <BackgroundContainer data-background />;
};

export default BackgroundAnimation;


