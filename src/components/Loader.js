import React from 'react';
import { FaRunning } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Marathon Logo with Animation */}
        <div className="relative mb-8">
          {/* Outer rotating ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 border-4 border-primary-200 border-t-primary-600 rounded-none animate-spin"></div>
          </div>
          
          {/* Middle pulsing ring */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 border-4 border-primary-300 border-t-primary-500 rounded-none animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          </div>
          
          {/* Logo container with pulse */}
          <div className="relative flex items-center justify-center">
            <div className="absolute inset-0 bg-primary-400 rounded-none blur-2xl opacity-30 animate-pulse"></div>
            <div className="relative bg-white rounded-none p-4 shadow-2xl">
              <img
                src="/marathon-logo.png"
                alt="Marathon Logo"
                className="h-16 w-16 object-contain animate-bounce"
                style={{ animationDuration: '2s' }}
              />
            </div>
          </div>
        </div>

        {/* Loading Text */}
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <FaRunning className="text-primary-600 animate-pulse" />
            <h3 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
              Loading...
            </h3>
          </div>
          <p className="text-gray-600 text-sm">Preparing your marathon experience</p>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-6">
          <div className="w-2 h-2 bg-primary-600 rounded-none animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-2 h-2 bg-primary-600 rounded-none animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2 h-2 bg-primary-600 rounded-none animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;

