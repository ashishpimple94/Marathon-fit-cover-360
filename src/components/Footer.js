import React from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import ScrollSection from './ScrollSection';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 mt-auto border-t-2 border-gray-700/50 relative overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      ></div>
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* About Section */}
          <ScrollSection direction="up" delay={0}>
            <div className="group">
              <h3 className="text-white text-xl md:text-2xl font-black mb-4 bg-gradient-to-r from-primary-400 via-primary-300 to-primary-400 bg-clip-text text-transparent luxury-text">
                Fitcover360
              </h3>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed font-medium group-hover:text-gray-300 transition-colors">
                Official marathon event website. Join us for an unforgettable running experience.
              </p>
            </div>
          </ScrollSection>

          {/* Quick Links */}
          <ScrollSection direction="up" delay={100}>
            <div className="group">
              <h3 className="text-white text-lg md:text-xl font-black mb-4 luxury-text">Quick Links</h3>
              <ul className="space-y-3 text-sm md:text-base">
                <li>
                  <Link to="/" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                    <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                    <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    Home
                  </Link>
                </li>
              <li>
                <Link to="/about" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                  <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                  <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/get-involved" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                    <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                    <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    Get Involved
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                    <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                    <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollSection>

          {/* Legal */}
          <ScrollSection direction="up" delay={200}>
            <div className="group">
              <h3 className="text-white text-lg md:text-xl font-black mb-4 luxury-text">Legal</h3>
              <ul className="space-y-3 text-sm md:text-base">
                <li>
                  <Link to="/privacy-policy" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                    <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                    <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms-and-conditions" className="hover:text-primary-400 transition-all duration-300 flex items-center group/link font-semibold">
                    <span className="w-0 group-hover/link:w-2 h-0.5 bg-primary-400 mr-0 group-hover/link:mr-2 transition-all duration-300"></span>
                    <FaArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover/link:opacity-100 transform group-hover/link:translate-x-1 transition-all duration-300" />
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </ScrollSection>

          {/* Contact Info */}
          <ScrollSection direction="up" delay={300}>
            <div className="group">
              <h3 className="text-white text-lg md:text-xl font-black mb-4 luxury-text">Contact</h3>
              <ul className="space-y-4 text-sm md:text-base">
                <li>
                  <a href="mailto:shubham@fitcover360.com" className="hover:text-primary-400 transition-all duration-300 flex items-start group/link font-semibold">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center mr-3 mt-0.5 shadow-lg transform group-hover/link:scale-110 group-hover/link:rotate-3 transition-all duration-500">
                      <FaEnvelope className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">shubham@fitcover360.com</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+919284088936" className="hover:text-primary-400 transition-all duration-300 flex items-start group/link font-semibold">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center mr-3 mt-0.5 shadow-lg transform group-hover/link:scale-110 group-hover/link:rotate-3 transition-all duration-500">
                      <FaPhone className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="group-hover/link:translate-x-1 transition-transform duration-300">+91 9284088936</span>
                  </a>
                </li>
                <li className="pt-2">
                  <div className="flex items-start group/link">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center mr-3 mt-0.5 shadow-lg transform group-hover/link:scale-110 group-hover/link:rotate-3 transition-all duration-500">
                      <FaMapMarkerAlt className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-gray-400 group-hover/link:text-gray-300 transition-colors font-medium leading-relaxed">GAT NO 101 Plot No. 52C,<br />
                    Jogeshwari Suncity Kesanand,<br />
                    Pune, Maharashtra - 412207</span>
                  </div>
                </li>
              </ul>
            </div>
          </ScrollSection>
        </div>

        <ScrollSection direction="up" delay={400}>
          <div className="border-t-2 border-gray-700/50 mt-12 pt-8 text-center">
            <p className="text-sm md:text-base text-gray-400 font-semibold">
              &copy; {new Date().getFullYear()} Fitcover360. All rights reserved.
            </p>
          </div>
        </ScrollSection>
      </div>
    </footer>
  );
};

export default Footer;

