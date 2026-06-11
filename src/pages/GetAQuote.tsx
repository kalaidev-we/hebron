import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';

export const GetAQuote: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    companyName: '',
    phone: '',
    email: '',
    requirement: 'Die Cast Components',
    quantity: '',
    material: '',
    projectDetails: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Hebron Automotive,

I would like a quotation.

Name: ${formData.name}
Company: ${formData.companyName}
Phone: ${formData.phone}
Email: ${formData.email}
Requirement: ${formData.requirement}
Quantity: ${formData.quantity}
Material: ${formData.material}
Project Details: ${formData.projectDetails}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/916381100663?text=${encodedText}`, '_blank');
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
            Request a Quote
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Let's Discuss Your Requirements. Receive a customized estimation from our engineering team.
          </p>
        </div>
      </section>

      {/* Form and Contact Info Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Info Side (Left) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
                  Engineering Quote
                </span>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900 leading-tight">
                  Partner with Hebron for Precision Machining
                </h2>
                <div className="h-1 w-16 bg-hebron-primary rounded-full" />
                <p className="text-sm text-gray-500 leading-relaxed font-light">
                  Submit your detailed CAD layouts and batch quantity expectations. Our production team will analyze the tool flow and respond with a complete turnaround timeline.
                </p>
              </div>

              {/* Direct Info */}
              <div className="p-6 bg-gray-50 rounded-2xl border border-gray-150 space-y-4">
                <h3 className="font-heading font-bold text-base text-gray-900">
                  Direct Contact Info
                </h3>
                <ul className="space-y-4 text-xs">
                  <li className="flex gap-3 items-start">
                    <MapPin className="w-5 h-5 text-hebron-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed text-gray-600">
                      <strong>Hebron Automotive Products Pvt Ltd</strong><br />
                      No. 3/250, Bharathiyar Nagar, Avalapalli Road,<br />
                      Hosur – 635109, Krishnagiri District,<br />
                      Tamil Nadu, India
                    </span>
                  </li>
                  <li className="flex gap-3 items-center">
                    <Phone className="w-4 h-4 text-hebron-primary shrink-0" />
                    <a href="tel:+916381100663" className="hover:underline text-gray-600">+91 63811 00663</a>
                  </li>
                  <li className="flex gap-3 items-center">
                    <Mail className="w-4 h-4 text-hebron-primary shrink-0" />
                    <a href="mailto:hebronautomotive@gmail.com" className="hover:underline text-gray-600">hebronautomotive@gmail.com</a>
                  </li>
                </ul>
              </div>

              {/* Safety/ISO assurance */}
              <div className="flex gap-4 items-start p-4 border border-green-200 bg-green-50/50 rounded-2xl">
                <ShieldCheck className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-heading font-bold text-xs text-green-900">
                    Non-Disclosure & Confidentiality
                  </h4>
                  <p className="text-[10px] text-green-700 leading-relaxed">
                    Your drawings, 3D files, and proprietary component specifications are handled with strict safety. We sign NDAs before production review.
                  </p>
                </div>
              </div>

            </div>

            {/* Form Side (Right) */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 bg-gray-50 rounded-3xl border border-gray-150 shadow-sm space-y-6">
                <h3 className="font-heading font-black text-xl text-gray-900 pb-3 border-b border-gray-200/60">
                  Request For Quotation (RFQ)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Company Name */}
                  <div className="space-y-2">
                    <label htmlFor="companyName" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      required
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="Company Pvt Ltd"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="name@company.com"
                    />
                  </div>

                  {/* Product Requirement Type */}
                  <div className="space-y-2">
                    <label htmlFor="requirement" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Requirement Type
                    </label>
                    <select
                      id="requirement"
                      name="requirement"
                      value={formData.requirement}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                    >
                      <option value="Die Cast Components">Die Cast Components</option>
                      <option value="CNC Components">CNC Components</option>
                      <option value="Powder Coated Parts">Powder Coated Parts</option>
                      <option value="Automotive Assemblies">Automotive Assemblies</option>
                      <option value="Custom Components">Custom Components</option>
                    </select>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <label htmlFor="quantity" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Expected Batch Quantity
                    </label>
                    <input
                      type="text"
                      id="quantity"
                      name="quantity"
                      required
                      value={formData.quantity}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="e.g. 5,000 units / month"
                    />
                  </div>

                  {/* Material Type */}
                  <div className="space-y-2 col-span-1 sm:col-span-2">
                    <label htmlFor="material" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Material Specification
                    </label>
                    <input
                      type="text"
                      id="material"
                      name="material"
                      required
                      value={formData.material}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="e.g. Aluminum A380 / EN8 Carbon Steel / Mild Steel"
                    />
                  </div>

                  {/* Project Details */}
                  <div className="space-y-2 col-span-1 sm:col-span-2">
                    <label htmlFor="projectDetails" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                      Project Details & Tolerances
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      required
                      rows={5}
                      value={formData.projectDetails}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                      placeholder="Provide dimensional tolerances, finish requirements, or assembly instructions..."
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-extrabold tracking-wider uppercase transition-all shadow-lg shadow-hebron-primary/10 hover:shadow-hebron-primary/20"
                >
                  <MessageSquare className="w-4 h-4" />
                  Submit RFQ via WhatsApp
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
