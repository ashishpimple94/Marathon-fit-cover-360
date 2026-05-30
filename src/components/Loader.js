import React from 'react';
import { FaRunning } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Animated Running Icon */}
        <div className="relative flex items-center justify-center">
          <FaRunning className="w-24 h-24 md:w-32 md:h-32 text-primary-600 animate-bounce" />
        </div>
        <p className="mt-4 text-lg font-bold text-primary-600">Loading...</p>
      </div>
    </div>
  );
};

export default Loader;

