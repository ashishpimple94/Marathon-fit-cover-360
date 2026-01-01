import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';
import CountdownTimer from '../components/CountdownTimer';
import ScrollSection from '../components/ScrollSection';
import { FaRunning, FaTrophy, FaHeart, FaArrowRight, FaCalendarAlt, FaMapMarkerAlt, FaClock, FaRoute } from 'react-icons/fa';

const Home = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="bg-gradient-to-br from-primary-50 via-white to-primary-100 min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url('/images/hero-marathon-bg.jpg')`,
          backgroundSize: isMobile ? '150%' : '120%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          minHeight: isMobile ? '90vh' : '100vh',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/65 via-primary-800/55 to-primary-900/65"></div>
        <div className="absolute inset-0 bg-black/25"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 pt-24 sm:pt-28 md:pt-32 lg:pt-40 pb-12 sm:pb-16 md:pb-24 lg:pb-32 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-black text-white mb-4 sm:mb-5 md:mb-6 lg:mb-8 animate-slide-up drop-shadow-2xl tracking-tight px-3 sm:px-4 leading-tight sm:leading-tight md:leading-normal">
            <span className="inline-block luxury-text break-words animate-luxury-shimmer">
              Welcome to Fitcover360
            </span>
          </h1>
          <div className="w-28 sm:w-32 md:w-40 lg:w-48 h-0.5 sm:h-1 md:h-1.5 bg-gradient-to-r from-transparent via-primary-300 to-transparent mx-auto mb-4 sm:mb-5 md:mb-6 lg:mb-8 rounded-none"></div>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white/98 mb-6 sm:mb-7 md:mb-8 lg:mb-12 max-w-4xl mx-auto leading-relaxed sm:leading-relaxed md:leading-relaxed animate-fade-in-delay drop-shadow-xl font-semibold px-4 sm:px-5 md:px-6">
            Join thousands of runners in the ultimate running experience. 
            Challenge yourself, achieve your goals, and be part of something extraordinary.
          </p>
          
          {/* Event Details */}
          <div className="mb-8 sm:mb-10 md:mb-12 animate-fade-in-delay px-2 sm:px-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 md:gap-4 lg:gap-6 text-white/95 mb-5 sm:mb-6 md:mb-8 max-w-4xl mx-auto">
              <div className="group flex items-center gap-2 sm:gap-2.5 md:gap-3 luxury-glass px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 border-2 border-white/30 shadow-xl luxury-hover animate-luxury-entrance" style={{ animationDelay: '0.1s' }}>
                <div className="p-1.5 sm:p-1.5 md:p-2 bg-primary-500/30 rounded-none flex-shrink-0 animate-luxury-pulse">
                  <FaCalendarAlt className="text-primary-200 text-sm sm:text-base md:text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider text-white/70 font-semibold">Date</div>
                  <div className="text-[11px] sm:text-xs md:text-sm lg:text-base font-bold truncate">1 February 2026</div>
                </div>
              </div>
              <div className="group flex items-center gap-2 sm:gap-2.5 md:gap-3 luxury-glass px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 border-2 border-white/30 shadow-xl luxury-hover animate-luxury-entrance" style={{ animationDelay: '0.2s' }}>
                <div className="p-1.5 sm:p-1.5 md:p-2 bg-primary-500/30 rounded-none flex-shrink-0 animate-luxury-pulse">
                  <FaMapMarkerAlt className="text-primary-200 text-sm sm:text-base md:text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider text-white/70 font-semibold">Location</div>
                  <div className="text-[11px] sm:text-xs md:text-sm lg:text-base font-bold truncate">Pune, Maharashtra</div>
                </div>
              </div>
              <div className="group flex items-center gap-2 sm:gap-2.5 md:gap-3 luxury-glass px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 border-2 border-white/30 shadow-xl luxury-hover animate-luxury-entrance" style={{ animationDelay: '0.3s' }}>
                <div className="p-1.5 sm:p-1.5 md:p-2 bg-primary-500/30 rounded-none flex-shrink-0 animate-luxury-pulse">
                  <FaClock className="text-primary-200 text-sm sm:text-base md:text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider text-white/70 font-semibold">Time</div>
                  <div className="text-[11px] sm:text-xs md:text-sm lg:text-base font-bold">6:00 AM</div>
                </div>
              </div>
              <div className="group flex items-center gap-2 sm:gap-2.5 md:gap-3 luxury-glass px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 md:py-3 border-2 border-white/30 shadow-xl luxury-hover animate-luxury-entrance" style={{ animationDelay: '0.4s' }}>
                <div className="p-1.5 sm:p-1.5 md:p-2 bg-primary-500/30 rounded-none flex-shrink-0 animate-luxury-pulse">
                  <FaRoute className="text-primary-200 text-sm sm:text-base md:text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider text-white/70 font-semibold">Distance</div>
                  <div className="text-[11px] sm:text-xs md:text-sm lg:text-base font-bold">21.09 KM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Timer */}
          <div className="mb-8 sm:mb-10 md:mb-12 animate-fade-in-delay-2 px-2 sm:px-3">
            <div className="mb-5 sm:mb-6 md:mb-8">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white mb-2 sm:mb-2 md:mb-3 drop-shadow-2xl tracking-tight px-2">
                Pune Marathon 2026
              </h3>
              <p className="text-xs sm:text-sm md:text-lg lg:text-xl text-white/90 font-medium px-2">
                Every Step Counts. Every Runner Inspires.
              </p>
            </div>
            <div className="px-1 sm:px-2">
              <CountdownTimer targetDate="2026-02-01T06:00:00" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2.5 sm:gap-3 md:gap-4 lg:gap-6 animate-fade-in-delay-2 px-3 sm:px-4">
            <Link
              to="/about"
              className="group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-6 sm:px-8 md:px-12 py-2.5 sm:py-3 md:py-4 lg:px-14 lg:py-5 rounded-none font-black text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-2 sm:gap-2 md:gap-3 border-2 border-white/20 w-full sm:w-auto luxury-hover animate-luxury-glow"
            >
              <span className="relative z-10 animate-luxury-shimmer">Learn More</span>
              <FaArrowRight className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-500 ease-out text-xs sm:text-sm" />
              <div className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
            </Link>
            <Link
              to="/contact"
              className="group relative luxury-glass text-white px-6 sm:px-8 md:px-12 py-2.5 sm:py-3 md:py-4 lg:px-14 lg:py-5 rounded-none font-black text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-wider hover:bg-white/20 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(255,255,255,0.3)] border-2 border-white/50 transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-2 sm:gap-2 md:gap-3 w-full sm:w-auto luxury-hover"
            >
              <span className="relative z-10 animate-luxury-shimmer">Contact Us</span>
              <FaArrowRight className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-500 ease-out text-xs sm:text-sm" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
            </Link>
          </div>
        </div>
      </section>

      {/* Image Slider Section */}
      <section className="container mx-auto px-4 py-8 pb-16">
        <div className="transform transition-all duration-700 hover:scale-[1.02]">
          <ImageSlider />
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-24 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="text-center mb-20">
          <div className="inline-block mb-4">
            <span className="text-sm md:text-base font-black text-primary-600 uppercase tracking-[0.3em] letter-spacing-wider">
              Why Choose Us
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 tracking-tight">
            Excellence in Every Step
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Experience the best in marathon events with professional organization and unmatched support
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="group relative bg-white rounded-none p-8 shadow-md hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-primary-200 transform hover:-translate-y-3 overflow-hidden animate-scale-in" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:animate-glow-pulse">
                <FaRunning className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
              Professional Event
            </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
              Well-organized marathon with professional timing and support
            </p>
            </div>
          </div>
          <div className="group relative bg-white rounded-none p-8 shadow-md hover:shadow-2xl transition-all duration-700 border border-gray-100 hover:border-primary-200 transform hover:-translate-y-3 overflow-hidden animate-luxury-entrance luxury-hover hover:scale-[1.02]" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:animate-glow-pulse">
                <FaTrophy className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
              Amazing Experience
            </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
              Create unforgettable memories with fellow runners
            </p>
            </div>
          </div>
          <div className="group relative bg-white rounded-none p-8 shadow-md hover:shadow-2xl transition-all duration-700 border border-gray-100 hover:border-primary-200 transform hover:-translate-y-3 overflow-hidden animate-luxury-entrance luxury-hover hover:scale-[1.02]" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl group-hover:animate-glow-pulse">
                <FaHeart className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
              Community Spirit
            </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
              Join a passionate community of running enthusiasts
            </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 rounded-none p-12 md:p-20 lg:p-24 text-center text-white overflow-hidden transform transition-all duration-700 hover:shadow-[0_30px_80px_rgba(14,165,233,0.5)] group">
          {/* Animated Background Pattern */}
          <div 
            className="absolute inset-0 opacity-30 animate-pulse"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-700/50 via-transparent to-primary-600/50 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          
          {/* Shimmer Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
          
          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-block mb-6 animate-fade-in">
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-6 py-2 border-2 border-white/30 text-sm md:text-base font-bold uppercase tracking-wider">
                <span className="w-2 h-2 bg-white rounded-none animate-pulse"></span>
                Join The Movement
              </span>
            </div>
            
            {/* Main Heading */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 animate-fade-in-delay drop-shadow-2xl tracking-tight">
              <span className="inline-block bg-gradient-to-r from-white via-primary-100 to-white bg-clip-text text-transparent">
                Ready to Start Your Journey?
              </span>
            </h2>
            
            {/* Decorative Line */}
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-8 animate-fade-in-delay-2"></div>
            
            {/* Description */}
            <p className="text-xl md:text-2xl lg:text-3xl mb-12 opacity-95 max-w-3xl mx-auto leading-relaxed font-medium animate-fade-in-delay-2 drop-shadow-lg">
              Get in touch with us to learn more about upcoming events and join our amazing community of passionate runners
            </p>
            
            {/* CTA Button */}
            <div className="animate-fade-in-delay-2">
              <Link
                to="/contact"
                className="group/btn relative inline-flex items-center gap-3 bg-white text-primary-600 px-12 py-5 md:px-16 md:py-6 rounded-none font-black text-base md:text-lg uppercase tracking-wider hover:bg-gray-50 transition-all duration-300 shadow-[0_10px_40px_rgba(0,0,0,0.3)] transform hover:-translate-y-2 hover:scale-105 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] border-2 border-white/50"
              >
                <span className="relative z-10">Contact Us Today</span>
                <FaArrowRight className="relative z-10 transform group-hover/btn:translate-x-2 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
              </Link>
            </div>
            
            {/* Additional Info */}
            <div className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 text-white/90 animate-fade-in-delay-2">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-none"></div>
                <span className="text-sm md:text-base font-semibold">Free Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-none"></div>
                <span className="text-sm md:text-base font-semibold">Expert Guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-white rounded-none"></div>
                <span className="text-sm md:text-base font-semibold">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Collaboration Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 bg-gradient-to-b from-white via-gray-50 to-white">
        <ScrollSection direction="up" delay={0}>
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-block mb-4">
              <span className="text-sm md:text-base font-black text-primary-600 uppercase tracking-[0.3em] letter-spacing-wider">
                Our Partners
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 tracking-tight luxury-text">
              Brand Collaboration
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-6"></div>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
              Proudly partnered with leading brands to bring you the best marathon experience
            </p>
          </div>
        </ScrollSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 md:gap-10 lg:gap-12 max-w-7xl mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((brand, index) => (
            <ScrollSection key={brand} direction="zoom" delay={index * 100}>
              <div className="group relative flex items-center justify-center h-32 md:h-40 lg:h-48 xl:h-52 min-h-[128px] md:min-h-[160px] lg:min-h-[192px] xl:min-h-[208px] w-full transition-all duration-500 ease-out transform hover:-translate-y-3 hover:scale-110">
                {/* Subtle background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100/0 via-primary-50/0 to-primary-100/0 group-hover:from-primary-100/30 group-hover:via-primary-50/20 group-hover:to-primary-100/30 rounded-none transition-all duration-500 blur-xl"></div>
                
                {/* Logo container - Consistent for all */}
                <div className="relative z-10 flex items-center justify-center w-full h-full p-2 md:p-3 lg:p-4 overflow-hidden">
                  {brand === 1 ? (
                    <img 
                      src="/images/brand1.jpg" 
                      alt="Brand 1" 
                      className="w-full h-full object-contain object-center opacity-80 group-hover:opacity-100 transition-all duration-500 filter group-hover:brightness-110 group-hover:drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                        objectFit: 'contain',
                        objectPosition: 'center'
                      }}
                    />
                  ) : brand === 2 ? (
                    <img 
                      src="/images/brand2.jpg" 
                      alt="Brand 2" 
                      className="w-full h-full object-contain object-center opacity-80 group-hover:opacity-100 transition-all duration-500 filter group-hover:brightness-110 group-hover:drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                        objectFit: 'contain',
                        objectPosition: 'center'
                      }}
                    />
                  ) : brand === 3 ? (
                    <img 
                      src="/images/brand3.jpg" 
                      alt="Brand 3" 
                      className="w-full h-full object-contain object-center opacity-80 group-hover:opacity-100 transition-all duration-500 filter group-hover:brightness-110 group-hover:drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                        objectFit: 'contain',
                        objectPosition: 'center'
                      }}
                    />
                  ) : brand === 4 ? (
                    <img 
                      src="/images/brand4.png" 
                      alt="Brand 4" 
                      className="w-full h-full object-contain object-center opacity-80 group-hover:opacity-100 transition-all duration-500 filter group-hover:brightness-110 group-hover:drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                        objectFit: 'contain',
                        objectPosition: 'center'
                      }}
                    />
                  ) : brand === 5 ? (
                    <img 
                      src="/images/brand5.jpg" 
                      alt="Brand 5" 
                      className="w-full h-full object-contain object-center opacity-80 group-hover:opacity-100 transition-all duration-500 filter group-hover:brightness-110 group-hover:drop-shadow-2xl"
                      style={{ 
                        filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                        objectFit: 'contain',
                        objectPosition: 'center',
                        maxWidth: '80%',
                        maxHeight: '80%',
                        width: 'auto',
                        height: 'auto'
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-none flex items-center justify-center group-hover:from-primary-200 group-hover:to-primary-300 transition-all duration-500 opacity-80 group-hover:opacity-100" style={{ 
                      filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
                    }}>
                      <span className="text-lg md:text-xl lg:text-2xl font-black text-gray-600 group-hover:text-primary-700 transition-colors">
                        Brand {brand}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Subtle underline on hover */}
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 h-0.5 w-0 group-hover:w-16 bg-gradient-to-r from-primary-500 to-primary-600 transition-all duration-500"></div>
              </div>
            </ScrollSection>
          ))}
        </div>

        <ScrollSection direction="up" delay={1000}>
          <div className="mt-12 md:mt-16 text-center">
            <p className="text-gray-600 font-semibold mb-6">
              Interested in partnering with us?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-4 rounded-none font-black text-base md:text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 border-2 border-white/20 luxury-hover animate-luxury-glow"
            >
              <span className="animate-luxury-shimmer">Become a Partner</span>
              <FaArrowRight className="transform group-hover:translate-x-2 transition-transform duration-500 ease-out" />
            </Link>
          </div>
        </ScrollSection>
      </section>
    </div>
  );
};

export default Home;

