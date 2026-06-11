import React, { useState } from 'react';
import { Target, Eye, Gem, Calendar } from 'lucide-react';
import { LightboxModal } from '../components/Modal';

export const AboutUs: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const storySections = [
    {
      title: 'Our Humble Beginnings',
      subtitle: 'Forging a path in engineering excellence',
      content: 'Hebron Automotive was founded with a single CNC machine and a clear vision: to establish an engineering hub that delivers precision components without compromise. We set out to bridge the gap between complex automotive designs and reliable physical production by combining rigorous technical expertise with a customer-first mindset.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      isLeft: true
    },
    {
      title: 'Scaling Operations & Technology',
      subtitle: 'Investing in advanced manufacturing capacity',
      content: 'As client trust grew, so did our ambitions. We relocated to Hosur and expanded our infrastructure to house state-of-the-art aluminum high-pressure die casting machines, automated chemical powder coating facilities, and high-speed CNC machining centers. This consolidation of services allowed us to act as a true single-source partner, controlling quality at every production node.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800',
      isLeft: false
    },
    {
      title: 'Customer Trust & Future Vision',
      subtitle: 'Accelerating toward sustainable mobility',
      content: 'Today, we proudly manufacture millions of critical components annually for leading traditional automotive brands and cutting-edge electric vehicle innovators like Gabriel, TVS, and Ather. Moving forward, we are expanding our R&D into electric drive casings and light-alloy components to spearhead the future of efficient engineering.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
      isLeft: true
    }
  ];

  const milestones = [
    {
      year: '2011',
      title: 'Company Founded',
      description: 'Hebron was established as a machining workshop in Tamil Nadu, serving local tooling demands.'
    },
    {
      year: '2014',
      title: 'First Major Automotive Client',
      description: 'Secured direct component supply contract with leading Tier-1 automotive brands, scaling our batch production.'
    },
    {
      year: '2017',
      title: 'Hosur Plant Expansion',
      description: 'Inaugurated our current state-of-the-art manufacturing facility in Hosur, doubling floor area and worker capacity.'
    },
    {
      year: '2020',
      title: 'New Casting & Coating Lines',
      description: 'Installed fully automated HPDC casting machines and modern powder coating ovens to expand services.'
    },
    {
      year: '2023',
      title: 'EV Industry Partnerships',
      description: 'Selected as a strategic development partner for leading electric scooter and EV driveline manufacturers.'
    },
    {
      year: '2026',
      title: 'Present Day Growth',
      description: 'Continuing our dedication to precision engineering, supplying over 5 million parts yearly with zero safety incidents.'
    }
  ];

  const mvv = [
    {
      title: 'Our Mission',
      description: 'To deliver high-precision engineering and manufacturing solutions that empower global automotive and industrial brands to produce reliable, high-performance vehicles.',
      icon: <Target className="w-8 h-8 text-white" />,
      color: 'bg-hebron-primary'
    },
    {
      title: 'Our Vision',
      description: 'To become a globally recognized center of manufacturing excellence, setting benchmarks in quality, sustainable operations, and rapid tooling implementation.',
      icon: <Eye className="w-8 h-8 text-white" />,
      color: 'bg-hebron-secondary'
    },
    {
      title: 'Core Values',
      description: 'Integrity in partnerships, uncompromising safety for our plant operators, continuous mechanical innovation, and strict adherence to environmental regulations.',
      icon: <Gem className="w-8 h-8 text-white" />,
      color: 'bg-gray-900'
    }
  ];

  const galleryImages = [
    {
      src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800',
      title: 'High-Pressure Die Casting Area'
    },
    {
      src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800',
      title: 'VMC / CNC Machining Center'
    },
    {
      src: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800',
      title: 'Quality Control Dimensional Checking'
    },
    {
      src: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800',
      title: 'Automotive Component Assembly'
    },
    {
      src: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?auto=format&fit=crop&q=80&w=800',
      title: 'Metal Fabrication & Tooling'
    },
    {
      src: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=800',
      title: 'Factory Facility Exterior'
    }
  ];

  return (
    <div className="relative">
      
      {/* Hero Banner */}
      <section 
        className="relative py-32 sm:py-40 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-hebron-primary/85 to-gray-950 mix-blend-multiply" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            About Hebron Automotive
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Behind every component is a team dedicated to flawless design, engineering, and manufacturing.
          </p>
        </div>
      </section>

      {/* 1. Company Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {storySections.map((sec, i) => (
            <div 
              key={i} 
              className={`flex flex-col lg:flex-row items-center gap-12 ${
                sec.isLeft ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Text Area */}
              <div className="w-full lg:w-1/2 space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
                  {sec.subtitle}
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900 leading-tight">
                  {sec.title}
                </h2>
                <div className="h-1 w-16 bg-hebron-primary rounded-full" />
                <p className="text-sm text-gray-600 leading-relaxed pt-2 font-light">
                  {sec.content}
                </p>
              </div>

              {/* Image Area */}
              <div className="w-full lg:w-1/2">
                <div className="relative group rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-80 sm:h-96">
                  <img
                    src={sec.image}
                    alt={sec.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-hebron-primary/10 group-hover:bg-transparent transition-all duration-350" />
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* 2. Interactive Vertical Timeline */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Our Journey
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Key Milestones
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          {/* Timeline */}
          <div className="relative max-w-3xl mx-auto">
            {/* Center Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 -translate-x-1/2" />

            <div className="space-y-12">
              {milestones.map((m, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div 
                    key={idx} 
                    className={`relative flex flex-col md:flex-row items-start md:items-center ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Circle Pin */}
                    <div className="absolute left-4 md:left-1/2 w-6 h-6 rounded-full bg-white border-4 border-hebron-primary shadow-md z-10 -translate-x-1/2" />

                    {/* Empty block for layout spacer */}
                    <div className="hidden md:block w-1/2" />

                    {/* Content Block */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                      <div className="p-6 bg-white rounded-2xl border border-gray-200/60 shadow-sm hover:shadow-md hover:border-hebron-primary/20 transition-all space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-hebron-primary" />
                          <span className="font-heading font-black text-lg text-hebron-primary">
                            {m.year}
                          </span>
                        </div>
                        <h3 className="font-heading font-bold text-base text-gray-900">
                          {m.title}
                        </h3>
                        <p className="text-xs text-gray-500 leading-relaxed font-light">
                          {m.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Mission Vision Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mvv.map((item, idx) => (
              <div 
                key={idx}
                className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className={`p-4 ${item.color} rounded-2xl w-fit mb-6 shadow-md`}>
                    {item.icon}
                  </div>
                  <h3 className="font-heading font-extrabold text-2xl text-gray-900 mb-4">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Manufacturing Facility Gallery */}
      <section className="py-24 bg-hebron-light border-t border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Inside Our Plant
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Manufacturing Facility Gallery
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedImage(img.src)}
                className="group relative h-64 rounded-2xl overflow-hidden cursor-zoom-in shadow-sm border border-gray-200/40 hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white space-y-1">
                    <p className="text-xs font-semibold text-gray-300 uppercase tracking-widest">
                      Facility Photo
                    </p>
                    <h4 className="font-heading font-bold text-sm tracking-wide">
                      {img.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        imageSrc={selectedImage}
      />

    </div>
  );
};
