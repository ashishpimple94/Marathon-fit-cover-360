import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaPaperPlane, FaUser, FaBuilding, FaSms, FaWhatsapp, FaInstagram, FaFacebook, FaTwitter, FaLinkedin, FaExclamationTriangle, FaSpinner } from 'react-icons/fa';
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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');

  // Form validation
  const validateField = (name, value) => {
    switch (name) {
      case 'firstName':
        return value.trim().length < 2 ? 'First name must be at least 2 characters' : '';
      case 'lastName':
        return value.trim().length < 2 ? 'Last name must be at least 2 characters' : '';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? 'Please enter a valid email address' : '';
      case 'phone':
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        return value && !phoneRegex.test(value.replace(/\s/g, '')) ? 'Please enter a valid phone number' : '';
      case 'subject':
        return value.trim().length < 5 ? 'Subject must be at least 5 characters' : '';
      case 'privacyTermsAccepted':
        return !value ? 'You must accept the privacy terms to continue' : '';
      default:
        return '';
    }
  };

  const validateForm = () => {
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      if (key !== 'company' && key !== 'smsAuthorization') { // company and smsAuthorization are optional
        const error = validateField(key, formData[key]);
        if (error) newErrors[key] = error;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    const name = e.target.name;
    
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }

    // Validate field on blur if it was touched
    if (touched[name]) {
      const error = validateField(name, value);
      setErrors({
        ...errors,
        [name]: error
      });
    }
  };

  const handleBlur = (e) => {
    const name = e.target.name;
    setTouched({
      ...touched,
      [name]: true
    });

    const error = validateField(name, formData[name]);
    setErrors({
      ...errors,
      [name]: error
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm()) {
      // Mark all fields as touched to show errors
      const allTouched = {};
      Object.keys(formData).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Send email with timeout handling
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Request timeout - Please try again')), 30000)
      );
      const emailResult = await Promise.race([sendContactEmail(formData), timeoutPromise]);
      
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
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary-50 via-white to-primary-100 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-500 to-primary-700 py-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-primary-800/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        
        {/* Logo - Top Right Corner */}
        <div className="absolute top-8 right-8 z-30">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF3vggjhuOZmFas0Banc5S-e7a5X2UCz02w&s" 
            alt="Sponsor Logo" 
            className="h-20 md:h-24 lg:h-28 w-auto drop-shadow-xl bg-white/90 rounded-lg p-2 border border-white/30"
          />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <ScrollSection direction="zoom" delay={0}>
            {/* Logo Section */}
            <div className="mb-8 flex justify-center">
              <div className="relative">
                <img 
                  src="/marathon-logo-new.png" 
                  alt="Marathon Logo" 
                  className="h-24 md:h-32 lg:h-40 w-auto mx-auto animate-float drop-shadow-2xl"
                />
                <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse-glow"></div>
              </div>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 animate-slide-up drop-shadow-2xl tracking-tight">
              <span className="inline-block luxury-text">Contact Us</span>
            </h1>
            <div className="w-24 md:w-32 lg:w-36 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-4"></div>
            <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-6 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Information */}
            <ScrollSection direction="left" delay={0}>
              <div className="space-y-8">
                <div className="space-y-6">
                  <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-6 luxury-text">
                    Get in Touch
                  </h2>
                  <p className="text-base text-gray-600 mb-6">
                    Reach out to us through any of these channels. We're here to help!
                  </p>
                </div>

                <div className="space-y-4">
                  <ScrollSection direction="up" delay={100} once={true}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover transition-all duration-500" style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-luxury-pulse">
                          <FaEnvelope className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">Email</h3>
                          <a href="mailto:shubham@fitcover360.com" className="text-primary-600 hover:text-primary-700 font-semibold text-lg transition-colors inline-flex items-center gap-2 hover:gap-3">
                            shubham@fitcover360.com
                            <FaPaperPlane className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>

                  <ScrollSection direction="up" delay={200} once={true}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover transition-all duration-500" style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          <FaWhatsapp className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">WhatsApp</h3>
                          <a href="https://wa.me/919284088936" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 font-semibold text-lg transition-colors inline-flex items-center gap-2 hover:gap-3">
                            +91 9284088936
                            <FaWhatsapp className="w-4 h-4 transform group-hover:scale-110 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>

                  <ScrollSection direction="up" delay={300} once={true}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover transition-all duration-500" style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          <FaPhone className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">Phone</h3>
                          <a href="tel:+919284088936" className="text-blue-600 hover:text-blue-700 font-semibold text-lg transition-colors inline-flex items-center gap-2 hover:gap-3">
                            +91 9284088936
                            <FaPhone className="w-4 h-4 transform group-hover:scale-110 transition-transform" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>

                  <ScrollSection direction="up" delay={400} once={true}>
                    <div className="group luxury-glass p-6 border-2 border-white/30 shadow-xl luxury-hover transition-all duration-500" style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}>
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                          <FaMapMarkerAlt className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">Address</h3>
                          <p className="text-gray-700 font-medium leading-relaxed">
                            GAT NO 101 Plot No. 52C<br />
                            Jogeshwari Suncity Kesanand<br />
                            Pune, Maharashtra - 412207
                          </p>
                          <a 
                            href="https://maps.google.com/?q=GAT+NO+101+Plot+No.+52C+Jogeshwari+Suncity+Kesanand+Pune+Maharashtra+412207" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-2 text-red-600 hover:text-red-700 font-semibold transition-colors hover:gap-3"
                          >
                            View on Map
                            <FaMapMarkerAlt className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                </div>

                {/* Social Media Links */}
                <ScrollSection direction="up" delay={500} once={true}>
                  <div className="luxury-glass p-6 border-2 border-primary-200/50 shadow-2xl">
                    <h3 className="text-xl font-black text-gray-900 mb-4 flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center mr-3 shadow-lg">
                        <FaInstagram className="w-5 h-5 text-white" />
                      </div>
                      Follow Us
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      <a href="#" className="group flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                        <FaInstagram className="w-4 h-4" />
                        Instagram
                      </a>
                      <a href="#" className="group flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                        <FaFacebook className="w-4 h-4" />
                        Facebook
                      </a>
                      <a href="#" className="group flex items-center gap-2 bg-gradient-to-r from-blue-400 to-blue-500 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                        <FaTwitter className="w-4 h-4" />
                        Twitter
                      </a>
                      <a href="#" className="group flex items-center gap-2 bg-gradient-to-r from-blue-700 to-blue-800 text-white px-4 py-2 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                        <FaLinkedin className="w-4 h-4" />
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </ScrollSection>

                <ScrollSection direction="up" delay={600} once={true}>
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
                    <div className="p-8 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl shadow-2xl animate-luxury-entrance">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mr-6 shadow-lg animate-luxury-pulse">
                          <FaCheckCircle className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <p className="text-green-800 font-black text-2xl mb-2">
                            Message Sent Successfully! 🎉
                          </p>
                          <p className="text-green-700 font-semibold text-lg">
                            Thank you for reaching out! We'll get back to you within 24 hours.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {submitError && (
                      <div className="p-4 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl shadow-lg animate-luxury-entrance">
                        <div className="flex items-center">
                          <FaExclamationTriangle className="w-5 h-5 text-red-600 mr-3" />
                          <p className="text-red-700 font-semibold">{submitError}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="firstName" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                          <FaUser className="w-4 h-4 mr-2 text-primary-600" />
                          First Name *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-3 border-2 rounded-xl font-semibold text-gray-900 placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.firstName && touched.firstName
                              ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-red-200'
                              : 'border-gray-300 bg-white/80 focus:border-primary-500 focus:ring-primary-200 hover:border-primary-400'
                          }`}
                          placeholder="Enter your first name"
                          required
                        />
                        {errors.firstName && touched.firstName && (
                          <p className="mt-2 text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                            <FaExclamationTriangle className="w-4 h-4 mr-1" />
                            {errors.firstName}
                          </p>
                        )}
                      </div>

                      <div className="group">
                        <label htmlFor="lastName" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                          <FaUser className="w-4 h-4 mr-2 text-primary-600" />
                          Last Name *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-3 border-2 rounded-xl font-semibold text-gray-900 placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.lastName && touched.lastName
                              ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-red-200'
                              : 'border-gray-300 bg-white/80 focus:border-primary-500 focus:ring-primary-200 hover:border-primary-400'
                          }`}
                          placeholder="Enter your last name"
                          required
                        />
                        {errors.lastName && touched.lastName && (
                          <p className="mt-2 text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                            <FaExclamationTriangle className="w-4 h-4 mr-1" />
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="group">
                      <label htmlFor="company" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                        <FaBuilding className="w-4 h-4 mr-2 text-primary-600" />
                        Company (Optional)
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl font-semibold text-gray-900 placeholder-gray-500 bg-white/80 transition-all duration-300 focus:outline-none focus:border-primary-500 focus:ring-4 focus:ring-primary-200 hover:border-primary-400"
                        placeholder="Your company name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                          <FaPhone className="w-4 h-4 mr-2 text-primary-600" />
                          Phone (Optional)
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-3 border-2 rounded-xl font-semibold text-gray-900 placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.phone && touched.phone
                              ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-red-200'
                              : 'border-gray-300 bg-white/80 focus:border-primary-500 focus:ring-primary-200 hover:border-primary-400'
                          }`}
                          placeholder="+91 9876543210"
                        />
                        {errors.phone && touched.phone && (
                          <p className="mt-2 text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                            <FaExclamationTriangle className="w-4 h-4 mr-1" />
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="group">
                        <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                          <FaEnvelope className="w-4 h-4 mr-2 text-primary-600" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-3 border-2 rounded-xl font-semibold text-gray-900 placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.email && touched.email
                              ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-red-200'
                              : 'border-gray-300 bg-white/80 focus:border-primary-500 focus:ring-primary-200 hover:border-primary-400'
                          }`}
                          placeholder="your.email@example.com"
                          required
                        />
                        {errors.email && touched.email && (
                          <p className="mt-2 text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                            <FaExclamationTriangle className="w-4 h-4 mr-1" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="group">
                      <label htmlFor="subject" className="block text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide flex items-center">
                        <FaSms className="w-4 h-4 mr-2 text-primary-600" />
                        Message *
                      </label>
                      <textarea
                        id="subject"
                        name="subject"
                        rows="5"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-4 py-3 border-2 rounded-xl font-semibold text-gray-900 placeholder-gray-500 transition-all duration-300 focus:outline-none focus:ring-4 resize-none ${
                          errors.subject && touched.subject
                            ? 'border-red-500 bg-red-50 focus:border-red-600 focus:ring-red-200'
                            : 'border-gray-300 bg-white/80 focus:border-primary-500 focus:ring-primary-200 hover:border-primary-400'
                        }`}
                        placeholder="Tell us about your inquiry, questions, or how we can help you..."
                        required
                      ></textarea>
                      {errors.subject && touched.subject && (
                        <p className="mt-2 text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                          <FaExclamationTriangle className="w-4 h-4 mr-1" />
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          id="privacyTermsAccepted"
                          name="privacyTermsAccepted"
                          checked={formData.privacyTermsAccepted}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-5 h-5 rounded border-2 mr-3 mt-0.5 transition-all duration-300 ${
                            errors.privacyTermsAccepted && touched.privacyTermsAccepted
                              ? 'border-red-500 text-red-600 focus:ring-red-200'
                              : 'border-gray-300 text-primary-600 focus:ring-primary-200'
                          }`}
                          required
                        />
                        <label htmlFor="privacyTermsAccepted" className="text-sm text-gray-700 font-semibold">
                          I agree to the{' '}
                          <Link to="/privacy" className="text-primary-600 hover:text-primary-700 underline font-bold">
                            Privacy Policy
                          </Link>{' '}
                          and{' '}
                          <Link to="/terms" className="text-primary-600 hover:text-primary-700 underline font-bold">
                            Terms of Service
                          </Link>
                          . *
                        </label>
                      </div>
                      {errors.privacyTermsAccepted && touched.privacyTermsAccepted && (
                        <p className="text-sm text-red-600 font-semibold flex items-center animate-luxury-entrance">
                          <FaExclamationTriangle className="w-4 h-4 mr-1" />
                          {errors.privacyTermsAccepted}
                        </p>
                      )}

                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          id="smsAuthorization"
                          name="smsAuthorization"
                          checked={formData.smsAuthorization}
                          onChange={handleChange}
                          className="w-5 h-5 text-primary-600 border-2 border-gray-300 rounded mr-3 mt-0.5 focus:ring-primary-200 transition-all duration-300"
                        />
                        <label htmlFor="smsAuthorization" className="text-sm text-gray-700 font-semibold">
                          I authorize receiving SMS notifications and updates about the marathon.
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-primary-600 to-primary-700 text-white font-black text-lg py-4 px-8 rounded-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? (
                        <>
                          <FaSpinner className="w-5 h-5 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <FaPaperPlane className="w-5 h-5" />
                          Send Message
                        </>
                      )}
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
