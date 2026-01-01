import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ScrollSection = ({ children, delay = 0, direction = 'up' }) => {
  const [ref, isVisible] = useScrollAnimation({ once: true, threshold: 0.1 });

  const getAnimationClass = () => {
    if (!isVisible) return '';
    
    const baseClass = 'scroll-animate visible';
    const directionClass = {
      up: 'scroll-fade-up',
      left: 'scroll-fade-left',
      right: 'scroll-fade-right',
      zoom: 'scroll-zoom',
    };
    
    return `${baseClass} ${directionClass[direction] || directionClass.up}`;
  };

  return (
    <div
      ref={ref}
      className={getAnimationClass()}
      style={{
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
};

export default ScrollSection;



