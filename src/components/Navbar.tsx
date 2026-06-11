import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Shield, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Internship', path: '/internship' },
    { name: 'Careers', path: '/careers' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-gray-100'
          : 'bg-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className={`p-2 rounded-lg transition-colors duration-300 ${
              scrolled ? 'bg-hebron-primary text-white' : 'bg-white text-hebron-primary'
            }`}>
              <Shield className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <span className={`font-heading font-extrabold text-lg sm:text-xl tracking-wider block leading-none ${
                scrolled ? 'text-hebron-primary' : 'text-white'
              }`}>
                HEBRON
              </span>
              <span className={`text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] block mt-0.5 ${
                scrolled ? 'text-gray-500' : 'text-gray-200'
              }`}>
                Automotive Products
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-semibold text-sm tracking-wide transition-colors duration-250 relative py-2 ${
                      scrolled
                        ? isActive
                          ? 'text-hebron-primary'
                          : 'text-gray-700 hover:text-hebron-primary'
                        : isActive
                          ? 'text-white border-b-2 border-white'
                          : 'text-gray-200 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {scrolled && isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-hebron-primary"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>
            
            {/* Get a Quote Button */}
            <Link
              to="/quote"
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-heading font-bold text-sm tracking-wider uppercase transition-all duration-300 ${
                scrolled
                  ? 'bg-hebron-primary text-white hover:bg-hebron-secondary shadow-lg shadow-hebron-primary/20 hover:shadow-hebron-primary/30 hover:-translate-y-0.5'
                  : 'bg-white text-hebron-primary hover:bg-gray-100 hover:-translate-y-0.5'
              }`}
            >
              <PhoneCall className="w-4 h-4" />
              Get a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-800 hover:bg-gray-100'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-xl py-6 px-4 flex flex-col gap-4 text-gray-800"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`py-2.5 px-4 rounded-xl font-bold tracking-wide transition-all ${
                    isActive
                      ? 'bg-hebron-primary/10 text-hebron-primary'
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            <Link
              to="/quote"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 py-3 rounded-xl bg-hebron-primary text-white font-heading font-extrabold tracking-wider uppercase shadow-lg shadow-hebron-primary/10 hover:bg-hebron-secondary"
            >
              <PhoneCall className="w-4 h-4" />
              Get a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
