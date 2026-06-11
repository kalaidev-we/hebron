import React, { useState } from 'react';
import { ProductModal } from '../components/Modal';
import { Search, MessageSquare, ShieldAlert } from 'lucide-react';

export const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const categories = [
    'All',
    'Die Cast Components',
    'CNC Components',
    'Powder Coated Parts',
    'Automotive Assemblies',
    'Custom Components'
  ];

  const productsList = [
    {
      id: 'p1',
      name: 'High-Pressure Cast Alternator Housing',
      category: 'Die Cast Components',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=600',
      description: 'Engineered lightweight aluminum housing with integrated cooling fins. Designed for extreme under-hood thermal cycles.',
      material: 'Aluminum Alloy A380',
      specifications: ['Weight: 1.45 kg', 'Wall thickness: 2.5mm minimum', 'Pressure leak tested at 1.5 Bar']
    },
    {
      id: 'p2',
      name: 'VMC Machined Rotor Hub',
      category: 'CNC Components',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600',
      description: 'High-speed machined rotor hub with multi-drilled mating holes. Holds high-tolerance concentricity values.',
      material: 'Medium Carbon Steel EN8',
      specifications: ['Concentricity tolerance: 15 microns', 'Threaded holes: 6x M8', 'Surface roughness: Ra 0.8']
    },
    {
      id: 'p3',
      name: 'Electrostatic Coated Chassis Bracket',
      category: 'Powder Coated Parts',
      image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0bc?auto=format&fit=crop&q=80&w=600',
      description: 'Heavy gauge steel structural bracket with a salt-spray tested chemical conversion coat.',
      material: 'Structural Steel Q235',
      specifications: ['Coating thickness: 70-90 microns', 'Salt spray resistance: 500 hours minimum', 'Gloss: Semi-Gloss Black']
    },
    {
      id: 'p4',
      name: 'EV Motor Suspension Mount Linkage',
      category: 'Automotive Assemblies',
      image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=600',
      description: 'Pre-assembled structural support combining high-pressure casting, metal sleeve insertion, and rubber bushing assembly.',
      material: 'Multimaterial Assembly',
      specifications: ['Bushing press force: 12kN', 'Overall length: 320mm', 'Hardness: 65 Shore A']
    },
    {
      id: 'p5',
      name: 'Custom Heavy-Duty Gear Coupler',
      category: 'Custom Components',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600',
      description: 'Bespoke drive train coupling hub with internal splines, designed for industrial generator setups.',
      material: 'Alloy Steel 4140',
      specifications: ['Spline standard: ANSI B92.1', 'Hardness: 32-36 HRC', 'Dynamic balancing: G2.5 grade']
    },
    {
      id: 'p6',
      name: 'EV Battery Case Cover Plate',
      category: 'Die Cast Components',
      image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=600',
      description: 'Large format thin-wall aluminum die-cast cover plate. Designed with sealing gasket grooves for ingress protection.',
      material: 'Aluminum Alloy AlSi12',
      specifications: ['Ingress protection: IP67 compliant design', 'Weight: 2.1 kg', 'Flatness tolerance: 0.2mm']
    }
  ];

  const filteredProducts = productsList.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleInquiryRedirect = () => {
    const text = `Hello Hebron Automotive, I would like to request general product catalog and technical information.`;
    window.open(`https://wa.me/916381100663?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="relative">
      
      {/* Hero Banner */}
      <section 
        className="relative py-32 sm:py-40 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-hebron-primary/85 to-gray-950 mix-blend-multiply" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            Our Products
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Engineered for Performance. Built for Reliability.
          </p>
        </div>
      </section>

      {/* Product Filter & List Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6 mb-12 pb-8 border-b border-gray-100">
            {/* Category Pill Buttons */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start w-full lg:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-full font-heading font-bold text-xs uppercase tracking-wide transition-all ${
                    selectedCategory === cat
                      ? 'bg-hebron-primary text-white shadow-lg shadow-hebron-primary/10'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:max-w-xs shrink-0">
              <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm"
              />
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  {/* Image Div */}
                  <div className="h-56 bg-gray-100 relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-heading font-extrabold text-hebron-primary shadow-sm">
                      {p.category}
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-hebron-primary transition-colors">
                        {p.name}
                      </h3>
                      <p className="text-xs text-gray-500 leading-relaxed font-light line-clamp-3">
                        {p.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                        {p.material}
                      </span>
                      <button
                        onClick={() => handleProductClick(p)}
                        className="px-4 py-2 bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-bold text-xs uppercase tracking-wider rounded-lg transition-all"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-200/50 flex flex-col items-center justify-center space-y-3">
              <ShieldAlert className="w-10 h-10 text-gray-400" />
              <p className="font-heading font-bold text-gray-600">
                No products found matching your search.
              </p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                className="text-xs font-bold text-hebron-primary hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Product Inquiry CTA Section */}
          <div className="mt-24 p-8 sm:p-12 bg-hebron-light rounded-3xl border border-gray-200/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="font-heading font-black text-xl sm:text-2xl text-gray-900">
                Need a Custom Engineered Component?
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 font-light leading-relaxed max-w-xl">
                We manufacture client-specific components based on unique tolerances and blueprints. Speak directly with our product line engineers.
              </p>
            </div>
            <button
              onClick={handleInquiryRedirect}
              className="flex items-center gap-2 px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-heading font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-green-600/10 shrink-0"
            >
              <MessageSquare className="w-4 h-4" />
              Request Product Information
            </button>
          </div>

        </div>
      </section>

      {/* Product Details Modal */}
      <ProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
      />

    </div>
  );
};
