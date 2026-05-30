import React, { useEffect, useState } from 'react';
import { 
  FaUsers, 
  FaHeart,
  FaAward,
  FaChartLine,
  FaStar
} from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animated Counter Hook
  const useCounter = (end, duration = 2000) => {
    const [count, setCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);

    useEffect(() => {
      if (hasAnimated) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            setHasAnimated(true);
            let start = 0;
            const increment = end / (duration / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= end) {
                setCount(end);
                clearInterval(timer);
              } else {
                setCount(Math.floor(start));
              }
            }, 16);

            return () => clearInterval(timer);
          }
        },
        { threshold: 0.3 }
      );

      const element = document.getElementById('stats-section');
      if (element) observer.observe(element);

      return () => observer.disconnect();
    }, [end, duration, hasAnimated]);

    return count;
  };

  const views = useCounter(895376, 2500);
  const reach = useCounter(861921, 2500);
  const yearsExp = useCounter(11, 1500);
  const eventsOrg = useCounter(50, 2000);

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-gray-100 min-h-screen">
      {/* Enhanced Hero Section */}
      <div 
        className="relative w-full overflow-hidden shadow-2xl"
        style={{
          minHeight: '70vh'
        }}
      >
        {/* Video Background */}
        <video 
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          style={{ 
            filter: 'brightness(0.5) contrast(1.1)'
          }}
        >
          <source src="/images/Shaniwarwada.mp4" type="video/mp4" />
        </video>
        
        {/* Professional Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/30"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-yellow-400/15 to-orange-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-yellow-400/10 to-yellow-600/8 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
          <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-yellow-400/12 to-amber-400/8 rounded-full blur-2xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full min-h-[70vh] px-6 md:px-12 lg:px-16 py-20">
          <div className="container mx-auto text-center">
            <ScrollSection direction="zoom" delay={0}>
              <div className="max-w-5xl mx-auto">
                {/* Professional Logo Section */}
                <div className="mb-8">
                  <div className="inline-block p-4 bg-white/20 backdrop-blur-xl rounded-full mb-6 border border-white/30 shadow-2xl">
                    <img 
                      src="/marathon-logo-new.png" 
                      alt="Marathon Logo" 
                      className="w-24 h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 mx-auto object-contain animate-float drop-shadow-2xl"
                      style={{ 
                        filter: 'brightness(1.4) contrast(1.5) saturate(1.3) drop-shadow(0 10px 20px rgba(0,0,0,0.4))',
                        imageRendering: 'crisp-edges',
                        WebkitImageRendering: 'crisp-edges',
                        MozImageRendering: 'crisp-edges'
                      }}
                      loading="eager"
                    />
                  </div>
                </div>
                
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-8 drop-shadow-2xl tracking-tight">
                  <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 bg-clip-text text-transparent animate-gradient-x">
                    FITCOVER360
                  </span>
                </h1>
                
                <div className="w-40 h-1.5 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8 animate-pulse"></div>
                
                <p className="text-2xl md:text-3xl lg:text-4xl text-white/95 mb-6 font-bold drop-shadow-lg">
                  Professional Event Management Company
                </p>
                <p className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-md font-medium">
                  Specializing in Marathon Events, Sports Management & Community Building across Maharashtra
                </p>
                
                {/* Enhanced Stats with Professional Styling */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-5xl mx-auto">
                  {[
                    { number: "11+", label: "Years Experience", icon: "🏆" },
                    { number: "50+", label: "Events Organized", icon: "📅" },
                    { number: "25K+", label: "Participants", icon: "👥" },
                    { number: "100%", label: "Success Rate", icon: "⭐" }
                  ].map((stat, index) => (
                    <div key={index} className="text-center group">
                      <div className="bg-white/15 backdrop-blur-xl rounded-lg p-6 border border-white/30 hover:bg-white/25 transition-all duration-300 transform hover:scale-105 shadow-xl">
                        <div className="text-2xl mb-2">{stat.icon}</div>
                        <div className="text-4xl md:text-5xl font-black text-yellow-400 mb-2 group-hover:text-yellow-300 transition-colors">
                          {stat.number}
                        </div>
                        <div className="text-sm md:text-base text-white/90 uppercase tracking-wider font-bold">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </div>



      {/* Vision & Mission Section */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <ScrollSection direction="up" delay={0}>
            <div className="text-center mb-16">
              <div className="inline-block mb-4">
                <span className="text-sm md:text-base font-black text-blue-600 uppercase tracking-[0.3em]">
                  Our Foundation
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">
                Vision & Mission
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-blue-600 mx-auto mb-6"></div>
            </div>
          </ScrollSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <ScrollSection direction="left" delay={0}>
              <div className="bg-white rounded-xl p-8 shadow-xl border border-blue-200 h-full">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mr-4">
                    <FaStar className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">Vision</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xl md:text-2xl">
                  At Fit Cover 360, we believe that every person deserves to build and cover their fitness from a 360-degree perspective. Our mission is to inspire and guide individuals to achieve all-around health, addressing not just exercise but nutrition, mental well-being, and overall lifestyle choices. We aim to create a community where everyone can achieve sustainable fitness goals and embrace a healthier lifestyle.
                </p>
              </div>
            </ScrollSection>

            <ScrollSection direction="right" delay={200}>
              <div className="bg-white rounded-xl p-8 shadow-xl border border-blue-200 h-full">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mr-4">
                    <FaHeart className="text-white text-2xl" />
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">Mission</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-xl md:text-2xl mb-6">
                  To inspire and guide individuals to achieve all-around health, addressing not just exercise but nutrition, mental well-being, and overall lifestyle choices. We aim to create a community where everyone can achieve sustainable fitness goals and embrace a healthier lifestyle.
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <FaChartLine className="text-green-500 mt-1 mr-3 flex-shrink-0 text-lg" />
                    <span className="text-lg md:text-xl">360-degree fitness approach covering all aspects of health</span>
                  </li>
                  <li className="flex items-start">
                    <FaUsers className="text-green-500 mt-1 mr-3 flex-shrink-0 text-lg" />
                    <span className="text-lg md:text-xl">Building supportive fitness communities</span>
                  </li>
                  <li className="flex items-start">
                    <FaAward className="text-green-500 mt-1 mr-3 flex-shrink-0 text-lg" />
                    <span className="text-lg md:text-xl">Sustainable lifestyle transformation</span>
                  </li>
                </ul>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* Our Journey Section with Image */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <ScrollSection direction="up" delay={0} once={true}>
            <div className="text-center mb-12">
              <div className="inline-block mb-4">
                <span className="text-sm md:text-base font-black text-yellow-600 uppercase tracking-[0.3em]">
                  Our Story
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-6 tracking-tight">
                Marathon Excellence
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-6"></div>
            </div>
          </ScrollSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollSection direction="left" delay={100} once={true}>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 to-orange-400/20 rounded-2xl transform group-hover:scale-105 transition-transform duration-500 blur-xl"></div>
                <img
                  src="/images/12.jpg"
                  alt="Marathon Event"
                  className="relative w-full h-auto rounded-2xl shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-500"
                  style={{
                    imageRendering: 'crisp-edges',
                    filter: 'brightness(1.05) contrast(1.1) saturate(1.1)'
                  }}
                />
                <div className="absolute inset-0 rounded-2xl border-4 border-yellow-400/30 group-hover:border-yellow-400/60 transition-all duration-500"></div>
              </div>
            </ScrollSection>

            <ScrollSection direction="right" delay={200} once={true}>
              <div className="space-y-6">
                <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-6">
                  Building Communities Through Running
                </h3>
                <p className="text-gray-700 leading-relaxed text-xl md:text-2xl">
                  For over a decade, Fitcover360 has been at the forefront of organizing world-class marathon events across Maharashtra. Our commitment to excellence and attention to detail has made us the trusted partner for runners and organizers alike.
                </p>
                <p className="text-gray-700 leading-relaxed text-xl md:text-2xl">
                  Every marathon we organize is more than just a race—it's a celebration of human spirit, determination, and community. From amateur runners taking their first steps to seasoned athletes chasing personal bests, we create experiences that inspire and transform.
                </p>
                
                {/* Animated Stats Section */}
                <div id="stats-section" className="grid grid-cols-2 gap-4 mt-8">
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-200 transform hover:scale-105 transition-transform duration-300">
                    <div className="text-3xl font-black text-yellow-600 mb-2">{yearsExp.toLocaleString()}+</div>
                    <div className="text-sm text-gray-700 font-semibold uppercase">Years Experience</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200 transform hover:scale-105 transition-transform duration-300">
                    <div className="text-3xl font-black text-blue-600 mb-2">{eventsOrg.toLocaleString()}+</div>
                    <div className="text-sm text-gray-700 font-semibold uppercase">Events Organized</div>
                  </div>
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200 transform hover:scale-105 transition-transform duration-300">
                    <div className="text-3xl font-black text-green-600 mb-2">{views.toLocaleString()}</div>
                    <div className="text-sm text-gray-700 font-semibold uppercase">Total Views</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200 transform hover:scale-105 transition-transform duration-300">
                    <div className="text-3xl font-black text-purple-600 mb-2">{reach.toLocaleString()}</div>
                    <div className="text-sm text-gray-700 font-semibold uppercase">Total Reach</div>
                  </div>
                </div>
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>

      {/* CTA Section with Professional Background */}
      <section className="relative py-16 md:py-20 overflow-hidden">
        {/* Professional Background Image */}
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.7)), url('/images/event-header.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
            imageRendering: 'crisp-edges'
          }}
        ></div>
        
        {/* Professional Overlay Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-gray-900/60 to-black/70"></div>
        
        {/* Animated Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-yellow-400/10 to-orange-400/8 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-yellow-400/8 to-yellow-600/6 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollSection direction="up" delay={0}>
            <div className="max-w-5xl mx-auto">
              {/* Professional Logo */}
              <div className="mb-8">
                <img 
                  src="/marathon-logo-new.png" 
                  alt="Marathon Logo" 
                  className="w-16 h-16 md:w-20 md:h-20 mx-auto object-contain drop-shadow-2xl mb-4"
                  style={{ 
                    filter: 'brightness(1.4) contrast(1.5) saturate(1.3) drop-shadow(0 8px 16px rgba(0,0,0,0.4))',
                    imageRendering: 'crisp-edges',
                    WebkitImageRendering: 'crisp-edges',
                    MozImageRendering: 'crisp-edges'
                  }}
                  loading="lazy"
                />
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8 drop-shadow-2xl">
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-300 bg-clip-text text-transparent">
                  Ready to Organize Your Next Event?
                </span>
              </h2>
              
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8"></div>
              
              <p className="text-2xl md:text-3xl text-gray-200 mb-12 leading-relaxed font-medium max-w-4xl mx-auto">
                Partner with Fitcover360 for professional event management services that deliver exceptional results. 
                From concept to execution, we ensure your marathon event exceeds expectations.
              </p>
              
              {/* Professional CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <a
                  href="/contact"
                  className="group relative inline-flex items-center gap-3 bg-yellow-400 text-black px-10 py-5 font-black text-lg uppercase tracking-wider hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-yellow-400/25 border-2 border-yellow-400"
                >
                  <span className="relative z-10">Contact Us Today</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-300 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
                
                <a
                  href="/gallery"
                  className="group relative inline-flex items-center gap-3 bg-transparent border-2 border-white text-white px-10 py-5 font-black text-lg uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  <span className="relative z-10">View Our Work</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              </div>
              
              {/* Professional Contact Info */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white/15 backdrop-blur-xl rounded-lg p-6 border border-white/30 shadow-xl">
                  <div className="text-yellow-400 text-2xl mb-2">📧</div>
                  <div className="text-white font-bold mb-1 text-lg">Email Us</div>
                  <div className="text-gray-300 text-base md:text-lg">shubham@fitcover360.com</div>
                </div>
                <div className="bg-white/15 backdrop-blur-xl rounded-lg p-6 border border-white/30 shadow-xl">
                  <div className="text-yellow-400 text-2xl mb-2">📞</div>
                  <div className="text-white font-bold mb-1 text-lg">Call Us</div>
                  <div className="text-gray-300 text-base md:text-lg">+91 9284088936</div>
                </div>
                <div className="bg-white/15 backdrop-blur-xl rounded-lg p-6 border border-white/30 shadow-xl">
                  <div className="text-yellow-400 text-2xl mb-2">📍</div>
                  <div className="text-white font-bold mb-1 text-lg">Visit Us</div>
                  <div className="text-gray-300 text-base md:text-lg">Pune, Maharashtra</div>
                </div>
              </div>
            </div>
          </ScrollSection>
        </div>
      </section>
    </div>
  );
};

export default About;