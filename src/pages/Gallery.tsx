import React, { useState } from 'react';
import { LightboxModal } from '../components/Modal';
import { Play, ShieldCheck, Image as ImageIcon, Video } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageTitle, setImageTitle] = useState<string>('');

  const filters = ['All', 'Factory', 'CNC', 'Die Casting', 'Powder Coating', 'Assembly', 'Team'];

  const galleryItems = [
    {
      id: 1,
      category: 'Factory',
      title: 'Our Modern Industrial Plant Facility',
      src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 2,
      category: 'CNC',
      title: 'VMC CNC Multi-axis Machining Center',
      src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 3,
      category: 'Die Casting',
      title: 'Aluminum High-Pressure Casting Release',
      src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 4,
      category: 'Powder Coating',
      title: 'Chemical Pre-treatment Troughs',
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 5,
      category: 'Assembly',
      title: 'Heavy Duty Gear Shift Assembly Line',
      src: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 6,
      category: 'Team',
      title: 'Operators Reviewing Part Tolerance Drawings',
      src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 7,
      category: 'CNC',
      title: 'Precision Threading Operation',
      src: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?auto=format&fit=crop&q=80&w=800',
    },
    {
      id: 8,
      category: 'Factory',
      title: 'Automated Material Inventory Racks',
      src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800',
    }
  ];

  const videoItems = [
    {
      title: 'Advanced CNC Machining Process Demo',
      embedUrl: 'https://www.youtube.com/embed/L13D8K5Z6wI',
      description: 'Overview of automated multi-axis precision tooling and chip clearing operations.'
    },
    {
      title: 'Industrial Aluminum Die Casting Workflow',
      embedUrl: 'https://www.youtube.com/embed/yV4p5SPlP-U',
      description: 'Detailing mold design, high-pressure injection, cooling, and ejector pin cycling.'
    }
  ];

  const filteredItems = galleryItems.filter(
    (item) => selectedFilter === 'All' || item.category === selectedFilter
  );

  const handleImageClick = (src: string, title: string) => {
    setSelectedImage(src);
    setImageTitle(title);
  };

  return (
    <div className="relative">
      
      {/* Hero Banner */}
      <section 
        className="relative py-32 sm:py-40 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-hebron-primary/85 to-gray-950 mix-blend-multiply" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            Manufacturing Excellence
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Excellence in Action. A visual tour of our facilities, tooling, and team.
          </p>
        </div>
      </section>

      {/* 1. Masonry Photo Gallery Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary flex items-center justify-center gap-1.5">
              <ImageIcon className="w-4 h-4" />
              Photo Tour
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Plant Photo Gallery
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-5 py-2 rounded-full font-heading font-bold text-xs uppercase tracking-wider transition-all ${
                  selectedFilter === f
                    ? 'bg-hebron-primary text-white shadow-lg shadow-hebron-primary/10'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry Layout Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => handleImageClick(item.src, item.title)}
                className="break-inside-avoid relative overflow-hidden rounded-2xl border border-gray-100 shadow-sm cursor-zoom-in group hover:shadow-lg transition-all"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white space-y-1">
                    <span className="text-[9px] uppercase font-bold tracking-widest bg-hebron-primary px-2.5 py-1 rounded-md">
                      {item.category}
                    </span>
                    <h3 className="font-heading font-bold text-sm tracking-wide pt-2">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Video Gallery Section */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary flex items-center justify-center gap-1.5">
              <Video className="w-4 h-4" />
              Process Videos
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Manufacturing Process Videos
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {videoItems.map((video, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl overflow-hidden border border-gray-200/60 shadow-sm flex flex-col"
              >
                {/* Iframe container */}
                <div className="relative w-full aspect-video">
                  <iframe
                    title={video.title}
                    src={video.embedUrl}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0"
                  ></iframe>
                </div>
                {/* Info */}
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-center">
                  <h3 className="font-heading font-bold text-lg text-gray-900 flex items-center gap-2">
                    <Play className="w-4 h-4 text-hebron-primary fill-hebron-primary" />
                    {video.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    {video.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Safety Standard banner */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="p-3 bg-hebron-primary/10 text-hebron-primary rounded-full inline-block">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900">
            Committed to Zero-Defect Operations
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Our facilities follow standard 5S practices, minimizing tooling setup lag and enforcing rigorous plant-floor safety rules for all engineers.
          </p>
        </div>
      </section>

      {/* Lightbox Viewer */}
      <LightboxModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
        imageTitle={imageTitle}
      />

    </div>
  );
};
