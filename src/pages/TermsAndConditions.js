import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            Terms and Conditions
          </h1>

          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-sm text-gray-500 mb-8">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="mb-4 leading-relaxed">
                By accessing and using this website and participating in our marathon events, you accept and agree to be 
                bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do 
                not use this service or participate in our events.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                2. Event Registration
              </h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                2.1 Registration Requirements
              </h3>
              <p className="mb-4 leading-relaxed">
                To participate in our marathon events, you must:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Be at least 18 years old (or have parental consent if under 18)</li>
                <li>Complete the registration process and provide accurate information</li>
                <li>Pay the registration fee in full</li>
                <li>Meet any health and fitness requirements specified for the event</li>
                <li>Read and agree to all terms and conditions</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                2.2 Registration Fees
              </h3>
              <p className="mb-4 leading-relaxed">
                Registration fees are non-refundable except as expressly stated in our refund policy. Fees may vary 
                depending on the event, registration date, and category. All fees are subject to change without notice.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                3. Participant Responsibilities
              </h2>
              <p className="mb-4 leading-relaxed">
                As a participant, you agree to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Follow all event rules and regulations</li>
                <li>Behave in a respectful and sportsmanlike manner</li>
                <li>Wear appropriate running attire and safety gear</li>
                <li>Follow instructions from event officials and volunteers</li>
                <li>Respect other participants, spectators, and property</li>
                <li>Ensure you are medically fit to participate</li>
                <li>Accept responsibility for your own safety and well-being</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                4. Health and Safety
              </h2>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                4.1 Medical Fitness
              </h3>
              <p className="mb-4 leading-relaxed">
                Participation in marathon events involves inherent risks. By registering, you certify that you are in good 
                physical condition and have no medical conditions that would prevent safe participation. You are strongly 
                advised to consult with a physician before participating, especially if you have any health concerns.
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">
                4.2 Assumption of Risk
              </h3>
              <p className="mb-4 leading-relaxed">
                You acknowledge and agree that participation in marathon events involves risks, including but not limited to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Physical injury or illness</li>
                <li>Accidents or collisions</li>
                <li>Weather-related conditions</li>
                <li>Equipment failure</li>
              </ul>
              <p className="leading-relaxed">
                You voluntarily assume all such risks and agree that Marathon and its organizers shall not be liable for 
                any injury, loss, or damage arising from your participation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                5. Liability Waiver
              </h2>
              <p className="mb-4 leading-relaxed">
                To the fullest extent permitted by law, you release, waive, and discharge Marathon, its organizers, 
                sponsors, partners, employees, volunteers, and agents from any and all claims, demands, actions, and 
                liabilities arising out of or related to your participation in the event, including but not limited to 
                claims for personal injury, death, property damage, or economic loss.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                6. Event Cancellation and Modifications
              </h2>
              <p className="mb-4 leading-relaxed">
                Marathon reserves the right to cancel, postpone, or modify events due to circumstances beyond our control, 
                including but not limited to:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Severe weather conditions</li>
                <li>Natural disasters</li>
                <li>Public health emergencies</li>
                <li>Government regulations or restrictions</li>
                <li>Safety concerns</li>
              </ul>
              <p className="leading-relaxed">
                In the event of cancellation or significant modification, we will make reasonable efforts to notify participants 
                and may offer alternative arrangements or partial refunds as determined by our refund policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                7. Refund and Transfer Policy
              </h2>
              <p className="mb-4 leading-relaxed">
                Registration fees are generally non-refundable. However, refunds or transfers may be available under 
                specific circumstances as outlined in our refund policy. Requests for refunds or transfers must be submitted 
                in writing within the specified timeframes and are subject to our approval.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                8. Intellectual Property
              </h2>
              <p className="mb-4 leading-relaxed">
                All content on this website, including logos, trademarks, text, graphics, and images, is the property of 
                Marathon or its licensors and is protected by copyright and trademark laws. You may not reproduce, distribute, 
                or use any content without our prior written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                9. Photography and Media
              </h2>
              <p className="mb-4 leading-relaxed">
                By participating in our events, you grant Marathon and its authorized representatives the right to photograph, 
                film, or record your participation and use such media for promotional, marketing, and archival purposes without 
                compensation or further approval.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                10. Prohibited Conduct
              </h2>
              <p className="mb-4 leading-relaxed">
                The following conduct is strictly prohibited:
              </p>
              <ul className="list-disc list-inside mb-4 space-y-2">
                <li>Cheating or using unauthorized assistance</li>
                <li>Transferring bib numbers without authorization</li>
                <li>Violating event rules or regulations</li>
                <li>Disruptive or unsafe behavior</li>
                <li>Use of prohibited substances or equipment</li>
                <li>Harassment or discrimination of any kind</li>
              </ul>
              <p className="leading-relaxed">
                Violation of these rules may result in disqualification, removal from the event, and prohibition from 
                future participation.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                11. Governing Law
              </h2>
              <p className="mb-4 leading-relaxed">
                These terms and conditions shall be governed by and construed in accordance with the laws of the jurisdiction 
                in which Marathon operates, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                12. Changes to Terms
              </h2>
              <p className="mb-4 leading-relaxed">
                We reserve the right to modify these terms and conditions at any time. Changes will be effective immediately 
                upon posting on this website. Your continued use of our services or participation in events after changes 
                are posted constitutes acceptance of the modified terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                13. Contact Information
              </h2>
              <p className="mb-4 leading-relaxed">
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <ul className="list-none space-y-2">
                <li><strong>Email:</strong> <a href="mailto:fitcover360@gmail.com" className="text-primary-600 hover:text-primary-700 hover:underline">fitcover360@gmail.com</a></li>
                <li><strong>Phone:</strong> <a href="tel:+919284088936" className="text-primary-600 hover:text-primary-700 hover:underline">+91 9284088936</a></li>
                <li><strong>Address:</strong> GAT NO 101 Plot No. 52C, Jogeshwari Suncity Kesanand, Pune, Maharashtra - 412207</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;

