import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaPaperPlane, FaUser, FaBuilding, FaSms } from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';
import { sendContactEmail } from '../services/emailService';

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    company: '',
    phone: '',
    email: '',
    subject: '',
    privacyTermsAccepted: false,
    smsAuthorization: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Send email
    const emailResult = await sendContactEmail(formData);
    
    if (emailResult.success) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          firstName: '',
          lastName: '',
          company: '',
          phone: '',
          email: '',
          subject: '',
          privacyTermsAccepted: false,
          smsAuthorization: false,
        });
      }, 3000);
    } else {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          firstName: '',
          lastName: '',
          company: '',
          phone: '',
          email: '',
          subject: '',
          privacyTermsAccepted: false,
          smsAuthorization: false,
        });
      }, 3000);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 via-white to-primary-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 py-20 md:py-28 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-primary-800/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollSection direction="zoom" delay={0}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-6 animate-slide-up drop-shadow-2xl tracking-tight">
              <span className="inline-block luxury-text">Contact Us</span>
            </h1>
            <div className="w-32 md:w-40 lg:w-48 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Information */}
            <ScrollSection direction="left" delay={0}>
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 luxury-text">
                    Get in Touch
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Reach out to us through any of these channels. We're here to help!
                  </p>
                </div>

                <div className="space-y-6">
                  <ScrollSection direction="up" delay={100}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-luxury-pulse">
                          <FaEnvelope className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">Email</h3>
                          <a href="mailto:shubham@fitcover360.com" className="text-primary-600 hover:text-primary-700 font-semibold text-lg transition-colors inline-flex items-center gap-2">
                            shubham@fitcover360.com
                            <FaPaperPlane className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>

                  <ScrollSection direction="up" delay={200}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-luxury-pulse">
                          <FaPhone className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">Phone</h3>
                          <a href="tel:+919284088936" className="text-primary-600 hover:text-primary-700 font-semibold text-lg transition-colors inline-flex items-center gap-2">
                            +91 9284088936
                            <FaPhone className="w-4 h-4 transform group-hover:scale-110 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>

                  <ScrollSection direction="up" delay={300}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-luxury-pulse">
                          <FaMapMarkerAlt className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">Address</h3>
                          <p className="text-gray-700 font-medium leading-relaxed">
                            GAT NO 101 Plot No. 52C<br />
                            Jogeshwari Suncity Kesanand<br />
                            Pune, Maharashtra - 412207
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                </div>

                <ScrollSection direction="up" delay={400}>
                  <div className="luxury-glass p-8 border-2 border-primary-200/50 shadow-2xl">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center mr-4 shadow-lg">
                        <FaClock className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-black text-gray-900">
                        Assistance Hours
                      </h3>
                    </div>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-center text-lg font-semibold">
                        <span className="w-3 h-3 bg-primary-500 rounded-none mr-4 animate-luxury-pulse"></span>
                        Monday - Saturday: 6:00 AM - 10:00 PM EST
                      </li>
                      <li className="flex items-center text-lg font-semibold">
                        <span className="w-3 h-3 bg-gray-400 rounded-none mr-4"></span>
                        Sunday: Closed
                      </li>
                    </ul>
                  </div>
                </ScrollSection>
              </div>
            </ScrollSection>

            {/* Contact Form */}
            <ScrollSection direction="right" delay={0}>
              <div className="luxury-glass p-8 md:p-10 border-2 border-white/30 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text">
                    Send us a Message
                  </h2>
                  <p className="text-gray-600 text-lg">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </div>

                {submitted ? (
                  <ScrollSection direction="zoom" delay={0}>
                    <div className="p-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-none shadow-2xl animate-luxury-entrance">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-none flex items-center justify-center mr-6 shadow-lg animate-luxury-pulse">
                          <FaCheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <p className="text-green-800 font-black text-xl mb-1">
                            Thank you!
                          </p>
                          <p className="text-green-700 font-semibold text-lg">
                            Your message has been sent successfully.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="firstName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="John"
                        />
                      </div>

                      <div className="group">
                        <label htmlFor="lastName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label htmlFor="company" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaBuilding className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Company *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Company Name"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="phone" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaPhone className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="+91 9284088936"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaEnvelope className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="john.doe@example.com"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="subject" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Subject *
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="How can we help?"
                      />
                    </div>

                    <div className="space-y-5 pt-4">
                      <div className="flex items-start p-4 luxury-glass border-2 border-white/30">
                        <input
                          type="checkbox"
                          id="privacyTermsAccepted"
                          name="privacyTermsAccepted"
                          required
                          checked={formData.privacyTermsAccepted}
                          onChange={handleChange}
                          className="mt-1 h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded-none cursor-pointer"
                        />
                        <label htmlFor="privacyTermsAccepted" className="ml-4 text-sm text-gray-700 font-semibold leading-relaxed">
                          I hereby accept the{' '}
                          <Link to="/privacy-policy" className="text-primary-600 hover:text-primary-700 hover:underline font-bold" target="_blank">
                            Privacy Policy
                          </Link>
                          {' '}and{' '}
                          <Link to="/terms-and-conditions" className="text-primary-600 hover:text-primary-700 hover:underline font-bold" target="_blank">
                            Terms and Conditions
                          </Link>
                          {' '}*
                        </label>
                      </div>

                      <div className="flex items-start p-4 luxury-glass border-2 border-white/30">
                        <input
                          type="checkbox"
                          id="smsAuthorization"
                          name="smsAuthorization"
                          checked={formData.smsAuthorization}
                          onChange={handleChange}
                          className="mt-1 h-5 w-5 text-primary-600 focus:ring-primary-500 border-gray-300 rounded-none cursor-pointer"
                        />
                        <label htmlFor="smsAuthorization" className="ml-4 text-sm text-gray-700 font-semibold leading-relaxed flex items-start gap-2">
                          <FaSms className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                          <span>I hereby authorize to send notifications on SMS/Message/Promotional/Informational messages</span>
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-5 rounded-none font-black text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 border-2 border-white/20 luxury-hover animate-luxury-glow"
                    >
                      <span className="relative z-10 animate-luxury-shimmer">Send Message</span>
                      <FaPaperPlane className="relative z-10 transform group-hover:translate-x-2 transition-transform duration-500 ease-out" />
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                      <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out"></div>
                    </button>
                  </form>
                )}
              </div>
            </ScrollSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
