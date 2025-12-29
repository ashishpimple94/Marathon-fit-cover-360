import React from 'react';

const About = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            About Us
          </h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Our Mission
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Marathon, we are dedicated to promoting health, fitness, and community spirit through 
                world-class running events. Our mission is to inspire individuals of all fitness levels 
                to challenge themselves, achieve their personal best, and experience the joy of running.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We believe that running is more than just a sport—it's a journey of self-discovery, 
                resilience, and camaraderie that brings people together from all walks of life.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                What We Do
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                We organize and manage professional marathon events that cater to runners of all 
                abilities—from beginners taking their first steps to elite athletes pushing their limits. 
                Our events are meticulously planned to ensure safety, fairness, and an unforgettable 
                experience for every participant.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Professional timing and race management</li>
                <li>Multiple race categories and distances</li>
                <li>Safety measures and medical support</li>
                <li>Community engagement and charity partnerships</li>
                <li>Awards and recognition for participants</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Our Values
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-primary-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    Excellence
                  </h3>
                  <p className="text-gray-700">
                    We strive for excellence in every aspect of event organization and participant experience.
                  </p>
                </div>
                <div className="bg-primary-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    Inclusivity
                  </h3>
                  <p className="text-gray-700">
                    Everyone is welcome regardless of age, ability, or background. Running is for everyone.
                  </p>
                </div>
                <div className="bg-primary-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    Safety
                  </h3>
                  <p className="text-gray-700">
                    Participant safety is our top priority. We ensure all necessary safety measures are in place.
                  </p>
                </div>
                <div className="bg-primary-50 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold text-primary-900 mb-2">
                    Community
                  </h3>
                  <p className="text-gray-700">
                    We build and strengthen communities through shared experiences and common goals.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-12">
              <h2 className="text-3xl font-semibold text-gray-900 mb-4">
                Join Us
              </h2>
              <p className="text-gray-700 leading-relaxed">
                Whether you're a seasoned runner or just starting your fitness journey, we invite you to 
                join us at our next event. Experience the thrill of crossing the finish line, the support 
                of fellow runners, and the sense of accomplishment that comes with completing a marathon.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

