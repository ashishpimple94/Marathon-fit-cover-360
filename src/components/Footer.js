import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-gray-300 mt-auto relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-yellow-400/5 to-orange-400/3 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-gradient-to-br from-yellow-400/3 to-yellow-600/2 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Main Footer Content - 3 Columns Desktop, Stack Mobile */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-8 lg:gap-12 mb-8">
          
          {/* Left: Logo & About */}
          <div className="flex-1 lg:max-w-[33%]">
            <div className="mb-6">
              <img 
                src="/marathon-logo-new.png" 
                alt="Marathon Logo" 
                className="h-20 w-auto mb-6 drop-shadow-2xl"
              />
            </div>
            <p className="text-gray-400 leading-relaxed text-base md:text-lg">
              A Marathon is an event, where we meet and learn that people who are changing the world are not someone who are from out of this world.
            </p>
            
            {/* Quick Links - Below About */}
            <div className="mt-6">
              <h4 className="text-white font-bold text-base md:text-lg mb-3 uppercase">Quick Links</h4>
              <div className="flex flex-wrap gap-3">
                <Link to="/" className="text-gray-400 hover:text-yellow-400 transition-colors text-base md:text-lg">Home</Link>
                <span className="text-gray-600">•</span>
                <Link to="/about" className="text-gray-400 hover:text-yellow-400 transition-colors text-base md:text-lg">About</Link>
                <span className="text-gray-600">•</span>
                <Link to="/gallery" className="text-gray-400 hover:text-yellow-400 transition-colors text-base md:text-lg">Gallery</Link>
                <span className="text-gray-600">•</span>
                <Link to="/get-involved" className="text-gray-400 hover:text-yellow-400 transition-colors text-base md:text-lg">Get Involved</Link>
                <span className="text-gray-600">•</span>
                <Link to="/contact" className="text-gray-400 hover:text-yellow-400 transition-colors text-base md:text-lg">Contact</Link>
              </div>
            </div>
          </div>

          {/* Middle: Contact Details */}
          <div className="flex-1 lg:max-w-[33%]">
            <h3 className="text-white font-bold text-xl mb-6 uppercase">
              <span className="border-b-2 border-yellow-400 pb-2">Contact Details</span>
            </h3>
            <ul className="space-y-4 text-base md:text-lg">
              <li className="flex items-start">
                <FaPhone className="w-4 h-4 mt-1 mr-3 flex-shrink-0 text-yellow-400" />
                <a href="tel:+919284088936" className="text-gray-300 hover:text-yellow-400 transition-colors">+ 91 9284088936</a>
              </li>
              <li className="flex items-start">
                <FaEnvelope className="w-4 h-4 mt-1 mr-3 flex-shrink-0 text-yellow-400" />
                <div>
                  <a href="mailto:shubham@fitcover360.com" className="text-gray-300 hover:text-yellow-400 transition-colors block">shubham@fitcover360.com</a>
                </div>
              </li>
              <li className="flex items-start">
                <FaMapMarkerAlt className="w-4 h-4 mt-1 mr-3 flex-shrink-0 text-yellow-400" />
                <span className="text-gray-300">Pune, Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Right: Customer Support */}
          <div className="flex-1 lg:max-w-[33%]">
            <h3 className="text-white font-bold text-xl mb-6 uppercase">
              <span className="border-b-2 border-yellow-400 pb-2">Customer Support</span>
            </h3>
            <ul className="space-y-3 text-base md:text-lg text-gray-300">
              <li className="font-bold text-yellow-400">FITCOVER360</li>
              <li>Working Days: Monday - Friday</li>
              <li>Business Hours: 10 AM - 5 PM</li>
              <li className="pt-2">
                <span className="text-gray-400">For Sponsorships:</span><br/>
                <a href="mailto:shubham@fitcover360.com" className="text-gray-300 hover:text-yellow-400 transition-colors">shubham@fitcover360.com</a>
              </li>
              <li>
                <span className="text-gray-400">Bulk Registrations:</span><br/>
                <a href="mailto:shubham@fitcover360.com" className="text-gray-300 hover:text-yellow-400 transition-colors">shubham@fitcover360.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Bottom Bar */}
        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col items-center space-y-4">
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: FaFacebookF, color: 'bg-blue-600 hover:bg-blue-500', href: '#', label: 'Facebook' },
                { icon: FaInstagram, color: 'bg-pink-600 hover:bg-pink-500', href: 'https://www.instagram.com/punekarhalfmarathon/', label: 'Instagram' },
                { icon: FaTwitter, color: 'bg-blue-400 hover:bg-blue-300', href: '#', label: 'Twitter' },
                { icon: FaLinkedinIn, color: 'bg-blue-700 hover:bg-blue-600', href: '#', label: 'LinkedIn' },
                { icon: FaYoutube, color: 'bg-red-600 hover:bg-red-500', href: '#', label: 'YouTube' }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 ${social.color} rounded-full flex items-center justify-center text-white transition-all duration-300 transform hover:scale-110 shadow-lg`}
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            
            {/* Copyright & Links - Center on Mobile, Right on Desktop */}
            <div className="text-sm md:text-base text-gray-400 text-center lg:ml-[180px]">
              <p className="mb-2">&copy; {new Date().getFullYear()} Pune Half Marathon. Organized by <span className="text-yellow-400 font-bold">Fitcover360</span></p>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 justify-center items-center mb-2">
                <Link to="/privacy-policy" className="hover:text-yellow-400 transition-colors text-sm md:text-base">Privacy Policy</Link>
                <span className="hidden sm:inline text-gray-600">•</span>
                <Link to="/terms-and-conditions" className="hover:text-yellow-400 transition-colors text-sm md:text-base">Terms & Conditions</Link>
              </div>
              <p className="text-xs md:text-base text-gray-500">
                Developed & Designed By <a href="https://xtendonline.com" target="_blank" rel="noopener noreferrer" className="text-yellow-400 hover:text-yellow-300 transition-colors font-semibold">XtendOnline</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

