import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// High-quality industrial manufacturing images
export const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1920',
    title: 'CNC Machining',
  },
  {
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1920',
    title: 'Precision Die Casting',
  },
  {
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920',
    title: 'Powder Coating Solutions',
  },
  {
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=1920',
    title: 'Automated Assembly Line',
  },
  {
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1920',
    title: 'Rigorous Quality Inspection',
  },
  {
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=1920',
    title: 'State-of-the-Art Factory',
  },
];

export const HeroSlideshow: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroSlides[currentIndex].image})` }}
        />
      </AnimatePresence>
      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-hebron-primary/80 to-gray-950/90 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60" />
    </div>
  );
};

// Client logos marquee (using styled custom SVG cards for Ather, Gabriel, TVS)
export const LogoCarousel: React.FC = () => {
  const logos = [
    { name: 'Gabriel', type: 'Ride Control' },
    { name: 'Ather', type: 'Electric Vehicles' },
    { name: 'TVS', type: 'Automobile' },
    { name: 'Gabriel', type: 'Ride Control' },
    { name: 'Ather', type: 'Electric Vehicles' },
    { name: 'TVS', type: 'Automobile' },
  ];

  return (
    <div className="relative w-full overflow-hidden py-10 bg-white/50 backdrop-blur-sm border-y border-gray-200/50">
      <div className="flex w-[200%] animate-marquee">
        <div className="flex justify-around items-center w-1/2 gap-8 px-4">
          {logos.map((logo, idx) => (
            <div
              key={`logo-1-${idx}`}
              className="flex flex-col items-center justify-center min-w-[150px] sm:min-w-[200px] h-20 px-6 py-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-hebron-primary/30 transition-all hover:scale-105"
            >
              <div className="font-heading font-extrabold text-xl sm:text-2xl tracking-widest text-hebron-primary">
                {logo.name.toUpperCase()}
              </div>
              <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mt-1">
                {logo.type}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-around items-center w-1/2 gap-8 px-4">
          {logos.map((logo, idx) => (
            <div
              key={`logo-2-${idx}`}
              className="flex flex-col items-center justify-center min-w-[150px] sm:min-w-[200px] h-20 px-6 py-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:border-hebron-primary/30 transition-all hover:scale-105"
            >
              <div className="font-heading font-extrabold text-xl sm:text-2xl tracking-widest text-hebron-primary">
                {logo.name.toUpperCase()}
              </div>
              <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold mt-1">
                {logo.type}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
