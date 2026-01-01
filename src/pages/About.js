import React, { useEffect } from 'react';
import { FaCheck } from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-gradient-to-br from-gray-50 via-white to-primary-50 min-h-screen">
      {/* Hero Section with Background Image - Edge to Edge */}
      <div 
        className="relative w-full overflow-hidden shadow-2xl"
        style={{
          backgroundImage: `url('/images/about-text-bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '500px',
          filter: 'brightness(1.05) contrast(1.1)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/45 to-primary-900/50"></div>
        <div className="absolute inset-0 bg-black/10"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
        <div className="relative z-10 flex items-center h-full min-h-[500px] px-8 md:px-16 lg:px-24 py-20">
          <div className="container mx-auto">
            <ScrollSection direction="zoom" delay={0}>
              <div className="text-left">
                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-white mb-6 animate-slide-up drop-shadow-2xl tracking-tight">
                  <span className="inline-block luxury-text">About Us</span>
                </h1>
                <div className="w-32 md:w-40 lg:w-48 h-1 md:h-1.5 bg-gradient-to-r from-transparent via-white/80 to-transparent rounded-none mb-6"></div>
                <p className="text-xl md:text-2xl lg:text-3xl text-white/95 mb-2 font-semibold drop-shadow-lg">
                  A unit of Pune Marathoners
                </p>
                <p className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl leading-relaxed drop-shadow-md font-medium">
                  Empowering runners, building community, and promoting health and fitness across Maharashtra since our inception.
                </p>
              </div>
            </ScrollSection>
          </div>
        </div>
      </div>

      <div className="w-full py-16 md:py-24">
        <div className="w-full">

          <div className="prose prose-lg max-w-none w-full">
            <ScrollSection direction="up" delay={0}>
              <section className="mb-16 luxury-glass p-8 md:p-10 lg:px-16 xl:px-24 border-2 border-white/30 shadow-2xl luxury-hover transform transition-all duration-700 hover:shadow-[0_20px_50px_rgba(14,165,233,0.2)] hover:-translate-y-2 w-full mx-0">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 flex items-center luxury-text">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4 animate-luxury-pulse"></span>
                  Our Mission
                </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg font-semibold">
                At Marathon, we are dedicated to promoting health, fitness, and community spirit through 
                world-class running events. Our mission is to inspire individuals of all fitness levels 
                to challenge themselves, achieve their personal best, and experience the joy of running.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg font-semibold">
                We believe that running is more than just a sport—it's a journey of self-discovery, 
                resilience, and camaraderie that brings people together from all walks of life.
              </p>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={100}>
              <section className="mb-16 luxury-glass p-8 md:p-10 lg:px-16 xl:px-24 border-2 border-white/30 shadow-2xl luxury-hover transform transition-all duration-700 hover:shadow-[0_20px_50px_rgba(14,165,233,0.2)] hover:-translate-y-2 w-full mx-0">
                <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 flex items-center luxury-text">
                  <span className="w-2 h-10 bg-gradient-to-b from-primary-600 to-primary-400 rounded-none mr-4 animate-luxury-pulse"></span>
                  What We Do
                </h2>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg font-semibold">
                We organize and manage professional marathon events that cater to runners of all 
                abilities—from beginners taking their first steps to elite athletes pushing their limits. 
                Our events are meticulously planned to ensure safety, fairness, and an unforgettable 
                experience for every participant.
              </p>
              <ul className="space-y-4 mb-4">
                {['Professional timing and race management', 'Multiple race categories and distances', 'Safety measures and medical support', 'Community engagement and charity partnerships', 'Awards and recognition for participants'].map((item, index) => (
                  <li key={index} className="flex items-start text-gray-700 text-lg font-semibold group">
                    <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-none flex items-center justify-center mr-3 mt-0.5 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 animate-luxury-pulse">
                      <FaCheck className="w-3 h-3 text-white" />
                    </div>
                    <span className="group-hover:text-primary-600 transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
              </section>
            </ScrollSection>

            <ScrollSection direction="up" delay={200}>
              <section className="mb-16 w-full">
                <ScrollSection direction="zoom" delay={300}>
                  <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 text-center luxury-text px-4">
                    Our Values
                  </h2>
                </ScrollSection>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4 md:px-8 lg:px-16 xl:px-24">
                  {[
                    { title: 'Excellence', desc: 'We strive for excellence in every aspect of event organization and participant experience.' },
                    { title: 'Inclusivity', desc: 'Everyone is welcome regardless of age, ability, or background. Running is for everyone.' },
                    { title: 'Safety', desc: 'Participant safety is our top priority. We ensure all necessary safety measures are in place.' },
                    { title: 'Community', desc: 'We build and strengthen communities through shared experiences and common goals.' }
                  ].map((value, index) => (
                    <ScrollSection key={index} direction="up" delay={400 + (index * 100)}>
                      <div className="group relative luxury-glass rounded-none p-8 border-2 border-white/30 shadow-xl luxury-hover transition-all duration-700 hover:shadow-[0_20px_50px_rgba(14,165,233,0.2)] transform hover:-translate-y-3 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                      <h3 className="text-2xl font-black text-primary-900 mb-3 group-hover:text-primary-600 transition-colors duration-300 luxury-text">
                        {value.title}
                      </h3>
                      <p className="text-gray-700 leading-relaxed font-semibold">
                        {value.desc}
                      </p>
                      </div>
                    </div>
                    </ScrollSection>
                  ))}
                </div>
              </section>
            </ScrollSection>

            <ScrollSection direction="zoom" delay={500}>
              <section className="mb-12 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 p-10 md:p-12 lg:px-16 xl:px-24 rounded-none text-white text-center shadow-2xl transform transition-all duration-700 hover:shadow-[0_20px_50px_rgba(14,165,233,0.4)] luxury-hover animate-luxury-glow w-full mx-0">
              <h2 className="text-3xl md:text-4xl font-black mb-6 luxury-text">
                Join Us
              </h2>
              <p className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto opacity-95 font-semibold">
                Whether you're a seasoned runner or just starting your fitness journey, we invite you to 
                join us at our next event. Experience the thrill of crossing the finish line, the support 
                of fellow runners, and the sense of accomplishment that comes with completing a marathon.
              </p>
              </section>
            </ScrollSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

