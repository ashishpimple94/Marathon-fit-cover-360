import React, { useState, useEffect } from 'react';
import { FaTimes, FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const RegistrationPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: '/images/Marathon1212.jpeg',
      alt: 'Punekar Half Marathon'
    },
    {
      image: 'https://ts-production.imgix.net/images/9a9ed49f-68a7-4924-aafe-4a52723720e9.jpg?auto=compress,format&w=1920&h=1080&q=100',
      alt: 'Register Now'
    }
  ];

  useEffect(() => {
    // Show popup after 2 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Auto slide every 4 seconds
    if (isVisible) {
      const slideTimer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(slideTimer);
    }
  }, [isVisible, slides.length]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
    }, 300);
  };

  const handleRegister = () => {
    window.open('https://www.townscript.com/e/punekar-half-marathon-3rd-editionkharadi-220214', '_blank');
    handleClose();
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998] transition-opacity duration-300 ${
          isClosing ? 'opacity-0' : 'opacity-100'
        }`}
        onClick={handleClose}
      />

      {/* Popup Modal */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 pointer-events-none">
        <div 
          className={`relative max-w-2xl w-full transform transition-all duration-300 pointer-events-auto ${
            isClosing ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute -top-3 -right-3 z-[10000] w-10 h-10 bg-white rounded-full shadow-2xl flex items-center justify-center hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-90 cursor-pointer"
          >
            <FaTimes className="text-lg" />
          </button>

          {/* Main Content */}
          <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl">
            {/* Enhanced Border Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 opacity-20 blur-xl"></div>
            
            {/* Image Container with Slider */}
            <div className="relative">
              {/* Animated Corner Accents - Smaller */}
              <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-yellow-400 z-10"></div>
              <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-yellow-400 z-10"></div>
              <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-yellow-400 z-10"></div>
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-yellow-400 z-10"></div>

              {/* Slider Images */}
              <div className="relative overflow-hidden">
                {slides.map((slide, index) => (
                  <img
                    key={index}
                    src={slide.image}
                    alt={slide.alt}
                    className={`w-full h-auto object-contain transition-all duration-700 ${
                      index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105 absolute inset-0'
                    }`}
                    style={{
                      imageRendering: 'crisp-edges',
                      maxHeight: '70vh'
                    }}
                  />
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 z-20 shadow-xl hover:scale-110"
              >
                <FaChevronLeft className="text-black" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-300 z-20 shadow-xl hover:scale-110"
              >
                <FaChevronRight className="text-black" />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentSlide ? 'bg-yellow-400 w-8' : 'bg-white/60 hover:bg-white'
                    }`}
                  />
                ))}
              </div>

              {/* Gradient Overlay at Bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none"></div>

              {/* Animated Pulse Ring */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-4 border-4 border-yellow-400/30 rounded-xl animate-pulse"></div>
              </div>
            </div>

            {/* Register Button Section */}
            <div className="relative p-4 bg-gradient-to-br from-gray-900 via-black to-gray-900">
              {/* Decorative Line */}
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 mx-auto mb-4 animate-pulse"></div>

              {/* Main Heading */}
              <div className="text-center mb-6">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-2">
                  <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-orange-400 bg-clip-text text-transparent">
                    Ready to Start Your Journey?
                  </span>
                </h2>
                <p className="text-yellow-400 font-bold text-lg uppercase tracking-wider">
                  🎉 Registrations Open 🎉
                </p>
              </div>

              {/* Text Content */}
              <div className="text-center mb-4">
                <h3 className="text-lg md:text-xl font-black text-white mb-2">
                  Punekar Half Marathon - 3rd Edition
                </h3>
                <p className="text-yellow-400 font-bold text-sm">
                  📍 Kharadi, Pune • 📅 Feb 01, 2026
                </p>
              </div>

              {/* Enhanced Register Button */}
              <div className="flex justify-center">
                <button
                  onClick={handleRegister}
                  className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black px-8 py-3 rounded-full font-black text-lg uppercase tracking-wider transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_40px_rgba(251,191,36,0.8)] overflow-hidden"
                >
                  {/* Animated Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  
                  <span className="relative z-10 flex items-center gap-2">
                    REGISTER NOW
                    <FaArrowRight className="transform group-hover:translate-x-2 transition-transform duration-300" />
                  </span>
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-4 text-center">
                <p className="text-white/60 text-xs">
                  Limited slots available • Early bird discount ending soon!
                </p>
              </div>
            </div>
          </div>

          {/* Floating Particles Effect - Smaller */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-10 left-10 w-1.5 h-1.5 bg-yellow-400 rounded-full animate-float opacity-60"></div>
            <div className="absolute top-20 right-16 w-2 h-2 bg-orange-500 rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-16 left-20 w-1.5 h-1.5 bg-red-500 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
            <div className="absolute bottom-10 right-10 w-2 h-2 bg-yellow-300 rounded-full animate-float opacity-70" style={{ animationDelay: '1.5s' }}></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RegistrationPopup;
