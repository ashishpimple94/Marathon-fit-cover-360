import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaCheckCircle, FaPaperPlane, FaUser, FaBuilding, FaSms, FaWhatsapp, FaSpinner } from 'react-icons/fa';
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
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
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
    <div className="bg-gradient-to-br from-gray-900 via-black to-gray-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-800 via-black to-gray-900 py-12 md:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900/30 via-black/50 to-gray-800/30"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.02'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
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
              <div className="flex flex-col items-center">
                <span className="inline-block luxury-text">Contact Us</span>
                <span className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mt-2 drop-shadow-lg" style={{ fontFamily: 'serif' }}>संपर्क करा</span>
              </div>
            </h1>
            <div className="w-24 md:w-32 lg:w-36 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-4"></div>
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-6 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
              <span className="block mb-2 text-xl md:text-2xl lg:text-3xl">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</span>
              <span className="block text-lg md:text-xl lg:text-2xl text-white/90 font-medium" style={{ fontFamily: 'serif' }}>प्रश्न आहेत? आम्हाला तुमच्याकडून ऐकायला आवडेल. आम्हाला संदेश पाठवा आणि आम्ही लवकरात लवकर प्रतिसाद देऊ.</span>
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12 md:py-16 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
              
            {/* Left Side - Contact Information (Fixed Width like in GetInvolved) */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="space-y-4">
                <div className="p-5 border-2 border-gray-700 rounded-2xl text-left transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg shadow-black/30">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 transition-all duration-300">
                      <FaEnvelope className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2 transition-colors duration-300 text-blue-400">
                        Email
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        shubham@fitcover360.com
                      </p>
                    </div>
                  </div>
                </div>
                  
                <div className="p-5 border-2 border-gray-700 rounded-2xl text-left transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg shadow-black/30">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-green-600 to-green-700 rounded-xl flex items-center justify-center mr-4 transition-all duration-300">
                      <FaWhatsapp className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2 transition-colors duration-300 text-green-400">
                        WhatsApp
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        +91 9284088936
                      </p>
                    </div>
                  </div>
                </div>
                  
                <div className="p-5 border-2 border-gray-700 rounded-2xl text-left transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg shadow-black/30">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-red-600 to-red-700 rounded-xl flex items-center justify-center mr-4 transition-all duration-300">
                      <FaPhone className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2 transition-colors duration-300 text-red-400">
                        Phone
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        +91 9284088936
                      </p>
                    </div>
                  </div>
                </div>
                  
                <div className="p-5 border-2 border-gray-700 rounded-2xl text-left transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg shadow-black/30">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl flex items-center justify-center mr-4 transition-all duration-300">
                      <FaMapMarkerAlt className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold mb-2 transition-colors duration-300 text-gray-300">
                        Address
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        GAT NO 101 Plot No. 52C<br />
                        Jogeshwari Suncity Kesanand<br />
                        Pune, Maharashtra - 412207
                      </p>
                    </div>
                  </div>
                </div>
              </div>
      
              {/* Enhanced Help Section */}
              <div className="mt-8 p-6 bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 rounded-2xl shadow-lg shadow-black/30 relative">
                {/* Logo in help section */}
                <div className="absolute top-2 right-2 opacity-20">
                  <img 
                    src="/marathon-logo-new.png" 
                    alt="Marathon Logo" 
                    className="h-8 w-auto"
                  />
                </div>
                              
                <h4 className="text-lg font-bold text-white mb-4 flex items-center">
                  <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                    <FaEnvelope className="w-4 h-4 text-white" />
                  </span>
                  Need Help?
                </h4>
                <div className="space-y-3">
                  <a 
                    href="mailto:shubham@fitcover360.com" 
                    className="flex items-center gap-3 text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300 hover:bg-gray-700 p-2 rounded-lg"
                  >
                    <FaEnvelope className="w-4 h-4" />
                    <span>shubham@fitcover360.com</span>
                  </a>
                  <a 
                    href="https://wa.me/919284088936" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-green-400 hover:text-green-300 font-medium transition-colors duration-300 hover:bg-gray-700 p-2 rounded-lg"
                  >
                    <FaWhatsapp className="w-4 h-4" />
                    <span>WhatsApp Support</span>
                  </a>
                  <div className="flex items-center gap-3 text-gray-400 p-2">
                    <FaClock className="w-4 h-4" />
                    <span className="text-sm">Available 9 AM - 6 PM</span>
                  </div>
                </div>
              </div>
            </div>
      
            {/* Right Side - Contact Form */}
            <div className="flex-1">
              <div className="bg-gray-800 border-2 border-gray-700 rounded-2xl p-8 shadow-2xl shadow-black/40 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-900/30 to-indigo-900/30 rounded-full -translate-y-16 translate-x-16 opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-900/30 to-emerald-900/30 rounded-full translate-y-12 -translate-x-12 opacity-30"></div>
                                
                {/* Logo Watermark */}
                <div className="absolute top-4 right-4 opacity-10">
                  <img 
                    src="/marathon-logo-new.png" 
                    alt="Marathon Logo" 
                    className="h-16 w-auto"
                  />
                </div>
                                
                <div className="relative z-10">
                  <div className="mb-8">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <img 
                          src="/marathon-logo-new.png" 
                          alt="Marathon Logo" 
                          className="h-8 w-auto filter brightness-0 invert"
                        />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          Send us a Message
                        </h3>
                        <p className="text-gray-300 text-lg">
                          Fill out the form below and we'll get back to you as soon as possible.
                        </p>
                      </div>
                    </div>
                                                
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500 w-1/4"></div>
                      </div>
                      <span className="text-base font-medium text-gray-400">Step 1 of 1</span>
                    </div>
                  </div>

                {submitted ? (
                  <div className="p-6 bg-gradient-to-r from-green-900/50 to-emerald-900/50 border-2 border-green-600 rounded-2xl shadow-lg shadow-black/30 animate-bounce">
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mr-4">
                        <FaCheckCircle className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-green-400 font-bold text-xl mb-1">Thank you! 🎉</p>
                        <p className="text-green-300 text-lg">Your message has been sent successfully.</p>
                        <p className="text-green-200 text-sm mt-2">We'll get back to you within 24 hours.</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {submitError && (
                      <div className="p-4 bg-red-900/30 border-2 border-red-600 rounded-xl text-red-400 flex items-center animate-shake">
                        <span className="text-xl mr-3">❌</span>
                        <div>
                          <p className="font-bold">Submission Error</p>
                          <p className="text-sm">{submitError}</p>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                          <FaUser className="w-5 h-5 mr-2 text-blue-400" />
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl font-semibold text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.firstName && touched.firstName
                              ? 'border-red-500 bg-red-900/30 focus:border-red-400 focus:ring-red-200/30'
                              : 'border-gray-600 bg-gray-700/50 focus:border-blue-400 focus:ring-blue-200/30 hover:border-blue-500'
                          }`}
                          placeholder="Enter your first name"
                          required
                        />
                        {errors.firstName && touched.firstName && (
                          <p className="mt-2 text-sm text-red-400 font-semibold flex items-center">
                            <span className="mr-1">⚠️</span>
                            {errors.firstName}
                          </p>
                        )}
                      </div>

                      <div className="group">
                        <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                          <FaUser className="w-5 h-5 mr-2 text-blue-400" />
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl font-semibold text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.lastName && touched.lastName
                              ? 'border-red-500 bg-red-900/30 focus:border-red-400 focus:ring-red-200/30'
                              : 'border-gray-600 bg-gray-700/50 focus:border-blue-400 focus:ring-blue-200/30 hover:border-blue-500'
                          }`}
                          placeholder="Enter your last name"
                          required
                        />
                        {errors.lastName && touched.lastName && (
                          <p className="mt-2 text-sm text-red-400 font-semibold flex items-center">
                            <span className="mr-1">⚠️</span>
                            {errors.lastName}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                        <FaBuilding className="w-5 h-5 mr-2 text-blue-400" />
                        Company (Optional)
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl font-semibold text-white placeholder-gray-400 bg-gray-700/50 transition-all duration-300 focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-200/30 hover:border-blue-500"
                        placeholder="Your company name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                          <FaPhone className="w-5 h-5 mr-2 text-blue-400" />
                          Phone (Optional)
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl font-semibold text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.phone && touched.phone
                              ? 'border-red-500 bg-red-900/30 focus:border-red-400 focus:ring-red-200/30'
                              : 'border-gray-600 bg-gray-700/50 focus:border-blue-400 focus:ring-blue-200/30 hover:border-blue-500'
                          }`}
                          placeholder="+91 9876543210"
                        />
                        {errors.phone && touched.phone && (
                          <p className="mt-2 text-sm text-red-400 font-semibold flex items-center">
                            <span className="mr-1">⚠️</span>
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="group">
                        <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                          <FaEnvelope className="w-5 h-5 mr-2 text-blue-400" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-4 py-4 border-2 rounded-xl font-semibold text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:ring-4 ${
                            errors.email && touched.email
                              ? 'border-red-500 bg-red-900/30 focus:border-red-400 focus:ring-red-200/30'
                              : 'border-gray-600 bg-gray-700/50 focus:border-blue-400 focus:ring-blue-200/30 hover:border-blue-500'
                          }`}
                          placeholder="your.email@example.com"
                          required
                        />
                        {errors.email && touched.email && (
                          <p className="mt-2 text-sm text-red-400 font-semibold flex items-center">
                            <span className="mr-1">⚠️</span>
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="group">
                      <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                        <FaSms className="w-5 h-5 mr-2 text-blue-400" />
                        Message *
                      </label>
                      <textarea
                        name="subject"
                        rows="5"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-4 py-4 border-2 rounded-xl font-semibold text-white placeholder-gray-400 transition-all duration-300 focus:outline-none focus:ring-4 resize-none ${
                          errors.subject && touched.subject
                            ? 'border-red-500 bg-red-900/30 focus:border-red-400 focus:ring-red-200/30'
                            : 'border-gray-600 bg-gray-700/50 focus:border-blue-400 focus:ring-blue-200/30 hover:border-blue-500'
                        }`}
                        placeholder="Tell us about your inquiry, questions, or how we can help you..."
                        required
                      ></textarea>
                      {errors.subject && touched.subject && (
                        <p className="mt-2 text-sm text-red-400 font-semibold flex items-center">
                          <span className="mr-1">⚠️</span>
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          name="privacyTermsAccepted"
                          checked={formData.privacyTermsAccepted}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-5 h-5 rounded border-2 mr-3 mt-0.5 transition-all duration-300 ${
                            errors.privacyTermsAccepted && touched.privacyTermsAccepted
                              ? 'border-red-500 text-red-400 focus:ring-red-200/30'
                              : 'border-gray-500 text-blue-400 focus:ring-blue-200/30'
                          }`}
                          required
                        />
                        <label className="text-base text-gray-300 font-semibold">
                          I agree to the{' '}
                          <Link to="/privacy-policy" className="text-blue-400 hover:text-blue-300 underline font-bold">
                            Privacy Policy
                          </Link>{' '}
                          and{' '}
                          <Link to="/terms-and-conditions" className="text-blue-400 hover:text-blue-300 underline font-bold">
                            Terms of Service
                          </Link>
                          . *
                        </label>
                      </div>
                      {errors.privacyTermsAccepted && touched.privacyTermsAccepted && (
                        <p className="text-sm text-red-600 font-semibold flex items-center">
                          <span className="mr-1">⚠️</span>
                          {errors.privacyTermsAccepted}
                        </p>
                      )}

                      <div className="flex items-start">
                        <input
                          type="checkbox"
                          name="smsAuthorization"
                          checked={formData.smsAuthorization}
                          onChange={handleChange}
                          className="w-5 h-5 text-blue-400 border-2 border-gray-500 rounded mr-3 mt-0.5 focus:ring-blue-200/30 transition-all duration-300"
                        />
                        <label className="text-base text-gray-300 font-semibold">
                          I authorize receiving SMS notifications and updates about the marathon.
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white px-8 py-5 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-800 via-indigo-800 to-blue-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                      <div className="relative z-10 flex items-center gap-3">
                        {isSubmitting ? (
                          <>
                            <FaSpinner className="w-5 h-5 animate-spin" />
                            <span>Sending Your Message...</span>
                          </>
                        ) : (
                          <>
                            <FaPaperPlane className="w-5 h-5" />
                            <span>Send Message</span>
                            <span className="text-sm opacity-75">→</span>
                          </>
                        )}
                      </div>
                    </button>

                    <div className="text-center text-base text-gray-400 mt-4">
                      <p>🔒 Your information is secure and will only be used to process your message.</p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
