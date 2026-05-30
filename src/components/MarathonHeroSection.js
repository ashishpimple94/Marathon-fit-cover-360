import React from 'react';
import { Link } from 'react-router-dom';

const MarathonHeroSection = () => {
  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      <div className="flex h-full">
        {/* Left Side - Content */}
        <div className="w-1/2 flex items-center justify-center p-8 md:p-16 relative z-10">
          <div className="max-w-lg text-white space-y-8">
            {/* Main Heading */}
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
                <span className="block">ONE START LINE.</span>
                <span className="block">THOUSANDS OF STORIES.</span>
                <span className="block text-yellow-400">WE RAN TOGETHER.</span>
                <span className="block text-yellow-400">WE RAN STRONGER.</span>
              </h1>
            </div>
            
            {/* Date - Hidden as event has passed */}
            {/* <div className="text-yellow-400 text-2xl md:text-3xl font-black">
              FEB 01, 2026
            </div> */}
            
            {/* Event Details */}
            <div className="space-y-2 text-white/90">
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-yellow-400"></div>
                <span className="text-lg font-semibold text-green-400">✓ 3rd Edition Successfully Completed</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1 h-4 bg-yellow-400"></div>
                <span className="text-lg font-semibold">Kharadi Pune, Maharashtra</span>
              </div>
              <p className="text-base leading-relaxed">
                Thousands of runners made history. Thank you for being part of it.
              </p>
            </div>
            
            {/* Gallery Button */}
            <div className="pt-4">
              <Link
                to="/gallery"
                className="inline-block bg-yellow-400 border-2 border-yellow-400 text-black px-8 py-3 font-bold text-lg uppercase tracking-wider hover:bg-transparent hover:text-yellow-400 transition-all duration-300 transform hover:scale-105"
              >
                VIEW GALLERY
              </Link>
            </div>
          </div>
        </div>
        
        {/* Right Side - Image */}
        <div className="w-1/2 relative">
          <img 
            src="/images/1.jpg" 
            alt="Marathon Runners at India Gate" 
            className="w-full h-full object-cover"
          />
          
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/60"></div>
          
          {/* Floating Elements */}
          <div className="absolute top-20 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 right-16 w-2 h-2 bg-white/60 rounded-full animate-bounce"></div>
          <div className="absolute top-1/3 right-8 w-1 h-1 bg-yellow-400/80 rounded-full animate-ping"></div>
        </div>
      </div>
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="heroGrid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#FFFFFF" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#heroGrid)" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default MarathonHeroSection;