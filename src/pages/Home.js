import React from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';

const Home = () => {
  return (
    <div className="bg-gradient-to-br from-primary-50 to-primary-100">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="flex justify-center mb-8">
          <img
            src="/marathon-logo.png"
            alt="Marathon Logo"
            className="h-24 w-24 md:h-32 md:w-32 object-contain transition-transform hover:scale-110"
          />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Welcome to Fitcover360
        </h1>
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Join thousands of runners in the ultimate running experience. 
          Challenge yourself, achieve your goals, and be part of something extraordinary.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/about"
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Learn More
          </Link>
          <Link
            to="/contact"
            className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors shadow-lg border-2 border-primary-600"
          >
            Contact Us
          </Link>
        </div>
      </section>

      {/* Image Slider Section */}
      <section className="container mx-auto px-4 py-8 pb-16">
        <ImageSlider />
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg bg-primary-50">
            <div className="text-4xl mb-4">🏃</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Professional Event
            </h3>
            <p className="text-gray-600">
              Well-organized marathon with professional timing and support
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-primary-50">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Amazing Experience
            </h3>
            <p className="text-gray-600">
              Create unforgettable memories with fellow runners
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-primary-50">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Community Spirit
            </h3>
            <p className="text-gray-600">
              Join a passionate community of running enthusiasts
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-primary-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with us to learn more about upcoming events
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

