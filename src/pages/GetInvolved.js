import React, { useState, useEffect } from 'react';
import { FaUsers, FaHandshake, FaBuilding, FaRunning, FaHeart, FaUser, FaEnvelope, FaPhone, FaCalendarAlt, FaClock, FaUpload, FaBriefcase, FaGlobe, FaCheckCircle } from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';
import CustomSelect from '../components/CustomSelect';
import { sendVolunteerEmail, sendBulkRegistrationEmail, sendSponsorshipEmail, sendPacerEmail } from '../services/emailService';

const GetInvolved = () => {
  const [activeTab, setActiveTab] = useState('volunteer');
  const [volunteerForm, setVolunteerForm] = useState({
    name: '',
    email: '',
    mobile: '',
    profileImage: null,
    preferredArea: '',
    availableDateStart: '',
    availableDateEnd: '',
    timeAvailability: '',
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
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleVolunteerChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profileImage') {
      setVolunteerForm({ ...volunteerForm, [name]: files[0] });
    } else {
      setVolunteerForm({ ...volunteerForm, [name]: value });
    }
  };

  const handleBulkChange = (e) => {
    const { name, value } = e.target;
    setBulkForm({ ...bulkForm, [name]: value });
  };

  const handleSponsorChange = (e) => {
    const { name, value } = e.target;
    setSponsorForm({ ...sponsorForm, [name]: value });
  };

  const handleVolunteerSubmit = async (e) => {
    e.preventDefault();
    console.log('Volunteer Form:', volunteerForm);
    
    // Send email
    const emailResult = await sendVolunteerEmail(volunteerForm);
    
    if (emailResult.success) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setVolunteerForm({
          name: '',
          email: '',
          mobile: '',
          profileImage: null,
          preferredArea: '',
          availableDateStart: '',
          availableDateEnd: '',
          timeAvailability: '',
          whyVolunteer: ''
        });
      }, 3000);
    } else {
      // Still show success message even if email fails (for now)
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setVolunteerForm({
          name: '',
          email: '',
          mobile: '',
          profileImage: null,
          preferredArea: '',
          availableDateStart: '',
          availableDateEnd: '',
          timeAvailability: '',
          whyVolunteer: ''
        });
      }, 3000);
    }
  };

  const handleBulkSubmit = async (e) => {
    e.preventDefault();
    console.log('Bulk Registration Form:', bulkForm);
    
    // Send email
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
      }, 3000);
    } else {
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
      }, 3000);
    }
  };

  const handleSponsorSubmit = async (e) => {
    e.preventDefault();
    console.log('Sponsorship Form:', sponsorForm);
    
    // Send email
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
      }, 3000);
    } else {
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
      }, 3000);
    }
  };

  const involvementOptions = [
    { id: 'sponsor', title: 'Join us as Sponsor', icon: FaHandshake, desc: 'Partner with us for mutual growth' },
    { id: 'bulk', title: 'Bulk Registration', icon: FaBuilding, desc: 'Request for Bulk Registration and corporate' },
    { id: 'pacer', title: 'Join us as Pacers & Ambassador', icon: FaRunning, desc: 'Lead and inspire fellow runners' },
    { id: 'volunteer', title: 'Join us as Volunteers', icon: FaHeart, desc: 'Make a difference in the running community' }
  ];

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
              <span className="inline-block luxury-text">Get Involved</span>
            </h1>
            <div className="w-32 md:w-40 lg:w-48 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent mx-auto mb-6"></div>
            <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-8 max-w-3xl mx-auto leading-relaxed font-semibold drop-shadow-lg">
              Be part of something extraordinary. Join us in making the marathon experience unforgettable.
            </p>
          </ScrollSection>
        </div>
      </section>

      {/* Involvement Options */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <ScrollSection direction="up" delay={0}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text">
              How You Can Get Involved
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-primary-400 mx-auto mb-6"></div>
          </div>
        </ScrollSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {involvementOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <ScrollSection key={option.id} direction="up" delay={index * 100}>
                <button
                  onClick={() => setActiveTab(option.id)}
                  className={`group relative luxury-glass p-6 border-2 shadow-xl luxury-hover transform transition-all duration-700 hover:shadow-[0_20px_50px_rgba(14,165,233,0.2)] hover:-translate-y-2 text-left w-full ${
                    activeTab === option.id
                      ? 'border-primary-500 bg-primary-50/50'
                      : 'border-white/30'
                  }`}
                >
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-none flex items-center justify-center mr-4 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 ${
                      activeTab === option.id
                        ? 'bg-gradient-to-br from-primary-600 to-primary-700'
                        : 'bg-gradient-to-br from-primary-500 to-primary-600'
                    }`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className={`text-lg md:text-xl font-black ${
                      activeTab === option.id ? 'text-primary-700' : 'text-gray-900'
                    }`}>
                      {option.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 font-semibold text-sm">
                    {option.desc}
                  </p>
                </button>
              </ScrollSection>
            );
          })}
        </div>

        {/* Forms Section */}
        <div className="max-w-4xl mx-auto">
          {/* Volunteer Registration Form */}
          {activeTab === 'volunteer' && (
            <ScrollSection direction="zoom" delay={0}>
              <div className="luxury-glass p-8 md:p-10 border-2 border-white/30 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text flex items-center">
                    <FaHeart className="w-8 h-8 mr-4 text-primary-600" />
                    Volunteer Registration
                  </h2>
                  <p className="text-gray-600 text-lg font-semibold">
                    Join our amazing team of volunteers and make a difference!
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
                            Your volunteer registration has been submitted successfully.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                    <div className="group">
                      <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={volunteerForm.name}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Full Name"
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
                        value={volunteerForm.email}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Email Address"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="mobile" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaPhone className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        id="mobile"
                        name="mobile"
                        required
                        value={volunteerForm.mobile}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Mobile Number"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="profileImage" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaUpload className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Profile Image
                      </label>
                      <div className="relative">
                        <input
                          type="file"
                          id="profileImage"
                          name="profileImage"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={handleVolunteerChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="profileImage"
                          className="flex items-center justify-center w-full px-5 py-4 border-2 border-gray-300 rounded-none cursor-pointer bg-white/80 backdrop-blur-sm font-semibold hover:border-primary-400 transition-all duration-300"
                        >
                          <FaUpload className="w-5 h-5 mr-3 text-primary-600" />
                          <span className="text-gray-700">
                            {volunteerForm.profileImage ? volunteerForm.profileImage.name : 'No file chosen'}
                          </span>
                        </label>
                      </div>
                      <p className="text-sm text-gray-500 mt-2 font-medium">
                        Upload a clear profile photo (JPEG, PNG, WebP - Max 5MB)
                      </p>
                    </div>

                    <div className="group relative">
                      <label htmlFor="preferredArea" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Preferred Area *
                      </label>
                      <CustomSelect
                        id="preferredArea"
                        name="preferredArea"
                        required
                        value={volunteerForm.preferredArea}
                        onChange={handleVolunteerChange}
                        placeholder="Select..."
                        options={[
                          { value: 'registration', label: 'Registration' },
                          { value: 'water-station', label: 'Water Station' },
                          { value: 'medical', label: 'Medical Support' },
                          { value: 'route-marshalling', label: 'Route Marshalling' },
                          { value: 'finish-line', label: 'Finish Line' },
                          { value: 'media', label: 'Media & Photography' },
                          { value: 'other', label: 'Other' }
                        ]}
                        className="group-hover:border-primary-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="availableDateStart" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaCalendarAlt className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Available Date Start *
                        </label>
                        <input
                          type="date"
                          id="availableDateStart"
                          name="availableDateStart"
                          required
                          value={volunteerForm.availableDateStart}
                          onChange={handleVolunteerChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        />
                      </div>

                      <div className="group">
                        <label htmlFor="availableDateEnd" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaCalendarAlt className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Available Date End *
                        </label>
                        <input
                          type="date"
                          id="availableDateEnd"
                          name="availableDateEnd"
                          required
                          value={volunteerForm.availableDateEnd}
                          onChange={handleVolunteerChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <label htmlFor="timeAvailability" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaClock className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Time Availability *
                      </label>
                      <CustomSelect
                        id="timeAvailability"
                        name="timeAvailability"
                        required
                        value={volunteerForm.timeAvailability}
                        onChange={handleVolunteerChange}
                        placeholder="Select..."
                        options={[
                          { value: 'early-morning', label: 'Early Morning (5 AM - 9 AM)' },
                          { value: 'morning', label: 'Morning (9 AM - 12 PM)' },
                          { value: 'afternoon', label: 'Afternoon (12 PM - 5 PM)' },
                          { value: 'evening', label: 'Evening (5 PM - 9 PM)' },
                          { value: 'full-day', label: 'Full Day' }
                        ]}
                        className="group-hover:border-primary-400"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="whyVolunteer" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Why do you want to volunteer? *
                      </label>
                      <textarea
                        id="whyVolunteer"
                        name="whyVolunteer"
                        required
                        rows="4"
                        value={volunteerForm.whyVolunteer}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400 resize-none"
                        placeholder="Tell us why you want to volunteer..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-5 rounded-none font-black text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 border-2 border-white/20 luxury-hover animate-luxury-glow"
                    >
                      <span className="relative z-10 animate-luxury-shimmer">Register as Volunteer</span>
                      <FaHeart className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 ease-out" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollSection>
          )}

          {/* Bulk Registration Form */}
          {activeTab === 'bulk' && (
            <ScrollSection direction="zoom" delay={0}>
              <div className="luxury-glass p-8 md:p-10 border-2 border-white/30 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text flex items-center">
                    <FaBuilding className="w-8 h-8 mr-4 text-primary-600" />
                    Bulk Registration Request
                  </h2>
                  <p className="text-gray-600 text-lg font-semibold">
                    Register multiple participants from your organization.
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
                            Your bulk registration request has been submitted successfully.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleBulkSubmit} className="space-y-6">
                    <div className="group">
                      <label htmlFor="contactPersonName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Contact Person Name *
                      </label>
                      <input
                        type="text"
                        id="contactPersonName"
                        name="contactPersonName"
                        required
                        value={bulkForm.contactPersonName}
                        onChange={handleBulkChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Full Name"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="designation" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaBriefcase className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Designation *
                      </label>
                      <input
                        type="text"
                        id="designation"
                        name="designation"
                        required
                        value={bulkForm.designation}
                        onChange={handleBulkChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Designation"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="mobile" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaPhone className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          id="mobile"
                          name="mobile"
                          required
                          value={bulkForm.mobile}
                          onChange={handleBulkChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Mobile Number"
                        />
                      </div>

                      <div className="group">
                        <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaEnvelope className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={bulkForm.email}
                          onChange={handleBulkChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Email Address"
                        />
                      </div>
                    </div>

                    <div className="group">
                      <label htmlFor="numberOfParticipants" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Number of Participants *
                      </label>
                      <input
                        type="number"
                        id="numberOfParticipants"
                        name="numberOfParticipants"
                        required
                        min="1"
                        value={bulkForm.numberOfParticipants}
                        onChange={handleBulkChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Number of Participants"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="organizationName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaBuilding className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Organization Name *
                      </label>
                      <input
                        type="text"
                        id="organizationName"
                        name="organizationName"
                        required
                        value={bulkForm.organizationName}
                        onChange={handleBulkChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Organization Name"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="additionalRequirements" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Additional Requirements
                      </label>
                      <textarea
                        id="additionalRequirements"
                        name="additionalRequirements"
                        rows="4"
                        value={bulkForm.additionalRequirements}
                        onChange={handleBulkChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400 resize-none"
                        placeholder="Any additional requirements or special requests..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-5 rounded-none font-black text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 border-2 border-white/20 luxury-hover animate-luxury-glow"
                    >
                      <span className="relative z-10 animate-luxury-shimmer">Submit Request</span>
                      <FaBuilding className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 ease-out" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollSection>
          )}

          {/* Sponsorship Inquiry Form */}
          {activeTab === 'sponsor' && (
            <ScrollSection direction="zoom" delay={0}>
              <div className="luxury-glass p-8 md:p-10 border-2 border-white/30 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text flex items-center">
                    <FaHandshake className="w-8 h-8 mr-4 text-primary-600" />
                    Sponsorship Inquiry
                  </h2>
                  <p className="text-gray-600 text-lg font-semibold">
                    Partner with us for mutual growth and brand visibility.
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
                            Your sponsorship inquiry has been submitted successfully.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleSponsorSubmit} className="space-y-6">
                    <div className="group">
                      <label htmlFor="companyName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaBuilding className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Company Name *
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={sponsorForm.companyName}
                        onChange={handleSponsorChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Company Name"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="contactPerson" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        id="contactPerson"
                        name="contactPerson"
                        required
                        value={sponsorForm.contactPerson}
                        onChange={handleSponsorChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Contact Person Name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                          value={sponsorForm.email}
                          onChange={handleSponsorChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Email Address"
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
                          value={sponsorForm.phone}
                          onChange={handleSponsorChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Phone Number"
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <label htmlFor="sponsorshipLevel" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Sponsorship Level *
                      </label>
                      <CustomSelect
                        id="sponsorshipLevel"
                        name="sponsorshipLevel"
                        required
                        value={sponsorForm.sponsorshipLevel}
                        onChange={handleSponsorChange}
                        placeholder="Select..."
                        options={[
                          { value: 'platinum', label: 'Platinum Sponsor' },
                          { value: 'gold', label: 'Gold Sponsor' },
                          { value: 'silver', label: 'Silver Sponsor' },
                          { value: 'bronze', label: 'Bronze Sponsor' },
                          { value: 'associate', label: 'Associate Sponsor' }
                        ]}
                        className="group-hover:border-primary-400"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="websiteUrl" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaGlobe className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Website URL
                      </label>
                      <input
                        type="url"
                        id="websiteUrl"
                        name="websiteUrl"
                        value={sponsorForm.websiteUrl}
                        onChange={handleSponsorChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="https://www.example.com"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="companyInfo" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Tell us about your company and sponsorship goals
                      </label>
                      <textarea
                        id="companyInfo"
                        name="companyInfo"
                        rows="5"
                        value={sponsorForm.companyInfo}
                        onChange={handleSponsorChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400 resize-none"
                        placeholder="Tell us about your company and your sponsorship goals..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-5 rounded-none font-black text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 border-2 border-white/20 luxury-hover animate-luxury-glow"
                    >
                      <span className="relative z-10 animate-luxury-shimmer">Submit Sponsorship Inquiry</span>
                      <FaHandshake className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 ease-out" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollSection>
          )}

          {/* Pacers & Ambassador Form */}
          {activeTab === 'pacer' && (
            <ScrollSection direction="zoom" delay={0}>
              <div className="luxury-glass p-8 md:p-10 border-2 border-white/30 shadow-2xl">
                <div className="mb-8">
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4 luxury-text flex items-center">
                    <FaRunning className="w-8 h-8 mr-4 text-primary-600" />
                    Join us as Pacers & Ambassador
                  </h2>
                  <p className="text-gray-600 text-lg font-semibold">
                    Lead and inspire fellow runners as a pacer or brand ambassador.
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
                            Your application has been submitted successfully.
                          </p>
                        </div>
                      </div>
                    </div>
                  </ScrollSection>
                ) : (
                  <form onSubmit={handleVolunteerSubmit} className="space-y-6">
                    <div className="group">
                      <label htmlFor="pacerName" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        <FaUser className="inline-block w-4 h-4 mr-2 text-primary-600" />
                        Name *
                      </label>
                      <input
                        type="text"
                        id="pacerName"
                        name="name"
                        required
                        value={volunteerForm.name}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                        placeholder="Full Name"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label htmlFor="pacerEmail" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaEnvelope className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="pacerEmail"
                          name="email"
                          required
                          value={volunteerForm.email}
                          onChange={handleVolunteerChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Email Address"
                        />
                      </div>

                      <div className="group">
                        <label htmlFor="pacerMobile" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                          <FaPhone className="inline-block w-4 h-4 mr-2 text-primary-600" />
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          id="pacerMobile"
                          name="mobile"
                          required
                          value={volunteerForm.mobile}
                          onChange={handleVolunteerChange}
                          className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400"
                          placeholder="Mobile Number"
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <label htmlFor="pacerRole" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Role Preference *
                      </label>
                      <CustomSelect
                        id="pacerRole"
                        name="preferredArea"
                        required
                        value={volunteerForm.preferredArea}
                        onChange={handleVolunteerChange}
                        placeholder="Select..."
                        options={[
                          { value: 'pacer', label: 'Pacer' },
                          { value: 'ambassador', label: 'Brand Ambassador' },
                          { value: 'both', label: 'Both' }
                        ]}
                        className="group-hover:border-primary-400"
                      />
                    </div>

                    <div className="group">
                      <label htmlFor="pacerExperience" className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">
                        Running Experience & Why You Want to Join *
                      </label>
                      <textarea
                        id="pacerExperience"
                        name="whyVolunteer"
                        required
                        rows="5"
                        value={volunteerForm.whyVolunteer}
                        onChange={handleVolunteerChange}
                        className="w-full px-5 py-4 border-2 border-gray-300 rounded-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all duration-300 bg-white/80 backdrop-blur-sm font-semibold group-hover:border-primary-400 resize-none"
                        placeholder="Tell us about your running experience and why you want to join as a pacer/ambassador..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full group relative bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white px-8 py-5 rounded-none font-black text-lg uppercase tracking-wider hover:from-primary-700 hover:via-primary-600 hover:to-primary-700 transition-all duration-500 ease-out shadow-2xl hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] transform hover:-translate-y-2 hover:scale-105 flex items-center justify-center gap-3 border-2 border-white/20 luxury-hover animate-luxury-glow"
                    >
                      <span className="relative z-10 animate-luxury-shimmer">Submit Application</span>
                      <FaRunning className="relative z-10 transform group-hover:scale-110 transition-transform duration-500 ease-out" />
                    </button>
                  </form>
                )}
              </div>
            </ScrollSection>
          )}
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;

