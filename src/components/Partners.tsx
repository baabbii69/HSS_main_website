import React, { useState, useRef, useEffect } from 'react';

const Partners = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isOverSlider, setIsOverSlider] = useState(false);

  const handleStart = (clientX: number) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(clientX - sliderRef.current.getBoundingClientRect().left);
    setScrollLeft(sliderRef.current.scrollLeft);
    setIsPaused(true);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    handleStart(e.pageX);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    handleStart(e.touches[0].clientX);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (!isOverSlider) {
      setIsPaused(false);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (!isOverSlider) {
      setIsPaused(false);
    }
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || !sliderRef.current) return;
    const x = clientX - sliderRef.current.getBoundingClientRect().left;
    const walk = (x - startX) * 1.5; // Reduced scroll speed multiplier
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    e.preventDefault();
    handleMove(e.pageX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    handleMove(e.touches[0].clientX);
  };

  // Prevent image drag
  const preventDragHandler = (e: React.DragEvent) => {
    e.preventDefault();
  };
  // Sample partner data - replace with your actual partner logos and names
  const partners = [
    { id: 1, name: 'Partner 1', logo: '/images/partner1.png' },
    { id: 2, name: 'Partner 2', logo: '/images/partner2.png' },
    { id: 3, name: 'Partner 3', logo: '/images/partner3.png' },
    { id: 4, name: 'Partner 4', logo: '/images/partner4.png' },
    // { id: 5, name: 'Partner 5', logo: '/images/partner5.png' },
  ];

  // Duplicate the partners array to create a seamless loop
  const duplicatedPartners = [...partners, ...partners];

  return (
    <section
      className="relative overflow-hidden border-t border-white/10 bg-zinc-900/50 backdrop-blur py-12"
      onMouseEnter={() => setIsOverSlider(true)}
      onMouseLeave={() => {
        setIsOverSlider(false);
        if (!isDragging) {
          setIsPaused(false);
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Our Trusted Partners
          </h2>
          <p className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
            We collaborate with industry leaders to deliver exceptional solutions
          </p>
        </div>

        <div
          className="relative w-full overflow-hidden select-none touch-none"
          ref={sliderRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        >
          <div
            className={`flex ${isPaused ? 'animate-paused' : 'animate-scroll'}`}
            onDragStart={preventDragHandler}
          >
            {[...duplicatedPartners, ...duplicatedPartners].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className={`flex-shrink-0 px-6 sm:px-8 md:px-12 py-2 grayscale hover:grayscale-0 transition-all duration-300 hover:scale-105 ${isPaused ? 'animate-paused' : ''}`}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-12 sm:h-16 md:h-20 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>

          {/* Gradient fade effect */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-900 to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-900 to-transparent z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
