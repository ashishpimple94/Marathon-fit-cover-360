import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ScrollSection = ({ children, delay = 0, direction = 'up', once = true }) => {
  const [ref, isVisible] = useScrollAnimation({ once, threshold: 0.15 });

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
        willChange: 'opacity, transform',
        backfaceVisibility: 'hidden',
      }}
    >
      {children}
    </div>
  );
};

export default ScrollSection;



