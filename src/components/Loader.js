import React from 'react';
import { FaRunning } from 'react-icons/fa';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center z-50">
      <div className="text-center">
        {/* Run GIF Loader */}
        <div className="relative flex items-center justify-center">
          <img
            src="/images/run.gif"
            alt="Loading..."
            className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default Loader;

