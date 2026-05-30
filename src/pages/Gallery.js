import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand, FaHeart, FaShare } from 'react-icons/fa';
import ScrollSection from '../components/ScrollSection';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);

  // Gallery images from public/images folder
  const galleryImages = useMemo(() => [
    { src: '/images/5.jpg', alt: 'Marathon Event 2', category: 'Events' },
    { src: '/images/6.jpg', alt: 'Marathon Event 3', category: 'Events' },
    { src: '/images/7.jpg', alt: 'Marathon Event 4', category: 'Events' },
    { src: '/images/8.jpg', alt: 'Marathon Event 5', category: 'Events' },
    { src: '/images/19.jpg', alt: 'Marathon Event 16', category: 'Events' },
    { src: '/images/20.jpg', alt: 'Marathon Event 17', category: 'Events' },
    { src: '/images/21.jpg', alt: 'Marathon Event 18', category: 'Events' },
    { src: '/images/22.jpg', alt: 'Marathon Event 19', category: 'Events' },
  ], []);

  const categories = ['All', 'Events', 'About', 'Hero'];
  
  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const openLightbox = (image, index) => {
    const actualIndex = galleryImages.findIndex(img => img.src === image.src);
    setSelectedImage(image);
    setCurrentIndex(actualIndex);
  };

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
  }, []);

  const nextImage = useCallback(() => {
    const nextIndex = (currentIndex + 1) % galleryImages.length;
    setCurrentIndex(nextIndex);
    setSelectedImage(galleryImages[nextIndex]);
  }, [currentIndex, galleryImages]);

  const prevImage = useCallback(() => {
    const prevIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setSelectedImage(galleryImages[prevIndex]);
  }, [currentIndex, galleryImages]);

  useEffect(() => {
    const handleKeyPressCallback = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyPressCallback);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleKeyPressCallback);
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyPressCallback);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage, currentIndex, nextImage, prevImage, closeLightbox]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <div className="text-white text-xl font-bold">Loading Gallery...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Enhanced Header Section */}
      <section className="relative bg-gradient-to-r from-black via-gray-900 to-black py-20 mb-0 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-yellow-400/5 via-transparent to-yellow-400/5 animate-pulse"></div>
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }}></div>
        </div>
        
        {/* Logo - Top Right Corner */}
        <div className="absolute top-8 right-8 z-30">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLF3vggjhuOZmFas0Banc5S-e7a5X2UCz02w&s" 
            alt="Sponsor Logo" 
            className="h-20 md:h-24 lg:h-28 w-auto drop-shadow-xl bg-white/90 rounded-lg p-2 border border-white/30"
          />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <img 
                src="/marathon-logo-new.png" 
                alt="Marathon Logo" 
                className="h-24 md:h-32 w-auto mx-auto animate-float drop-shadow-2xl"
              />
              <div className="absolute inset-0 bg-white/20 rounded-full blur-xl animate-pulse-glow"></div>
            </div>
          </div>
          
          <div className="inline-block mb-6">
            <span className="text-sm md:text-base font-black text-yellow-400 uppercase tracking-[0.5em] animate-fade-in">
              ✦ Memories ✦
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 tracking-tight animate-fade-in-delay px-4">
            <span className="bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent break-words">
              Marathon Gallery
            </span>
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-8 animate-fade-in-delay-2"></div>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed animate-fade-in-delay-2">
            Witness the passion, celebrate the achievements, and relive the unforgettable moments
          </p>
          
          {/* Stats */}
          <div className="flex justify-center gap-8 md:gap-12 mt-12 animate-fade-in-delay-2">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-yellow-400">{galleryImages.length}+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-yellow-400">11</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Years</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-yellow-400">1000+</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Runners</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-gray-900 py-6 border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 font-bold text-sm uppercase tracking-wider transition-all duration-300 ${
                  filter === category
                    ? 'bg-yellow-400 text-black'
                    : 'bg-transparent text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Gallery Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredImages.map((image, index) => (
            <ScrollSection key={index} direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 100} once={true}>
              <div
                className="group relative overflow-hidden bg-gray-900 cursor-pointer rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300"
                onClick={() => openLightbox(image, index)}
                style={{ willChange: 'transform', backfaceVisibility: 'hidden' }}
              >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  style={{ 
                    imageRendering: 'high-quality',
                    filter: 'brightness(0.95) contrast(1.1) saturate(1.05)',
                    backfaceVisibility: 'hidden',
                    transform: 'translateZ(0)'
                  }}
                  loading="lazy"
                />
              </div>
              
              {/* Enhanced Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="absolute inset-0 flex flex-col justify-between p-6">
                  {/* Top Icons */}
                  <div className="flex justify-between items-start">
                    <span className="bg-yellow-400 text-black text-xs font-black px-3 py-1.5 uppercase tracking-wider rounded-md shadow-lg">
                      {image.category}
                    </span>
                    <FaExpand className="text-white text-xl opacity-90 hover:opacity-100 transition-opacity" />
                  </div>
                  
                  {/* Bottom Info */}
                  <div>
                    <div className="text-white font-bold text-base mb-3">
                      {image.alt}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex space-x-3">
                        <FaHeart className="text-gray-300 hover:text-red-400 cursor-pointer transition-colors text-lg" />
                        <FaShare className="text-gray-300 hover:text-blue-400 cursor-pointer transition-colors text-lg" />
                      </div>
                      <div className="text-xs text-gray-300 uppercase tracking-wide">
                        Click to expand
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Border Effect */}
              <div className="absolute inset-0 border-2 border-yellow-400 opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl"></div>
              
              {/* Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 rounded-xl"></div>
              </div>
            </ScrollSection>
          ))}
        </div>
      </section>

      {/* Enhanced Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/98 z-50 flex items-center justify-center p-4">
          {/* Enhanced Controls */}
          <div className="absolute top-6 right-6 flex space-x-4 z-20">
            <button className="text-white hover:text-yellow-400 transition-colors duration-300 bg-black/50 p-3 rounded-full backdrop-blur-md">
              <FaHeart className="text-xl" />
            </button>
            <button className="text-white hover:text-yellow-400 transition-colors duration-300 bg-black/50 p-3 rounded-full backdrop-blur-md">
              <FaShare className="text-xl" />
            </button>
            <button
              onClick={closeLightbox}
              className="text-white hover:text-yellow-400 transition-colors duration-300 bg-black/50 p-3 rounded-full backdrop-blur-md"
            >
              <FaTimes className="text-xl" />
            </button>
          </div>

          {/* Enhanced Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-all duration-300 z-20 bg-black/50 p-4 rounded-full backdrop-blur-md hover:scale-110"
          >
            <FaChevronLeft className="text-2xl" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-all duration-300 z-20 bg-black/50 p-4 rounded-full backdrop-blur-md hover:scale-110"
          >
            <FaChevronRight className="text-2xl" />
          </button>

          {/* Enhanced Image Display */}
          <div className="max-w-7xl max-h-full flex items-center justify-center">
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-w-full max-h-full object-contain animate-fade-in"
              style={{ 
                imageRendering: 'crisp-edges',
                filter: 'brightness(1) contrast(1.1) saturate(1.1)'
              }}
            />
          </div>

          {/* Enhanced Image Info */}
          <div className="absolute bottom-6 left-6 right-6 text-center z-20">
            <div className="bg-black/90 backdrop-blur-xl rounded-2xl p-6 inline-block border border-gray-800">
              <div className="flex items-center justify-center space-x-4 mb-4">
                <span className="bg-yellow-400 text-black text-sm font-black px-3 py-1 uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <div className="text-gray-400 text-sm">
                  {currentIndex + 1} of {galleryImages.length}
                </div>
              </div>
              <div className="text-white text-xl font-bold mb-2">
                {selectedImage.alt}
              </div>
              <div className="text-gray-400 text-sm">
                Use arrow keys to navigate • ESC to close
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;