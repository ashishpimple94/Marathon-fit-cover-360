import React, { useState, useCallback } from 'react';
import ScrollSection from './ScrollSection';

const PuneMarathonSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMarathi, setIsMarathi] = useState(false);
  
  const slides = [
    {
      image: "/images/Marathon1212.jpeg",
      title: "Pune Half Marathon 2026",
      description: "3rd Edition - Join the Movement",
      badge: "REGISTER"
    },
    {
      image: "https://ts-production.imgix.net/images/9a9ed49f-68a7-4924-aafe-4a52723720e9.jpg?auto=compress,format&w=1920&h=1080&q=100",
      title: "Be Part of History",
      description: "Experience the thrill of marathon running",
      badge: "EVENT"
    }
  ];

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Auto-play functionality
  React.useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  // Animated text switching for title
  React.useEffect(() => {
    const interval = setInterval(() => {
      setIsMarathi(prev => !prev);
    }, 6000); // Switch every 6 seconds (slower)

    return () => clearInterval(interval);
  }, []);

  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoPlaying(!isAutoPlaying);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isAutoPlaying, nextSlide, prevSlide]);

  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-black to-gray-800 py-16 md:py-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-br from-yellow-400/10 to-orange-600/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-gradient-to-br from-primary-400/10 to-primary-600/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      {/* Container */}
      <div className="container mx-auto px-4 relative z-10 max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-center">
          
          {/* Left Side - Content */}
          <div className="lg:col-span-2 space-y-8">
            <ScrollSection direction="left" delay={0} once={true}>
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight" style={{ fontFamily: 'Montserrat, sans-serif' }}>
                  <div className="relative min-h-[4rem] md:min-h-[5rem] overflow-visible">
                    <div className={`transition-all duration-1000 ease-in-out ${
                      !isMarathi ? 'opacity-100' : 'opacity-0 absolute inset-0'
                    }`}>
                      <span className="block">Pune Half Marathon — Completed</span>
                    </div>
                    <div className={`transition-all duration-1000 ease-in-out text-yellow-400 ${
                      isMarathi ? 'opacity-100' : 'opacity-0 absolute inset-0'
                    }`}>
                      <span className="block">पुणे हाफ मॅरेथॉन — यशस्वी</span>
                    </div>
                  </div>
                </h2>
              </div>
            </ScrollSection>
            
            <ScrollSection direction="left" delay={200} once={true}>
              <div className="space-y-4 text-gray-300">
                <div className="relative">
                  <div className={`transition-all duration-1000 ease-in-out ${
                    !isMarathi ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}>
                    <p className="text-xl md:text-2xl font-medium text-gray-100 mb-4">
                      The Pune Half Marathon organized by <span className="font-bold text-yellow-400">fitcover360</span> was successfully held on <span className="font-bold text-green-400">1st February 2026</span>
                    </p>
                    
                    <p className="mb-4 text-gray-300 text-lg md:text-xl">
                      We were proud to be part of the Pune Half Marathon organized by fitcover360. 
                      The event provided excellent support and encouragement, making it an 
                      extremely successful and well-organized experience for all participants.
                    </p>
                    
                    <p className="text-gray-300 text-lg md:text-xl">
                      Thousands of runners participated in this marathon and fulfilled their dreams. 
                      This outstanding event promoted health, fitness, and the spirit of sports 
                      under fitcover360's organization.
                    </p>
                  </div>
                  
                  <div className={`transition-all duration-1000 ease-in-out ${
                    isMarathi ? 'opacity-100' : 'opacity-0 absolute inset-0'
                  }`}>
                    <p className="text-lg md:text-xl font-medium text-gray-100 mb-4" style={{ fontFamily: 'serif' }}>
                      <span className="font-bold text-yellow-400">fitcover360</span> द्वारे आयोजित पुणे हाफ मॅरेथॉन <span className="font-bold text-green-400">१ फेब्रुवारी २०२६</span> रोजी यशस्वीरित्या पार पडला
                    </p>
                    
                    <p className="text-gray-300 mb-4 text-base md:text-lg" style={{ fontFamily: 'serif' }}>
                      fitcover360 द्वारे आयोजित पुणे हाफ मॅरेथॉनचा भाग असल्याचा आम्हाला अभिमान आहे. 
                      या कार्यक्रमाने उत्कृष्ट प्रोत्साहन आणि सहाय्य प्रदान केले, ज्यामुळे तो सर्व 
                      सहभागींसाठी अत्यंत यशस्वी आणि सुव्यवस्थित कार्यक्रम ठरला.
                    </p>
                    
                    <p className="text-gray-300 text-base md:text-lg" style={{ fontFamily: 'serif' }}>
                      या मॅरेथॉनमध्ये हजारो धावपटूंनी सहभाग घेतला आणि त्यांची स्वप्ने पूर्ण केली. 
                      fitcover360 च्या आयोजनाखाली आरोग्य, तंदुरुस्ती आणि खेळाच्या भावनेला 
                      प्रोत्साहन देणारा हा उत्कृष्ट कार्यक्रम यशस्वी झाला.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollSection>

            <ScrollSection direction="left" delay={400} once={true}>
              <div className="mt-8">
                <div className="flex items-start gap-4 p-4 bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl border border-gray-600">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <div className="relative h-8 overflow-hidden mb-2">
                      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        !isMarathi ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
                      }`}>
                        <h4 className="font-bold text-yellow-400">Event Details</h4>
                      </div>
                      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        isMarathi ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                      }`}>
                        <h4 className="font-bold text-yellow-400">कार्यक्रम तपशील</h4>
                      </div>
                    </div>
                    
                    <div className="relative h-36 overflow-hidden">
                      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        !isMarathi ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
                      }`}>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• <span className="font-semibold">Organized by fitcover360</span></li>
                          <li>• Professional Organization</li>
                          <li>• Medical Support</li>
                          <li>• Safety Arrangements</li>
                          <li>• Award Distribution</li>
                        </ul>
                      </div>
                      <div className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        isMarathi ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'
                      }`}>
                        <ul className="text-sm text-gray-300 space-y-1">
                          <li>• <span className="font-semibold">fitcover360 द्वारे आयोजित</span></li>
                          <li>• व्यावसायिक आयोजन</li>
                          <li>• वैद्यकीय सहाय्य</li>
                          <li>• सुरक्षा व्यवस्था</li>
                          <li>• पुरस्कार वितरण</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollSection>
          </div>
          
          {/* Right Side - Enhanced Image Slider with Modern Cards */}
          <div className="lg:col-span-3 relative">
            <div 
              className="relative group"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              {/* Main Slider Container with Enhanced Card Design - Full Black Theme */}
              <div className="relative w-full h-[400px] md:h-[500px] lg:h-[700px] bg-black rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden border-2 border-gray-900">
                {/* Gradient Border Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 via-orange-400/5 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none"></div>
                
                {/* Images - Full Cover */}
                <div className="relative w-full h-full">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                        index === currentSlide 
                          ? 'opacity-100 scale-100' 
                          : 'opacity-0 scale-105 invisible'
                      }`}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        className="w-full h-full"
                        style={{ 
                          imageRendering: 'high-quality',
                          objectFit: index === 0 ? 'cover' : 'contain'
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Modern Navigation Arrows - Dark Theme */}
                <button
                  onClick={prevSlide}
                  className="absolute left-2 md:left-6 top-1/2 transform -translate-y-1/2 bg-black/90 backdrop-blur-md hover:bg-gray-900 text-yellow-400 p-2 md:p-4 rounded-full transition-all duration-300 hover:scale-110 z-30 shadow-xl hover:shadow-2xl border-2 border-gray-800 hover:border-yellow-400"
                >
                  <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={nextSlide}
                  className="absolute right-2 md:right-6 top-1/2 transform -translate-y-1/2 bg-black/90 backdrop-blur-md hover:bg-gray-900 text-yellow-400 p-2 md:p-4 rounded-full transition-all duration-300 hover:scale-110 z-30 shadow-xl hover:shadow-2xl border-2 border-gray-800 hover:border-yellow-400"
                >
                  <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Enhanced Top Badge - Left - Black Theme - Hidden on Mobile */}
                <div className="absolute top-4 left-4 md:top-8 md:left-8 z-20">
                  <div className="bg-black/95 backdrop-blur-xl text-white px-3 py-2 md:px-6 md:py-4 rounded-xl md:rounded-2xl shadow-2xl border-2 border-gray-800">
                    <div className="text-center">
                      <div className="text-sm md:text-xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">PUNE</div>
                      <div className="text-xs md:text-sm font-bold text-gray-400">MARATHON</div>
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Date Badge - Right - Dark Theme - Hidden as event has passed */}
                {/* <div className="absolute top-4 right-4 md:top-8 md:right-8 z-20">
                  <div className="bg-gradient-to-br from-yellow-500 to-orange-600 backdrop-blur-xl text-white px-3 py-2 md:px-6 md:py-4 rounded-xl md:rounded-2xl shadow-xl border-2 border-yellow-400">
                    <div className="text-center">
                      <div className="text-xs md:text-sm font-black">01 FEBRUARY</div>
                      <div className="text-[10px] md:text-xs font-medium opacity-90">2026</div>
                    </div>
                  </div>
                </div> */}

                {/* Enhanced fitcover360 Branding - 3rd.png Logo - Hidden on Mobile */}
                <div className="hidden md:block absolute bottom-32 right-8 z-20">
                  <img 
                    src="/images/3rd.png" 
                    alt="Fitcover360 Logo" 
                    className="h-40 md:h-48 lg:h-56 w-auto drop-shadow-2xl"
                  />
                </div>

                {/* Enhanced Slide Badge - Center Top - Dark Theme */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-20 md:top-8">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 md:px-8 md:py-3 rounded-full shadow-xl border-2 border-orange-300">
                    <div className="text-xs md:text-base font-black tracking-wider">{slides[currentSlide].badge}</div>
                  </div>
                </div>

                {/* Enhanced Bottom Content Card - Hidden */}
                {/* <div className="absolute bottom-8 left-8 right-8 z-20">
                  <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-10 border-2 border-gray-200 shadow-2xl">
                    <h3 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent">
                      {slides[currentSlide].title}
                    </h3>
                    <p className="text-gray-700 text-xl md:text-2xl font-semibold">
                      {slides[currentSlide].description}
                    </p>
                  </div>
                </div> */}
              </div>

              {/* Enhanced Dots Indicator */}
              <div className="flex justify-center mt-10 space-x-4">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`transition-all duration-300 ${
                      index === currentSlide
                        ? 'w-16 h-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full shadow-lg'
                        : 'w-4 h-4 bg-gray-300 hover:bg-gray-400 rounded-full'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PuneMarathonSection;