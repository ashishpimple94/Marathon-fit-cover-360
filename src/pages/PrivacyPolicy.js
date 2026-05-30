import React from 'react';
import ScrollSection from '../components/ScrollSection';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const PrivacyPolicy = () => {
  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-primary-50 min-h-screen">
      {/* Hero Section with Background Image - Full Width */}
      <div 
        className="relative w-full overflow-hidden shadow-2xl"
        style={{
          backgroundImage: `url('/images/event-header.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '400px',
          filter: 'brightness(1.05) contrast(1.1)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/45 to-primary-900/50"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 flex items-center h-full min-h-[400px] px-6 md:px-12 lg:px-16 py-16">
          <div className="container mx-auto">
            <div className="text-left">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-3 drop-shadow-lg">
                Privacy Policy
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-primary-400 to-primary-300 rounded-none"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <ScrollSection direction="zoom" delay={0}>
              <div className="bg-white/80 backdrop-blur-sm p-6 rounded-none shadow-md mb-8 border border-gray-200 transform transition-all duration-700 hover:shadow-lg hover:-translate-y-1">
                <p className="text-base text-gray-600 font-medium">
                  <span className="text-primary-600 font-semibold">Last updated:</span> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
            </ScrollSection>

            <ScrollSection direction="up" delay={0}>
              <section className="mb-8 bg-white p-6 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 flex items-center">
                  <span className="w-2 h-8 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-3"></span>
                  1. Introduction
                </h2>
                <p className="mb-4 leading-relaxed text-lg text-gray-700">
                  Welcome to Marathon. We are committed to protecting your personal information and your right to privacy. 
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit 
                  our website or participate in our events.
                </p>
                <p className="leading-relaxed text-lg text-gray-700">
                  Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, 
                  please do not access the site or use our services.
                </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={100}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                2. Information We Collect
              </h2>
              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-6">
                2.1 Personal Information
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We may collect personal information that you voluntarily provide to us when you:
              </p>
              <ul className="list-none mb-6 space-y-3">
                {['Register for our marathon events', 'Contact us through our website', 'Subscribe to our newsletter', 'Participate in surveys or promotions'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                This information may include: name, email address, phone number, mailing address, date of birth, 
                emergency contact information, and payment information.
              </p>

              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-8">
                2.2 Automatically Collected Information
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                When you visit our website, we may automatically collect certain information about your device, including:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['IP address', 'Browser type and version', 'Operating system', 'Pages visited and time spent on pages', 'Referring website addresses'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={200}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  3. How We Use Your Information
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['To process your event registration and manage participation', 'To communicate with you about events, updates, and important information', 'To improve our website and services', 'To send you marketing communications (with your consent)', 'To ensure safety and security at our events', 'To comply with legal obligations', 'To respond to your inquiries and provide customer support'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={300}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  4. Information Sharing and Disclosure
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We do not sell, trade, or rent your personal information to third parties. We may share your information 
                in the following circumstances:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {[
                  { label: 'Service Providers:', text: 'With third-party vendors who perform services on our behalf' },
                  { label: 'Legal Requirements:', text: 'When required by law or to protect our rights' },
                  { label: 'Business Transfers:', text: 'In connection with any merger, sale, or acquisition' },
                  { label: 'Event Partners:', text: 'With partners directly involved in event organization (e.g., timing companies)' },
                  { label: 'With Your Consent:', text: 'When you have given us explicit permission to share your information' }
                ].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    <span><strong className="text-gray-900">{item.label}</strong> {item.text}</span>
                  </li>
                ))}
              </ul>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={400}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  5. Data Security
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We implement appropriate technical and organizational security measures to protect your personal information. 
                However, no method of transmission over the Internet or electronic storage is 100% secure. While we strive 
                to use commercially acceptable means to protect your information, we cannot guarantee its absolute security.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={500}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  6. Your Rights
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['Access to your personal information', 'Correction of inaccurate or incomplete data', 'Deletion of your personal information', 'Objection to processing of your personal information', 'Data portability', 'Withdrawal of consent'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-lg text-gray-700">
                To exercise these rights, please contact us using the information provided in the Contact section.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={600}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  7. Cookies and Tracking Technologies
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We may use cookies and similar tracking technologies to track activity on our website and store certain 
                information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. 
                However, if you do not accept cookies, you may not be able to use some portions of our website.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={700}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  8. Children's Privacy
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Our services are not intended for children under the age of 13. We do not knowingly collect personal 
                information from children under 13. If we become aware that we have collected personal information from 
                a child under 13, we will take steps to delete such information.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={800}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  9. Changes to This Privacy Policy
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new 
                Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy 
                Policy periodically for any changes.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="zoom" delay={900}>
              <section className="mb-12 bg-gradient-to-br from-primary-50 to-white p-8 rounded-none shadow-lg border-2 border-primary-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  10. Contact Us
                </h2>
              <p className="mb-6 leading-relaxed text-lg text-gray-700">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <ul className="list-none space-y-4">
                <li className="flex items-start">
                  <FaEnvelope className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-gray-900 block mb-1">Email:</strong>
                    <a href="mailto:shubham@fitcover360.com" className="text-primary-600 hover:text-primary-700 hover:underline text-lg">shubham@fitcover360.com</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <FaPhone className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-gray-900 block mb-1">Phone:</strong>
                    <a href="tel:+919284088936" className="text-primary-600 hover:text-primary-700 hover:underline text-lg">+91 9284088936</a>
                  </div>
                </li>
                <li className="flex items-start">
                  <FaMapMarkerAlt className="w-5 h-5 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <strong className="text-gray-900 block mb-1">Address:</strong>
                    <span className="text-gray-700 text-lg">GAT NO 101 Plot No. 52C, Jogeshwari Suncity Kesanand, Pune, Maharashtra - 412207</span>
                  </div>
                </li>
              </ul>
              </section>
            </ScrollSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

