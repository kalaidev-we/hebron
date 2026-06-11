import React from 'react';
import { Link } from 'react-router-dom';
import { HeroSlideshow, LogoCarousel } from '../components/Carousel';
import { Counter } from '../components/Counter';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Cpu, 
  Wrench, 
  Clock, 
  Car, 
  Zap, 
  Settings, 
  Layers,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const Home: React.FC = () => {
  const industries = [
    {
      title: 'Automotive',
      description: 'High-durability engine parts, chassis brackets, and structural components.',
      icon: <Car className="w-8 h-8 text-hebron-primary" />,
      bgImage: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Electric Vehicles',
      description: 'Lightweight battery enclosures, motor casings, and thermal management plates.',
      icon: <Zap className="w-8 h-8 text-hebron-primary" />,
      bgImage: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Industrial Equipment',
      description: 'Robust pump bodies, gearboxes, and heavy-duty mechanical fittings.',
      icon: <Settings className="w-8 h-8 text-hebron-primary" />,
      bgImage: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600'
    },
    {
      title: 'Engineering Components',
      description: 'Custom engineered CNC components built to precise aerospace-grade tolerances.',
      icon: <Layers className="w-8 h-8 text-hebron-primary" />,
      bgImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600'
    }
  ];

  const whyChooseUs = [
    {
      title: 'Precision Manufacturing',
      description: 'Engineered down to micron-level tolerances for flawless performance and integration.',
      icon: <Cpu className="w-6 h-6" />
    },
    {
      title: 'Advanced Machinery',
      description: 'Equipped with state-of-the-art CNC centers, die-casting machinery, and automated lines.',
      icon: <Wrench className="w-6 h-6" />
    },
    {
      title: 'Quality Assurance',
      description: 'ISO 9001:2015 certified operations with complete dimensional and material inspections.',
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: 'Timely Delivery',
      description: 'Robust supply chain planning ensuring your production timeline is met, every time.',
      icon: <Clock className="w-6 h-6" />
    }
  ];

  return (
    <div className="relative">
      
      {/* 1. Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <HeroSlideshow />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/25 text-xs font-semibold uppercase tracking-widest text-gray-200"
          >
            <Sparkles className="w-4 h-4 text-yellow-400" />
            ISO 9001:2015 Certified Partner
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-none"
          >
            HEBRON AUTOMOTIVE
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-normal text-gray-300 mt-2 font-heading tracking-wide">
              Precision Engineering Excellence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Trusted manufacturing partner delivering world-class die castings, CNC machined components, powder-coated products, and assembly solutions for leading automotive brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
          >
            <Link
              to="/quote"
              className="w-full sm:w-auto px-8 py-4 bg-hebron-primary hover:bg-hebron-secondary text-white rounded-xl font-heading font-bold text-sm tracking-wider uppercase transition-all shadow-lg shadow-hebron-primary/20 hover:-translate-y-0.5"
            >
              Get a Quote
            </Link>
            <Link
              to="/products"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-xl font-heading font-bold text-sm tracking-wider uppercase transition-all border border-white/25 hover:-translate-y-0.5"
            >
              Explore Products
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Company Highlights & Counters */}
      <section className="relative z-25 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <Counter target={15} suffix="+" label="Years of Experience" />
          <Counter target={250} suffix="+" label="Projects Completed" />
          <Counter target={50} suffix="+" label="Clients Served" />
          <Counter target={5} suffix="M+" label="Components Made" />
          <Counter target={8} suffix="+" label="Industries Served" />
        </div>
      </section>

      {/* 3. Trusted By Logo Section */}
      <section className="py-16 bg-hebron-light/50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4 mb-6">
          <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
            Our Key Partnerships
          </span>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900">
            Trusted By Leading Brands
          </h2>
        </div>
        <LogoCarousel />
      </section>

      {/* 4. Industries We Serve (Cards) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Core Expertise
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Industries We Serve
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
            <p className="text-sm sm:text-base text-gray-500 leading-relaxed pt-2">
              Providing precision-engineered solutions across major sectors, custom-tailored to handle strict environmental and quality requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((ind, index) => (
              <div
                key={index}
                className="group relative h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col justify-end p-6 hover:-translate-y-2 transition-all duration-300"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${ind.bgImage})` }}
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent group-hover:via-hebron-primary/60 transition-all duration-500" />
                
                {/* Content */}
                <div className="relative z-10 text-white space-y-3">
                  <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl inline-block border border-white/20">
                    {React.cloneElement(ind.icon, { className: "w-6 h-6 text-white" })}
                  </div>
                  <h3 className="font-heading font-extrabold text-xl tracking-wide">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {ind.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Why Choose Hebron */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Text Left */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
                Why Choose Hebron
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900 leading-tight">
                Setting New Standards in Precision Production
              </h2>
              <div className="h-1 w-20 bg-hebron-primary rounded-full" />
              <p className="text-sm text-gray-600 leading-relaxed">
                Our Hosur manufacturing unit houses cutting-edge machinery managed by highly skilled technicians. We deliver high-reliability components that keep critical assembly systems running.
              </p>
              <div className="pt-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-heading font-extrabold text-sm uppercase tracking-wider text-hebron-primary hover:text-hebron-secondary group"
                >
                  Learn More About Us
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Cards Grid Right */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((w, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-hebron-primary/20 transition-all flex flex-col justify-between"
                >
                  <div className="p-3 bg-hebron-primary/10 text-hebron-primary rounded-xl inline-block w-fit mb-4">
                    {w.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-base text-gray-900">
                      {w.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      {w.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="relative py-24 bg-hebron-primary overflow-hidden">
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:30px_30px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight">
            Let's Build Something Exceptional Together
          </h2>
          <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
            Get in touch with our engineering team today for design consultation, tooling setup, or a production quotation.
          </p>
          <div className="pt-2">
            <Link
              to="/quote"
              className="inline-block px-10 py-4 bg-white text-hebron-primary hover:bg-gray-100 font-heading font-extrabold text-sm tracking-wider uppercase rounded-xl transition-all shadow-xl shadow-black/10 hover:-translate-y-0.5"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
