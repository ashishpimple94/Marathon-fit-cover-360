import { useEffect, useRef, useState } from 'react';

export const useScrollAnimation = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Clear any pending timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        // Add small debounce to prevent rapid flickering
        timeoutRef.current = setTimeout(() => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (options.once !== false) { // Default true
              observer.unobserve(entry.target);
            }
          } else if (options.once === false) {
            setIsVisible(false);
          }
        }, 50); // 50ms debounce
      },
      {
        threshold: options.threshold || 0.15, // Increased threshold for better detection
        rootMargin: options.rootMargin || '-30px 0px -30px 0px', // Better margins
      }
    );

    const currentElement = ref.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [options.once, options.threshold, options.rootMargin]);

  return [ref, isVisible];
};

// High-end scroll reveal component
export const ScrollReveal = ({ children, animation = 'fadeInUp', delay = 0, className = '' }) => {
  const [ref, isVisible] = useScrollAnimation({ once: true });
  
  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isVisible ? `revealed animate-${animation}` : ''} ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};



