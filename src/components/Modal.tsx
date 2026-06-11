import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageSquare, ShieldCheck, CheckCircle } from 'lucide-react';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    image: string;
    category: string;
    description: string;
    specifications?: string[];
    material?: string;
  } | null;
}

export const ProductModal: React.FC<ProductModalProps> = ({ isOpen, onClose, product }) => {
  if (!product) return null;

  const handleWhatsAppRedirect = () => {
    const text = `Hello Hebron Automotive, I am interested in inquiring about your product:\n\n*Product Name:* ${product.name}\n*Category:* ${product.category}\n*Description:* ${product.description}`;
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/916381100663?text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-gray-950/80 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative bg-white w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl z-10 border border-gray-100 flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Image Side */}
            <div className="w-full md:w-1/2 h-64 md:h-auto bg-gray-100 relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-hebron-primary text-white font-heading font-extrabold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full">
                {product.category}
              </div>
            </div>

            {/* Info Side */}
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-4">
                <h3 className="font-heading font-extrabold text-2xl text-gray-900 leading-tight">
                  {product.name}
                </h3>
                
                {product.material && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100 rounded-lg text-xs font-semibold text-gray-600">
                    <ShieldCheck className="w-4 h-4 text-hebron-primary" />
                    Material: {product.material}
                  </div>
                )}

                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>

                {product.specifications && product.specifications.length > 0 && (
                  <div className="pt-2">
                    <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-gray-400 mb-2">
                      Key Specifications
                    </h4>
                    <ul className="space-y-2">
                      {product.specifications.map((spec, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                          <CheckCircle className="w-4 h-4 text-hebron-primary shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-gray-100 mt-6">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-green-600 hover:bg-green-700 text-white font-heading font-extrabold tracking-wider uppercase transition-all shadow-lg shadow-green-600/10 hover:shadow-green-600/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  Inquire via WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string | null;
  imageTitle?: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ isOpen, onClose, imageSrc, imageTitle }) => {
  if (!imageSrc) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/95 backdrop-blur-md">
          {/* Close Backdrop Click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-zoom-out"
          />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-all z-20"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Lightbox Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative max-w-4xl max-h-[85vh] z-10 flex flex-col items-center"
          >
            <img
              src={imageSrc}
              alt={imageTitle || 'Enlarged Preview'}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            {imageTitle && (
              <div className="mt-4 text-center">
                <p className="font-heading font-semibold text-white text-base tracking-wide">
                  {imageTitle}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
