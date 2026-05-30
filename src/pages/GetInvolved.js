import React, { useState, useEffect } from 'react';
import { FaHandshake, FaBuilding, FaRunning, FaHeart, FaUser, FaEnvelope, FaPhone, FaCheckCircle, FaSpinner, FaMedal, FaCamera, FaUsers, FaWhatsapp, FaClock, FaGlobe, FaEdit } from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';
import CustomSelect from '../components/CustomSelect';
import { sendVolunteerEmail, sendBulkRegistrationEmail, sendSponsorshipEmail } from '../services/emailService';

const GetInvolved = () => {
  const [activeTab, setActiveTab] = useState('sponsor');
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    mobile: '',
    preferredArea: '',
    whyVolunteer: ''
  });
  const [bulkForm, setBulkForm] = useState({
    contactPersonName: '',
    designation: '',
    mobile: '',
    email: '',
    numberOfParticipants: '',
    organizationName: '',
    additionalRequirements: ''
  });
  const [sponsorForm, setSponsorForm] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    sponsorshipLevel: '',
    websiteUrl: '',
    companyInfo: ''
  });
  const [pacerForm, setPacerForm] = useState({
    name: '',
    email: '',
    mobile: '',
    rolePreference: '',
    runningExperience: ''
  });
  const [mediaForm, setMediaForm] = useState({
    name: '',
    email: '',
    mobile: '',
    mediaType: '',
    organization: '',
    equipment: '',
    experience: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Enhanced involvement options
  const involvementOptions = [
    {
      id: 'sponsor',
      title: 'Join us as Sponsor',
      desc: 'Partner with us for mutual growth',
      icon: FaHandshake,
      color: 'bg-green-500'
    },
    {
      id: 'bulk',
      title: 'Request for Bulk Registration',
      desc: 'Register multiple participants at once',
      icon: FaUsers,
      color: 'bg-blue-500'
    },
    {
      id: 'pacer',
      title: 'Join us as Pacers',
      desc: 'Help other runners achieve their goals',
      icon: FaRunning,
      color: 'bg-orange-500'
    },
    {
      id: 'volunteer',
      title: 'Join us as Volunteer',
      desc: 'Support the event operations',
      icon: FaHeart,
      color: 'bg-red-500'
    },
    {
      id: 'media',
      title: 'Join us as Media Partner',
      desc: 'Cover the event and share the experience',
      icon: FaCamera,
      color: 'bg-purple-500'
    }
  ];
  // Form validation functions
  const validateField = (formType, name, value) => {
    switch (name) {
      case 'name':
      case 'contactPersonName':
      case 'companyName':
        return value.trim().length < 2 ? 'Name must be at least 2 characters' : '';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !emailRegex.test(value) ? 'Please enter a valid email address' : '';
      case 'mobile':
      case 'phone':
        const phoneRegex = /^[+]?[1-9][\d]{0,15}$/;
        return !phoneRegex.test(value.replace(/\s/g, '')) ? 'Please enter a valid phone number' : '';
      case 'numberOfParticipants':
        return !value || isNaN(value) || parseInt(value) < 1 ? 'Please enter a valid number of participants' : '';
      case 'preferredArea':
      case 'sponsorshipLevel':
      case 'rolePreference':
      case 'mediaType':
        return !value ? 'Please select an option' : '';
      case 'whyVolunteer':
      case 'runningExperience':
      case 'experience':
        return value.trim().length < 10 ? 'Please provide at least 10 characters' : '';
      default:
        return '';
    }
  };

  const validateForm = (formType) => {
    const newErrors = {};
    let currentForm;
    
    switch (formType) {
      case 'volunteer':
        currentForm = volunteerForm;
        break;
      case 'bulk':
        currentForm = bulkForm;
        break;
      case 'sponsor':
        currentForm = sponsorForm;
        break;
      case 'pacer':
        currentForm = pacerForm;
        break;
      case 'media':
        currentForm = mediaForm;
        break;
      default:
        return false;
    }

    Object.keys(currentForm).forEach(key => {
      if (key !== 'additionalRequirements' && key !== 'websiteUrl' && key !== 'equipment' && key !== 'organization') {
        const error = validateField(formType, key, currentForm[key]);
        if (error) newErrors[key] = error;
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleVolunteerChange = (e) => {
    const { name, value } = e.target;
    setVolunteerForm({ ...volunteerForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    if (touched[name]) {
      const error = validateField('volunteer', name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleBulkChange = (e) => {
    const { name, value } = e.target;
    setBulkForm({ ...bulkForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    if (touched[name]) {
      const error = validateField('bulk', name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handlePacerChange = (e) => {
    const { name, value } = e.target;
    setPacerForm({ ...pacerForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    if (touched[name]) {
      const error = validateField('pacer', name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleMediaChange = (e) => {
    const { name, value } = e.target;
    setMediaForm({ ...mediaForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    if (touched[name]) {
      const error = validateField('media', name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleBlur = (e) => {
    const name = e.target.name;
    setTouched({ ...touched, [name]: true });
    let error = '';
    switch (activeTab) {
      case 'volunteer':
        error = validateField('volunteer', name, volunteerForm[name]);
        break;
      case 'bulk':
        error = validateField('bulk', name, bulkForm[name]);
        break;
      case 'sponsor':
        error = validateField('sponsor', name, sponsorForm[name]);
        break;
      case 'pacer':
        error = validateField('pacer', name, pacerForm[name]);
        break;
      case 'media':
        error = validateField('media', name, mediaForm[name]);
        break;
      default:
        error = '';
        break;
    }
    setErrors({ ...errors, [name]: error });
  };

  const handleVolunteerSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm('volunteer')) {
      const allTouched = {};
      Object.keys(volunteerForm).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const emailResult = await sendVolunteerEmail(volunteerForm);
      
      if (emailResult.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setVolunteerForm({
            name: '',
            email: '',
            mobile: '',
            preferredArea: '',
            whyVolunteer: ''
          });
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to submit application. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm('bulk')) {
      const allTouched = {};
      Object.keys(bulkForm).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const emailResult = await sendBulkRegistrationEmail(bulkForm);
      
      if (emailResult.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setBulkForm({
            contactPersonName: '',
            designation: '',
            mobile: '',
            email: '',
            numberOfParticipants: '',
            organizationName: '',
            additionalRequirements: ''
          });
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to submit registration. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePacerSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm('pacer')) {
      const allTouched = {};
      Object.keys(pacerForm).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const emailResult = await sendVolunteerEmail({...pacerForm, type: 'pacer'});
      
      if (emailResult.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setPacerForm({
            name: '',
            email: '',
            mobile: '',
            rolePreference: '',
            runningExperience: ''
          });
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to submit application. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSponsorChange = (e) => {
    const { name, value } = e.target;
    setSponsorForm({ ...sponsorForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
    if (touched[name]) {
      const error = validateField('sponsor', name, value);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleSponsorSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm('sponsor')) {
      const allTouched = {};
      Object.keys(sponsorForm).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const emailResult = await sendSponsorshipEmail(sponsorForm);
      
      if (emailResult.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setSponsorForm({
            companyName: '',
            contactPerson: '',
            email: '',
            phone: '',
            sponsorshipLevel: '',
            websiteUrl: '',
            companyInfo: ''
          });
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to submit sponsorship inquiry. Please try again.');
      }
    } catch (error) {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleMediaSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    
    if (!validateForm('media')) {
      const allTouched = {};
      Object.keys(mediaForm).forEach(key => {
        allTouched[key] = true;
      });
      setTouched(allTouched);
      return;
    }

    setIsSubmitting(true);
    
    try {
      const emailResult = await sendVolunteerEmail({...mediaForm, type: 'media'});
      
      if (emailResult.success) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setMediaForm({
            name: '',
            email: '',
            mobile: '',
            mediaType: '',
            organization: '',
            equipment: '',
            experience: ''
          });
          setTouched({});
          setErrors({});
        }, 4000);
      } else {
        setSubmitError(emailResult.error || 'Failed to submit application. Please try again.');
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
                <span className="inline-block luxury-text">Get Involved</span>
                <span className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold mt-2 drop-shadow-lg" style={{ fontFamily: 'serif' }}>सहभागी व्हा</span>
              </div>
            </h1>
            <div className="w-24 md:w-32 lg:w-36 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-4"></div>
            <p className="text-lg md:text-xl lg:text-2xl text-white/95 mb-6 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
              <span className="block mb-2 text-xl md:text-2xl lg:text-3xl">Be part of something extraordinary. Join us in making the marathon experience unforgettable.</span>
              <span className="block text-lg md:text-xl lg:text-2xl text-white/90 font-medium" style={{ fontFamily: 'serif' }}>काहीतरी विशेष गोष्टीचा भाग व्हा. मॅरेथॉन अनुभव अविस्मरणीय बनवण्यात आमच्यासोबत सामील व्हा.</span>
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Main Content - Side by Side Layout like in image */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Side - Options List (Fixed Width like in image) */}
            <div className="lg:w-96 flex-shrink-0">
              <div className="space-y-4">
                {involvementOptions.map((option, index) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.id}
                      onClick={() => {
                        setActiveTab(option.id);
                        setSubmitted(false);
                        setErrors({});
                        setTouched({});
                        setSubmitError('');
                      }}
                      className={`group w-full p-5 border-2 rounded-2xl text-left transition-all duration-500 transform hover:scale-105 ${
                        activeTab === option.id
                          ? 'border-green-400 bg-gradient-to-r from-gray-800 to-gray-900 shadow-2xl shadow-black/40 scale-105'
                          : 'border-gray-700 hover:border-green-500 hover:bg-gradient-to-r hover:from-gray-800 hover:to-gray-900 hover:shadow-lg hover:shadow-black/30'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mr-4 transition-all duration-300 ${
                          activeTab === option.id 
                            ? 'bg-gradient-to-br from-green-600 to-emerald-700 shadow-lg shadow-black/40' 
                            : 'bg-gradient-to-br from-gray-600 to-gray-700 group-hover:from-green-500 group-hover:to-emerald-600'
                        }`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className={`text-lg font-bold mb-2 transition-colors duration-300 ${
                            activeTab === option.id ? 'text-green-400' : 'text-gray-300 group-hover:text-green-400'
                          }`}>
                            {option.title}
                          </h4>
                          <p className="text-sm text-gray-400 leading-relaxed">
                            {option.desc}
                          </p>
                        </div>
                        <div className={`ml-3 transition-all duration-300 ${
                          activeTab === option.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
                        }`}>
                          <FaCheckCircle className="w-6 h-6 text-green-500" />
                        </div>
                      </div>
                    </button>
                  );
                })}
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
                  <span className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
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

            {/* Right Side - Enhanced Application Form */}
            <div className="flex-1">
              <div className="bg-gray-800 border-2 border-gray-700 rounded-2xl p-8 shadow-2xl shadow-black/40 relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-full -translate-y-16 translate-x-16 opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-blue-900/30 to-indigo-900/30 rounded-full translate-y-12 -translate-x-12 opacity-30"></div>
                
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
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mr-4 shadow-lg">
                        <img 
                          src="/marathon-logo-new.png" 
                          alt="Marathon Logo" 
                          className="h-8 w-auto filter brightness-0 invert"
                        />
                      </div>
                      <div>
                        <h3 className="text-3xl font-bold text-white">
                          Application Form
                        </h3>
                        <p className="text-gray-300 text-lg">
                          Please fill out the required information
                        </p>
                      </div>
                    </div>
                    
                    {/* Progress Indicator */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600 rounded-full transition-all duration-500 w-1/4"></div>
                      </div>
                      <span className="text-base font-medium text-gray-400">Step 1 of 1</span>
                    </div>
                  </div>
                {/* Enhanced Sponsor Form */}
                {activeTab === 'sponsor' && (
                  <div className="animate-fadeIn">
                    <div className="flex items-center mb-6">
                      <FaHandshake className="w-10 h-10 text-green-400 mr-3" />
                      <div>
                        <h4 className="text-3xl font-bold text-white">Sponsorship Inquiry</h4>
                        <p className="text-gray-300 text-lg">Partner with us for mutual growth and brand visibility</p>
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
                            <p className="text-green-300 text-lg">Your sponsorship inquiry has been submitted successfully.</p>
                            <p className="text-green-200 text-sm mt-2">We'll get back to you within 24 hours.</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSponsorSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="group">
                            <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                              <FaBuilding className="w-5 h-5 mr-2 text-green-400" />
                              Company Name *
                            </label>
                            <input
                              type="text"
                              name="companyName"
                              required
                              value={sponsorForm.companyName}
                              onChange={handleSponsorChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                              placeholder="Enter your company name"
                            />
                            {errors.companyName && touched.companyName && (
                              <p className="text-red-500 text-sm mt-2 flex items-center">
                                <span className="mr-1">⚠️</span>
                                {errors.companyName}
                              </p>
                            )}
                          </div>

                          <div className="group">
                            <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                              <FaUser className="w-5 h-5 mr-2 text-green-400" />
                              Contact Person *
                            </label>
                            <input
                              type="text"
                              name="contactPerson"
                              required
                              value={sponsorForm.contactPerson}
                              onChange={handleSponsorChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                              placeholder="Enter contact person name"
                            />
                            {errors.contactPerson && touched.contactPerson && (
                              <p className="text-red-500 text-sm mt-2 flex items-center">
                                <span className="mr-1">⚠️</span>
                                {errors.contactPerson}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="group">
                            <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                              <FaEnvelope className="w-5 h-5 mr-2 text-green-400" />
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={sponsorForm.email}
                              onChange={handleSponsorChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                              placeholder="Enter email address"
                            />
                            {errors.email && touched.email && (
                              <p className="text-red-500 text-sm mt-2 flex items-center">
                                <span className="mr-1">⚠️</span>
                                {errors.email}
                              </p>
                            )}
                          </div>

                          <div className="group">
                            <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                              <FaPhone className="w-5 h-5 mr-2 text-green-400" />
                              Phone Number *
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              required
                              value={sponsorForm.phone}
                              onChange={handleSponsorChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                              placeholder="Enter phone number"
                            />
                            {errors.phone && touched.phone && (
                              <p className="text-red-500 text-sm mt-2 flex items-center">
                                <span className="mr-1">⚠️</span>
                                {errors.phone}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="group">
                          <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                            <FaMedal className="w-5 h-5 mr-2 text-green-400" />
                            Sponsorship Level *
                          </label>
                          <div className="relative">
                            <CustomSelect
                              name="sponsorshipLevel"
                              value={sponsorForm.sponsorshipLevel}
                              onChange={handleSponsorChange}
                              options={[
                                { value: 'platinum', label: '💎 Platinum Sponsor - Premium Partnership' },
                                { value: 'gold', label: '🥇 Gold Sponsor - Major Partnership' },
                                { value: 'silver', label: '🥈 Silver Sponsor - Standard Partnership' },
                                { value: 'bronze', label: '🥉 Bronze Sponsor - Supporting Partnership' },
                                { value: 'associate', label: '🤝 Associate Sponsor - Community Partnership' }
                              ]}
                              placeholder="Select your preferred sponsorship level"
                              required
                            />
                          </div>
                          {errors.sponsorshipLevel && touched.sponsorshipLevel && (
                            <p className="text-red-500 text-sm mt-2 flex items-center">
                              <span className="mr-1">⚠️</span>
                              {errors.sponsorshipLevel}
                            </p>
                          )}
                        </div>

                        <div className="group">
                          <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                            <FaGlobe className="w-5 h-5 mr-2 text-green-400" />
                            Website URL
                          </label>
                          <input
                            type="url"
                            name="websiteUrl"
                            value={sponsorForm.websiteUrl}
                            onChange={handleSponsorChange}
                            className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                            placeholder="https://www.yourcompany.com"
                          />
                        </div>

                        <div className="group">
                          <label className="block text-base font-bold text-gray-300 mb-2 flex items-center">
                            <FaEdit className="w-5 h-5 mr-2 text-green-400" />
                            Tell us about your company and sponsorship goals
                          </label>
                          <textarea
                            name="companyInfo"
                            rows="5"
                            value={sponsorForm.companyInfo}
                            onChange={handleSponsorChange}
                            className="w-full px-4 py-4 border-2 border-gray-600 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base resize-none transition-all duration-300 group-hover:border-green-400 bg-gray-700/50 text-white placeholder-gray-400"
                            placeholder="Tell us about your company, your target audience, and what you hope to achieve through this sponsorship partnership..."
                          ></textarea>
                        </div>

                        {submitError && (
                          <div className="p-4 bg-red-900/30 border-2 border-red-600 rounded-xl text-red-400 flex items-center animate-shake">
                            <span className="text-xl mr-3">❌</span>
                            <div>
                              <p className="font-bold">Submission Error</p>
                              <p className="text-sm">{submitError}</p>
                            </div>
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-green-700 via-emerald-700 to-green-800 text-white px-8 py-5 rounded-xl font-bold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-500 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-green-800 via-emerald-800 to-green-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                          <div className="relative z-10 flex items-center gap-3">
                            {isSubmitting ? (
                              <>
                                <FaSpinner className="w-5 h-5 animate-spin" />
                                <span>Submitting Your Inquiry...</span>
                              </>
                            ) : (
                              <>
                                <FaHandshake className="w-5 h-5" />
                                <span>Submit Sponsorship Inquiry</span>
                                <span className="text-sm opacity-75">→</span>
                              </>
                            )}
                          </div>
                        </button>
                        
                        <div className="text-center text-base text-gray-400 mt-4">
                          <p>🔒 Your information is secure and will only be used to process your sponsorship inquiry.</p>
                        </div>
                      </form>
                    )}
                  </div>
                )}

                {/* Bulk Registration Form */}
                {activeTab === 'bulk' && (
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">Bulk Registration Request</h4>
                    
                    {submitted ? (
                      <div className="p-4 bg-green-900/30 border border-green-600 rounded-lg">
                        <div className="flex items-center">
                          <FaCheckCircle className="w-6 h-6 text-green-400 mr-3" />
                          <div>
                            <p className="text-green-400 font-bold text-lg">Thank you!</p>
                            <p className="text-green-300">Your bulk registration request has been submitted successfully.</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleBulkSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Contact Person Name *
                            </label>
                            <input
                              type="text"
                              name="contactPersonName"
                              required
                              value={bulkForm.contactPersonName}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Contact Person Name"
                            />
                            {errors.contactPersonName && touched.contactPersonName && (
                              <p className="text-red-500 text-sm mt-1">{errors.contactPersonName}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Designation *
                            </label>
                            <input
                              type="text"
                              name="designation"
                              required
                              value={bulkForm.designation}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Designation"
                            />
                            {errors.designation && touched.designation && (
                              <p className="text-red-500 text-sm mt-1">{errors.designation}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Mobile Number *
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              required
                              value={bulkForm.mobile}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Mobile Number"
                            />
                            {errors.mobile && touched.mobile && (
                              <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={bulkForm.email}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Email Address"
                            />
                            {errors.email && touched.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Number of Participants *
                            </label>
                            <input
                              type="number"
                              name="numberOfParticipants"
                              required
                              min="1"
                              value={bulkForm.numberOfParticipants}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Number of Participants"
                            />
                            {errors.numberOfParticipants && touched.numberOfParticipants && (
                              <p className="text-red-500 text-sm mt-1">{errors.numberOfParticipants}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Organization Name *
                            </label>
                            <input
                              type="text"
                              name="organizationName"
                              required
                              value={bulkForm.organizationName}
                              onChange={handleBulkChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Organization Name"
                            />
                            {errors.organizationName && touched.organizationName && (
                              <p className="text-red-500 text-sm mt-1">{errors.organizationName}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-base font-bold text-gray-300 mb-2">
                            Additional Requirements
                          </label>
                          <textarea
                            name="additionalRequirements"
                            rows="4"
                            value={bulkForm.additionalRequirements}
                            onChange={handleBulkChange}
                            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base resize-none text-white bg-gray-700/50 placeholder-gray-400"
                            placeholder="Any additional requirements or special requests..."
                          ></textarea>
                        </div>

                        {submitError && (
                          <div className="p-3 bg-red-900/30 border border-red-600 rounded text-red-400 text-sm">
                            {submitError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white px-6 py-4 rounded-lg font-bold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <FaSpinner className="w-5 h-5 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <FaUsers className="w-5 h-5" />
                              Submit Bulk Registration Request
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* Pacer Form */}
                {activeTab === 'pacer' && (
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">Join us as Pacers</h4>
                    
                    {submitted ? (
                      <div className="p-4 bg-green-900/30 border border-green-600 rounded-lg">
                        <div className="flex items-center">
                          <FaCheckCircle className="w-6 h-6 text-green-400 mr-3" />
                          <div>
                            <p className="text-green-400 font-bold text-lg">Thank you!</p>
                            <p className="text-green-300">Your pacer application has been submitted successfully.</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handlePacerSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              value={pacerForm.name}
                              onChange={handlePacerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Full Name"
                            />
                            {errors.name && touched.name && (
                              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={pacerForm.email}
                              onChange={handlePacerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Email Address"
                            />
                            {errors.email && touched.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Mobile Number *
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              required
                              value={pacerForm.mobile}
                              onChange={handlePacerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Mobile Number"
                            />
                            {errors.mobile && touched.mobile && (
                              <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Role Preference *
                            </label>
                            <CustomSelect
                              name="rolePreference"
                              value={pacerForm.rolePreference}
                              onChange={handlePacerChange}
                              options={[
                                { value: 'pacer', label: 'Pacer' },
                                { value: 'ambassador', label: 'Brand Ambassador' },
                                { value: 'both', label: 'Both' }
                              ]}
                              placeholder="Select role preference"
                              required
                            />
                            {errors.rolePreference && touched.rolePreference && (
                              <p className="text-red-500 text-sm mt-1">{errors.rolePreference}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-base font-bold text-gray-300 mb-2">
                            Running Experience & Why You Want to Join *
                          </label>
                          <textarea
                            name="runningExperience"
                            rows="4"
                            required
                            value={pacerForm.runningExperience}
                            onChange={handlePacerChange}
                            onBlur={handleBlur}
                            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base resize-none text-white bg-gray-700/50 placeholder-gray-400"
                            placeholder="Tell us about your running experience and why you want to join as a pacer..."
                          ></textarea>
                          {errors.runningExperience && touched.runningExperience && (
                            <p className="text-red-500 text-sm mt-1">{errors.runningExperience}</p>
                          )}
                        </div>

                        {submitError && (
                          <div className="p-3 bg-red-900/30 border border-red-600 rounded text-red-400 text-sm">
                            {submitError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white px-6 py-4 rounded-lg font-bold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <FaSpinner className="w-5 h-5 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <FaRunning className="w-5 h-5" />
                              Submit Pacer Application
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* Volunteer Form */}
                {activeTab === 'volunteer' && (
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">Volunteer Registration</h4>
                    
                    {submitted ? (
                      <div className="p-4 bg-green-900/30 border border-green-600 rounded-lg">
                        <div className="flex items-center">
                          <FaCheckCircle className="w-6 h-6 text-green-400 mr-3" />
                          <div>
                            <p className="text-green-400 font-bold text-lg">Thank you!</p>
                            <p className="text-green-300">Your volunteer application has been submitted successfully.</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              value={volunteerForm.name}
                              onChange={handleVolunteerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Full Name"
                            />
                            {errors.name && touched.name && (
                              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={volunteerForm.email}
                              onChange={handleVolunteerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Email Address"
                            />
                            {errors.email && touched.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Mobile Number *
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              required
                              value={volunteerForm.mobile}
                              onChange={handleVolunteerChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Mobile Number"
                            />
                            {errors.mobile && touched.mobile && (
                              <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Preferred Area *
                            </label>
                            <CustomSelect
                              name="preferredArea"
                              value={volunteerForm.preferredArea}
                              onChange={handleVolunteerChange}
                              options={[
                                { value: 'registration', label: 'Registration' },
                                { value: 'water-stations', label: 'Water Stations' },
                                { value: 'crowd-management', label: 'Crowd Management' },
                                { value: 'medical-support', label: 'Medical Support' },
                                { value: 'finish-line', label: 'Finish Line' },
                                { value: 'photography', label: 'Photography' },
                                { value: 'logistics', label: 'Logistics' },
                                { value: 'other', label: 'Other' }
                              ]}
                              placeholder="Select preferred area"
                              required
                            />
                            {errors.preferredArea && touched.preferredArea && (
                              <p className="text-red-500 text-sm mt-1">{errors.preferredArea}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-base font-bold text-gray-300 mb-2">
                            Why do you want to volunteer? *
                          </label>
                          <textarea
                            name="whyVolunteer"
                            rows="4"
                            required
                            value={volunteerForm.whyVolunteer}
                            onChange={handleVolunteerChange}
                            onBlur={handleBlur}
                            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base resize-none text-white bg-gray-700/50 placeholder-gray-400"
                            placeholder="Tell us why you want to volunteer..."
                          ></textarea>
                          {errors.whyVolunteer && touched.whyVolunteer && (
                            <p className="text-red-500 text-sm mt-1">{errors.whyVolunteer}</p>
                          )}
                        </div>

                        {submitError && (
                          <div className="p-3 bg-red-900/30 border border-red-600 rounded text-red-400 text-sm">
                            {submitError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white px-6 py-4 rounded-lg font-bold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <FaSpinner className="w-5 h-5 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <FaHeart className="w-5 h-5" />
                              Submit Volunteer Application
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                )}

                {/* Media Partner Form */}
                {activeTab === 'media' && (
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-6">Media Partner Registration</h4>
                    
                    {submitted ? (
                      <div className="p-4 bg-green-900/30 border border-green-600 rounded-lg">
                        <div className="flex items-center">
                          <FaCheckCircle className="w-6 h-6 text-green-400 mr-3" />
                          <div>
                            <p className="text-green-400 font-bold text-lg">Thank you!</p>
                            <p className="text-green-300">Your media partner application has been submitted successfully.</p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleMediaSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Name *
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              value={mediaForm.name}
                              onChange={handleMediaChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Full Name"
                            />
                            {errors.name && touched.name && (
                              <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Email Address *
                            </label>
                            <input
                              type="email"
                              name="email"
                              required
                              value={mediaForm.email}
                              onChange={handleMediaChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Email Address"
                            />
                            {errors.email && touched.email && (
                              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Mobile Number *
                            </label>
                            <input
                              type="tel"
                              name="mobile"
                              required
                              value={mediaForm.mobile}
                              onChange={handleMediaChange}
                              onBlur={handleBlur}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Mobile Number"
                            />
                            {errors.mobile && touched.mobile && (
                              <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Media Type *
                            </label>
                            <CustomSelect
                              name="mediaType"
                              value={mediaForm.mediaType}
                              onChange={handleMediaChange}
                              options={[
                                { value: 'photography', label: 'Photography' },
                                { value: 'videography', label: 'Videography' },
                                { value: 'journalism', label: 'Journalism' },
                                { value: 'social-media', label: 'Social Media' },
                                { value: 'live-streaming', label: 'Live Streaming' },
                                { value: 'other', label: 'Other' }
                              ]}
                              placeholder="Select media type"
                              required
                            />
                            {errors.mediaType && touched.mediaType && (
                              <p className="text-red-500 text-sm mt-1">{errors.mediaType}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Organization/Company
                            </label>
                            <input
                              type="text"
                              name="organization"
                              value={mediaForm.organization}
                              onChange={handleMediaChange}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Organization/Company Name"
                            />
                          </div>

                          <div>
                            <label className="block text-base font-bold text-gray-300 mb-2">
                              Equipment Available
                            </label>
                            <input
                              type="text"
                              name="equipment"
                              value={mediaForm.equipment}
                              onChange={handleMediaChange}
                              className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base text-white bg-gray-700/50 placeholder-gray-400"
                              placeholder="Camera, Drone, etc."
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-base font-bold text-gray-300 mb-2">
                            Experience & Portfolio *
                          </label>
                          <textarea
                            name="experience"
                            rows="4"
                            required
                            value={mediaForm.experience}
                            onChange={handleMediaChange}
                            onBlur={handleBlur}
                            className="w-full px-4 py-3 border border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-base resize-none text-white bg-gray-700/50 placeholder-gray-400"
                            placeholder="Tell us about your media experience and provide portfolio links..."
                          ></textarea>
                          {errors.experience && touched.experience && (
                            <p className="text-red-500 text-sm mt-1">{errors.experience}</p>
                          )}
                        </div>

                        {submitError && (
                          <div className="p-3 bg-red-900/30 border border-red-600 rounded text-red-400 text-sm">
                            {submitError}
                          </div>
                        )}

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full bg-gradient-to-r from-green-700 to-green-800 text-white px-6 py-4 rounded-lg font-bold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <FaSpinner className="w-5 h-5 animate-spin" />
                              Submitting...
                            </>
                          ) : (
                            <>
                              <FaCamera className="w-5 h-5" />
                              Submit Media Partner Application
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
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

export default GetInvolved;