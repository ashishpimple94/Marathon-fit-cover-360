import React from 'react';
import ScrollSection from '../components/ScrollSection';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const TermsAndConditions = () => {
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
                Terms and Conditions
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
                  1. Acceptance of Terms
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                By accessing and using this website and participating in our marathon events, you accept and agree to be 
                bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do 
                not use this service or participate in our events.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={100}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  2. Event Registration
                </h2>
              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-6">
                2.1 Registration Requirements
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                To participate in our marathon events, you must:
              </p>
              <ul className="list-none mb-6 space-y-3">
                {['Be at least 18 years old (or have parental consent if under 18)', 'Complete the registration process and provide accurate information', 'Pay the registration fee in full', 'Meet any health and fitness requirements specified for the event', 'Read and agree to all terms and conditions'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-8">
                2.2 Registration Fees
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Registration fees are non-refundable except as expressly stated in our refund policy. Fees may vary 
                depending on the event, registration date, and category. All fees are subject to change without notice.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={200}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  3. Participant Responsibilities
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                As a participant, you agree to:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['Follow all event rules and regulations', 'Behave in a respectful and sportsmanlike manner', 'Wear appropriate running attire and safety gear', 'Follow instructions from event officials and volunteers', 'Respect other participants, spectators, and property', 'Ensure you are medically fit to participate', 'Accept responsibility for your own safety and well-being'].map((item, index) => (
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
                  4. Health and Safety
                </h2>
              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-6">
                4.1 Medical Fitness
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Participation in marathon events involves inherent risks. By registering, you certify that you are in good 
                physical condition and have no medical conditions that would prevent safe participation. You are strongly 
                advised to consult with a physician before participating, especially if you have any health concerns.
              </p>

              <h3 className="text-2xl font-bold text-primary-900 mb-4 mt-8">
                4.2 Assumption of Risk
              </h3>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                You acknowledge and agree that participation in marathon events involves risks, including but not limited to:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['Physical injury or illness', 'Accidents or collisions', 'Weather-related conditions', 'Equipment failure'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-lg text-gray-700">
                You voluntarily assume all such risks and agree that Marathon and its organizers shall not be liable for 
                any injury, loss, or damage arising from your participation.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={400}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  5. Liability Waiver
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                To the fullest extent permitted by law, you release, waive, and discharge Marathon, its organizers, 
                sponsors, partners, employees, volunteers, and agents from any and all claims, demands, actions, and 
                liabilities arising out of or related to your participation in the event, including but not limited to 
                claims for personal injury, death, property damage, or economic loss.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={500}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  6. Event Cancellation and Modifications
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Marathon reserves the right to cancel, postpone, or modify events due to circumstances beyond our control, 
                including but not limited to:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['Severe weather conditions', 'Natural disasters', 'Public health emergencies', 'Government regulations or restrictions', 'Safety concerns'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-lg text-gray-700">
                In the event of cancellation or significant modification, we will make reasonable efforts to notify participants 
                and may offer alternative arrangements or partial refunds as determined by our refund policy.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={600}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  7. Refund and Transfer Policy
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                Registration fees are generally non-refundable. However, refunds or transfers may be available under 
                specific circumstances as outlined in our refund policy. Requests for refunds or transfers must be submitted 
                in writing within the specified timeframes and are subject to our approval.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={700}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  8. Intellectual Property
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                All content on this website, including logos, trademarks, text, graphics, and images, is the property of 
                Marathon or its licensors and is protected by copyright and trademark laws. You may not reproduce, distribute, 
                or use any content without our prior written permission.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={800}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  9. Photography and Media
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                By participating in our events, you grant Marathon and its authorized representatives the right to photograph, 
                film, or record your participation and use such media for promotional, marketing, and archival purposes without 
                compensation or further approval.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={900}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  10. Prohibited Conduct
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                The following conduct is strictly prohibited:
              </p>
              <ul className="list-none mb-4 space-y-3">
                {['Cheating or using unauthorized assistance', 'Transferring bib numbers without authorization', 'Violating event rules or regulations', 'Disruptive or unsafe behavior', 'Use of prohibited substances or equipment', 'Harassment or discrimination of any kind'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg">
                    <span className="w-2 h-2 bg-primary-600 rounded-none mr-3 mt-2 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="leading-relaxed text-lg text-gray-700">
                Violation of these rules may result in disqualification, removal from the event, and prohibition from 
                future participation.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={1000}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  11. Governing Law
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                These terms and conditions shall be governed by and construed in accordance with the laws of the jurisdiction 
                in which Marathon operates, without regard to its conflict of law provisions.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={1100}>
              <section className="mb-12 bg-white p-8 rounded-none shadow-lg border border-gray-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  12. Changes to Terms
                </h2>
              <p className="mb-4 leading-relaxed text-lg text-gray-700">
                We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately 
                upon posting on this website. Your continued use of our services or participation in events after changes 
                are posted constitutes acceptance of the modified terms.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="zoom" delay={500}>
              <section className="mb-12 bg-gradient-to-br from-primary-50 to-white p-8 rounded-none shadow-lg border-2 border-primary-100 transform transition-all duration-700 hover:shadow-2xl hover:-translate-y-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4"></span>
                  13. Contact Information
                </h2>
              <p className="mb-6 leading-relaxed text-lg text-gray-700">
                If you have any questions about these Terms and Conditions, please contact us:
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

export default TermsAndConditions;

