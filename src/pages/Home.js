import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScrollSection from '../components/ScrollSection';
import PuneMarathonSection from '../components/PuneMarathonSection';
import RegistrationPopup from '../components/RegistrationPopup';
import { FaRunning, FaTrophy, FaHeart, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 29,
    hours: 12,
    minutes: 55,
    seconds: 3
  });

  const [showRegisterText, setShowRegisterText] = useState(true);

  const [currentWord, setCurrentWord] = useState(0);
  const words = ['Breathe,', 'Believe,', 'Achieve.', 'Get','Ready','For','A','Run','Welcome','To','Pune Half Marathon 2026'];

  // Word cycling animation
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % words.length);
    }, 1000); // 1 second - fast speed

    return () => clearInterval(wordInterval);
  }, []);

  // Register/Participate text toggle
  useEffect(() => {
    const textInterval = setInterval(() => {
      setShowRegisterText(prev => !prev);
    }, 3000); // Toggle every 3 seconds - slower

    return () => clearInterval(textInterval);
  }, []);

  // Text switching animation - removed
  const [showEnglish, setShowEnglish] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => {
      setShowEnglish(prev => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const targetDate = new Date('2026-02-01T06:00:00').getTime();
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Green Top Bar - Very Top */}
      <div className="bg-green-500 h-1 w-full fixed top-0 left-0 right-0 z-[100]"></div>
      
      <div className="bg-gradient-to-br from-primary-50 via-white to-primary-100 min-h-screen -mt-20 pt-20">
        {/* Registration Popup */}
        <RegistrationPopup />
        
        {/* Hero Section - Side by Side Layout */}
        <section 
        className="relative w-full h-screen overflow-hidden"
        style={{
          marginTop: '-5rem',
          paddingTop: '5rem'
        }}
      >
        <div className="h-full w-full flex">
          {/* Left Side - Text Content */}
          <div className="w-1/2 bg-black flex items-center justify-center px-8 md:px-16 lg:px-20">
            <div className="max-w-2xl">
              {/* Animated Main Text */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-8 leading-tight">
                {/* Mobile - English Only */}
                <div className="block md:hidden">
                  <div className="space-y-1">
                    <div>ONE START LINE.</div>
                    <div>THOUSANDS OF STORIES.</div>
                    <div className="text-yellow-400">RUN TOGETHER.</div>
                    <div className="text-yellow-400">RUN STRONGER.</div>
                  </div>
                </div>
                
                {/* Desktop - Animated Toggle */}
                <div className="hidden md:block min-h-[280px] flex items-center justify-center">
                  <div className={`transition-all duration-1000 ${showEnglish ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
                    {showEnglish && (
                      <div className="space-y-2">
                        <div>ONE START LINE.</div>
                        <div>THOUSANDS OF STORIES.</div>
                        <div className="text-yellow-400">RUN TOGETHER.</div>
                        <div className="text-yellow-400">RUN STRONGER.</div>
                      </div>
                    )}
                  </div>
                  <div className={`absolute transition-all duration-1000 ${!showEnglish ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-8'}`}>
                    {!showEnglish && (
                      <div className="space-y-2">
                        <div>एक सुरुवातीची रेषा.</div>
                        <div>हजारो कथा.</div>
                        <div className="text-yellow-400">एकत्र धाव.</div>
                        <div className="text-yellow-400">मजबूत धाव.</div>
                      </div>
                    )}
                  </div>
                </div>
              </h1>
              
              {/* Date */}
              <div className="text-yellow-400 text-3xl md:text-4xl lg:text-5xl font-black mb-8">
                FEB 01, 2026
              </div>
              
              {/* Event Details */}
              <div className="text-white/90 mb-10 border-l-4 border-white pl-6">
                <p className="text-lg md:text-xl font-semibold mb-2">
                  3rd Edition • Pune, Maharashtra.
                </p>
                <p className="text-base md:text-lg">
                  For first runs, personal bests, and everything in between.
                </p>
              </div>
              
              {/* Register Button */}
              <div>
                <Link
                  to="/contact"
                  className="relative inline-block bg-transparent border-2 border-white text-white px-10 py-4 font-bold text-lg uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105"
                >
                  <span className={`transition-opacity duration-500 ${showRegisterText ? 'opacity-100' : 'opacity-0 absolute inset-0 flex items-center justify-center'}`}>
                    REGISTER NOW
                  </span>
                  <span className={`transition-opacity duration-500 ${!showRegisterText ? 'opacity-100' : 'opacity-0 absolute inset-0 flex items-center justify-center'}`}>
                    PARTICIPATE NOW
                  </span>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Right Side - Hero Video */}
          <div className="w-1/2 relative" style={{ height: '100vh', overflow: 'hidden' }}>
            <video 
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{ 
                filter: 'brightness(0.7) contrast(1.1) saturate(1.0)'
              }}
            >
              <source src="/images/Marathon.mp4" type="video/mp4" />
            </video>
            
            {/* Logo - Top Left - Fitcover360 */}
            <div className="absolute top-8 left-8 z-20">
              <img 
                src="/images/Fitcover360.png" 
                alt="Fitcover360 Logo" 
                className="h-20 md:h-24 lg:h-28 w-auto drop-shadow-xl bg-white/90 rounded-lg p-2 border border-white/30"
              />
            </div>
            
            {/* Animated Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="text-center px-8">
                <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white drop-shadow-2xl leading-tight">
                  {/* Words 0-2: Breathe, Believe, Achieve */}
                  {currentWord >= 0 && currentWord <= 2 && (
                    <div className={`transition-all duration-1000 opacity-100 transform translate-y-0`}>
                      {words[currentWord]}
                    </div>
                  )}
                  {/* Words 3-9: Get Ready For A Run Welcome To - Same Size */}
                  {currentWord >= 3 && currentWord <= 9 && (
                    <div className="text-yellow-400 text-6xl md:text-7xl lg:text-8xl xl:text-9xl transition-all duration-1000 opacity-100 transform translate-y-0">
                      {words[currentWord]}
                    </div>
                  )}
                  {/* Word 10: Pune Half Marathon 2026 - Same Size */}
                  {currentWord === 10 && (
                    <div className="text-yellow-400 text-6xl md:text-7xl lg:text-8xl xl:text-9xl transition-all duration-1000 opacity-100 transform translate-y-0">
                      {words[currentWord]}
                    </div>
                  )}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Banner - Scrolling */}
      <div className="relative bg-black overflow-hidden py-4">
        <div className="animate-scroll-left whitespace-nowrap">
          <div className="inline-flex items-center space-x-8 text-yellow-400 font-bold text-lg md:text-xl">
            <span>GET READY TO RUN +++</span>
            <span>COUNTDOWN TO RACE DAY: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s +++</span>
            <span>GET READY TO RUN +++</span>
            <span>COUNTDOWN TO RACE DAY: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s +++</span>
            <span>GET READY TO RUN +++</span>
            <span>COUNTDOWN TO RACE DAY: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s +++</span>
            <span>GET READY TO RUN +++</span>
            <span>COUNTDOWN TO RACE DAY: {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s +++</span>
          </div>
        </div>
      </div>

      {/* Pune Marathon Section */}
      <PuneMarathonSection />

      {/* CTA Section - Dark Theme */}
      <section className="bg-gradient-to-br from-gray-900 via-black to-gray-800 py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 rounded-3xl p-8 md:p-12 lg:p-16 text-center text-white overflow-hidden transform transition-all duration-700 hover:shadow-[0_30px_80px_rgba(14,165,233,0.5)] group">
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
            {/* Logo Section */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img 
                  src="/marathon-logo-new.png" 
                  alt="Marathon Logo" 
                  className="h-20 md:h-24 lg:h-28 w-auto mx-auto animate-float drop-shadow-2xl"
                />
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse-glow"></div>
              </div>
            </div>
            
            {/* Badge */}
            <div className="inline-block mb-8 animate-fade-in">
              <span className="inline-flex items-center gap-3 bg-white/30 backdrop-blur-lg px-8 py-3 border-2 border-white/50 text-base md:text-lg font-black uppercase tracking-[0.3em] shadow-2xl">
                <span className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(250,204,21,0.8)]"></span>
                Join The Movement
              </span>
            </div>
            
            {/* Main Heading with Enhanced Animation */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-6 animate-fade-in-delay drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] tracking-tight">
              <div className="flex flex-col items-center gap-4">
                <span className="inline-block bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent animate-gradient-x">
                  Ready to Start Your Journey?
                </span>
                <span className="text-xl md:text-2xl lg:text-3xl text-white/95 font-bold drop-shadow-[0_5px_15px_rgba(0,0,0,0.7)]" style={{ fontFamily: 'serif' }}>
                  तुमचा प्रवास सुरू करायला तयार आहात?
                </span>
              </div>
            </h2>
            
            {/* Enhanced Decorative Line */}
            <div className="flex items-center justify-center gap-2 mb-8 animate-fade-in-delay-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent to-yellow-400"></div>
              <div className="w-3 h-3 bg-yellow-400 rotate-45 shadow-[0_0_15px_rgba(250,204,21,0.8)]"></div>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 via-white to-yellow-400"></div>
              <div className="w-3 h-3 bg-yellow-400 rotate-45 shadow-[0_0_15px_rgba(250,204,21,0.8)]"></div>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent to-yellow-400"></div>
            </div>
            
            {/* Description */}
            <p className="text-xl md:text-2xl lg:text-3xl mb-10 opacity-95 max-w-4xl mx-auto leading-relaxed font-semibold animate-fade-in-delay-2 drop-shadow-[0_5px_20px_rgba(0,0,0,0.6)] tracking-wide">
              Connect with <span className="text-yellow-400 font-black">Fitcover360</span> - Professional event organizers specializing in marathon events. Join our amazing community of passionate runners and experience world-class event management.
            </p>
            
            {/* CTA Button */}
            <div className="animate-fade-in-delay-2">
              <Link
                to="/contact"
                className="group/btn relative inline-flex items-center gap-4 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-12 py-5 md:px-14 md:py-6 rounded-full font-black text-lg md:text-xl uppercase tracking-wider hover:from-yellow-300 hover:to-yellow-400 transition-all duration-300 shadow-[0_15px_50px_rgba(250,204,21,0.4)] transform hover:-translate-y-3 hover:scale-110 hover:shadow-[0_25px_70px_rgba(250,204,21,0.6)] border-4 border-white/80"
              >
                <span className="relative z-10">Contact Us Today</span>
                <FaArrowRight className="relative z-10 transform group-hover/btn:translate-x-3 transition-transform duration-300 text-2xl" />
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300 blur-xl"></div>
              </Link>
            </div>
            
            {/* Additional Info */}
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:gap-6 text-white/90 animate-fade-in-delay-2">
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
        </div>
      </section>

      {/* Enhanced Brand Collaboration Section with Cards - Dark Theme */}
      <section className="relative py-16 md:py-20 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-primary-400/10 to-primary-600/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-yellow-400/10 to-orange-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <ScrollSection direction="up" delay={0} once={true}>
            <div className="text-center mb-12">
              <div className="inline-block mb-4">
                <span className="text-sm md:text-base font-black text-yellow-400 uppercase tracking-[0.3em] bg-gray-800 px-4 py-2 rounded-full border border-yellow-400/30">
                  ✦ Our Partners ✦
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 tracking-tight">
                <span className="bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-400 bg-clip-text text-transparent">
                  Brand Collaboration
                </span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-6"></div>
              <p className="text-base md:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Proudly partnered with leading brands to bring you the best marathon experience
              </p>
            </div>
          </ScrollSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 md:gap-10 max-w-7xl mx-auto">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((brand, index) => (
              <ScrollSection key={brand} direction="zoom" delay={index * 80} once={true}>
                <div className="group relative bg-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 border border-gray-700">
                  {/* Gradient Border on Hover */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl"></div>
                  
                  {/* Logo container */}
                  <div className="relative flex items-center justify-center h-32 md:h-36 lg:h-40">
                    {brand === 1 ? (
                      <img 
                        src="/images/brand1.jpg" 
                        alt="Brand Partner 1" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 2 ? (
                      <img 
                        src="/images/brand2.jpg" 
                        alt="Brand Partner 2" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 3 ? (
                      <img 
                        src="/images/brand3.jpg" 
                        alt="Brand Partner 3" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 4 ? (
                      <img 
                        src="/images/brand4.png" 
                        alt="Brand Partner 4" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 5 ? (
                      <img 
                        src="/images/brand5.jpg" 
                        alt="Brand Partner 5" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 6 ? (
                      <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQk2Sl-au1hM0nrEqG4iNgDh-f9-d16m6alKA&s" 
                        alt="Brand Partner 6" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 7 ? (
                      <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTogtU0iED0ryRnilX29g5wQM_z97MtJChtMA&s" 
                        alt="Brand Partner 7" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : brand === 8 ? (
                      <img 
                        src="https://sahayogdiagnostic.in/wp-content/uploads/2022/06/Sahayog-logo-cdr-1-1.png" 
                        alt="Brand Partner 8" 
                        className="max-w-full max-h-full object-contain opacity-70 group-hover:opacity-100 transition-all duration-500 filter group-hover:drop-shadow-xl"
                      />
                    ) : (
                      <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-gray-700 to-gray-600 rounded-xl group-hover:from-yellow-100 group-hover:to-yellow-200 transition-all duration-500">
                        <span className="text-base md:text-lg font-black text-gray-300 group-hover:text-gray-800 transition-colors">
                          Brand {brand}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl"></div>
                </div>
              </ScrollSection>
            ))}
          </div>

          <ScrollSection direction="up" delay={800} once={true}>
            <div className="mt-16 text-center">
              <div className="bg-gray-800 rounded-2xl p-8 shadow-2xl max-w-2xl mx-auto border border-gray-700">
                <p className="text-gray-300 font-semibold text-lg mb-6">
                  Interested in partnering with us?
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 text-black px-10 py-4 rounded-full font-black text-base md:text-lg uppercase tracking-wider hover:from-yellow-300 hover:to-orange-400 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                  Become a Partner
                  <FaArrowRight className="transform group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            </div>
          </ScrollSection>
        </div>
      </section>
    </div>
    </>
  );
};

export default Home;