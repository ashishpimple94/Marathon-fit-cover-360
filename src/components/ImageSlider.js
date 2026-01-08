import React, { useState, useEffect, useRef } from 'react';

const ImageSlider = () => {
  const images = [
    '/images/2.jpg',
    '/images/6.jpg', 
    '/images/10.jpg',
    '/images/15.jpg',
    '/images/18.jpg',
    '/images/20.jpg'
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState('right');
  const intervalRef = useRef(null);

  // Enhanced color schemes
  const imageColorSchemes = [
    {
      gradient: 'from-orange-500 via-red-500 to-pink-500',
      overlay: 'bg-gradient-to-br from-orange-900/40 to-red-900/30'
    },
    {
      gradient: 'from-blue-500 via-cyan-500 to-teal-500', 
      overlay: 'bg-gradient-to-br from-blue-900/40 to-cyan-900/30'
    },
    {
      gradient: 'from-green-500 via-emerald-500 to-teal-500',
      overlay: 'bg-gradient-to-br from-green-900/40 to-emerald-900/30'
    },
    {
      gradient: 'from-purple-500 via-pink-500 to-rose-500',
      overlay: 'bg-gradient-to-br from-purple-900/40 to-pink-900/30'
    },
    {
      gradient: 'from-yellow-500 via-amber-500 to-orange-500',
      overlay: 'bg-gradient-to-br from-yellow-900/40 to-amber-900/30'
    },
    {
      gradient: 'from-indigo-500 via-blue-500 to-purple-500',
      overlay: 'bg-gradient-to-br from-indigo-900/40 to-blue-900/30'
    }
  ];

  const currentColorScheme = imageColorSchemes[currentIndex];

  // Auto slide with pause
  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setDirection('right');
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 5000);
    }
    return () => clearInterval(intervalRef.current);
  }, [images.length, isPaused]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const goToSlide = (index) => {
    setDirection(index > currentIndex ? 'right' : 'left');
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setDirection('left');
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const goToNext = () => {
    setDirection('right');
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  return (
    <div 
      className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh] xl:h-[80vh] overflow-hidden shadow-2xl group bg-black"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Loading */}
      {isLoading && (
        <div className="absolute inset-0 bg-black flex items-center justify-center z-50">
          <img 
            src="/images/run.gif" 
            alt="Loading..." 
            className="w-32 h-32 md:w-40 md:h-40 object-contain"
          />
        </div>
      )}

      {/* Images with Slide Animation */}
      <div className="relative w-full h-full">
        {images.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentIndex
                ? 'opacity-100 scale-100 z-10'
                : index === (currentIndex - 1 + images.length) % images.length
                ? `opacity-0 scale-95 ${direction === 'right' ? '-translate-x-full' : 'translate-x-full'} z-0`
                : 'opacity-0 scale-95 translate-x-0 z-0'
            }`}
          >
            <div 
              className="w-full h-full bg-cover bg-center transform transition-transform duration-[8000ms] ease-out hover:scale-110"
              style={{ 
                backgroundImage: `url(${image})`,
                imageRendering: 'high-quality'
              }}
            >
              <div className={`absolute inset-0 ${currentColorScheme.overlay} transition-all duration-1000`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Animated Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-white/25 rounded-full animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Navigation Arrows with Hover Effect */}
      <button
        onClick={goToPrevious}
        className="absolute left-6 md:left-10 top-1/2 transform -translate-y-1/2 bg-white/15 backdrop-blur-lg hover:bg-white/30 text-white p-5 md:p-7 rounded-full shadow-2xl transition-all duration-300 opacity-0 group-hover:opacity-100 z-30 hover:scale-125 border-2 border-white/30 hover:border-white/50"
        aria-label="Previous"
      >
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-6 md:right-10 top-1/2 transform -translate-y-1/2 bg-white/15 backdrop-blur-lg hover:bg-white/30 text-white p-5 md:p-7 rounded-full shadow-2xl transition-all duration-300 opacity-0 group-hover:opacity-100 z-30 hover:scale-125 border-2 border-white/30 hover:border-white/50"
        aria-label="Next"
      >
        <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Enhanced Dots */}
      <div className="absolute bottom-10 md:bottom-14 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-500 ${
              index === currentIndex
                ? 'w-14 md:w-20 h-4 md:h-5 bg-gradient-to-r ' + currentColorScheme.gradient + ' shadow-2xl scale-110'
                : 'w-4 md:w-5 h-4 md:h-5 bg-white/50 hover:bg-white/80 backdrop-blur-sm hover:scale-110'
            } rounded-full`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter with Animation */}
      <div className="absolute top-8 md:top-10 right-8 md:right-10 bg-black/30 backdrop-blur-xl text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl text-base md:text-lg font-bold z-30 border-2 border-white/20 shadow-2xl">
        <span className={`text-2xl md:text-3xl bg-gradient-to-r ${currentColorScheme.gradient} bg-clip-text text-transparent`}>{currentIndex + 1}</span>
        <span className="mx-2 text-white/60 text-xl">/</span>
        <span className="text-white/90 text-xl">{images.length}</span>
      </div>

      {/* Animated Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-white/20 z-30 overflow-hidden">
        <div 
          className={`h-full bg-gradient-to-r ${currentColorScheme.gradient} transition-all duration-1000 ease-out shadow-2xl relative`}
          style={{ width: `${((currentIndex + 1) / images.length) * 100}%` }}
        >
          <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
        </div>
      </div>

      {/* Pause Indicator */}
      {isPaused && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-40">
          <div className="bg-black/50 backdrop-blur-md rounded-full p-6 animate-fade-in">
            <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageSlider;

