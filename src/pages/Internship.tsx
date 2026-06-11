import React, { useState } from 'react';
import { BookOpen, Award, Users, Shield, GraduationCap, ChevronRight, Send, UploadCloud } from 'lucide-react';

export const Internship: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    collegeName: '',
    department: '',
    yearOfStudy: '3rd Year',
    areaOfInterest: 'Mechanical Engineering',
  });

  const programs = [
    {
      title: 'Mechanical Engineering',
      description: 'Work with engineering teams on custom tooling setup, component drawings, and stress tolerance analysis.',
      topics: ['CAD/CAM tooling', 'Geometric Dimensioning & Tolerancing (GD&T)', 'Fixture Design']
    },
    {
      title: 'Automobile Engineering',
      description: 'Gain hands-on knowledge in the design and production cycles of electric and internal combustion vehicle components.',
      topics: ['EV battery enclosures', 'Motor suspension mounts', 'Chassis assembly links']
    },
    {
      title: 'Production Engineering',
      description: 'Learn factory floor planning, injection cycle control in die casting, and automated chemical line setup.',
      topics: ['Die Casting cycle optimization', 'CNC program editing', 'Chemical pre-treatment processes']
    },
    {
      title: 'Industrial Engineering',
      description: 'Analyze time-and-motion, optimize supply logistics, and study the practical implementation of 5S and Lean principles.',
      topics: ['Plant floor layout design', 'Lean production methods', 'Inventory cycle tracking']
    },
    {
      title: 'Quality Control',
      description: 'Master measuring tools, non-destructive materials testing, and ISO audit documentation standards.',
      topics: ['Verniers & CMM operation', 'Surface finish roughness tests', 'ISO 9001 compliance logs']
    }
  ];

  const benefits = [
    {
      title: 'Industry Exposure',
      desc: 'Understand how a large-scale automotive manufacturing plant operates day-to-day.',
      icon: <Users className="w-5 h-5" />
    },
    {
      title: 'Live Projects',
      desc: 'Get assigned to active manufacturing batches supplying major vehicle makers.',
      icon: <BookOpen className="w-5 h-5" />
    },
    {
      title: 'Factory Training',
      desc: 'Operate precision instruments and study CNC/Casting machines under safety protocols.',
      icon: <Shield className="w-5 h-5" />
    },
    {
      title: 'Mentorship',
      desc: 'Work side-by-side with veteran production directors and quality heads.',
      icon: <GraduationCap className="w-5 h-5" />
    },
    {
      title: 'Internship Certificate',
      desc: 'Earn a certified validation of your skills and industrial training hours upon completion.',
      icon: <Award className="w-5 h-5" />
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Hebron Automotive, I would like to apply for an internship.

*Applicant Details:*
Name: ${formData.fullName}
Phone: ${formData.phone}
Email: ${formData.email}
College: ${formData.collegeName}
Department: ${formData.department}
Year of Study: ${formData.yearOfStudy}
Area of Interest: ${formData.areaOfInterest}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/916381100663?text=${encodedText}`, '_blank');
  };

  return (
    <div className="relative">
      
      {/* Hero Banner */}
      <section 
        className="relative py-32 sm:py-40 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-hebron-primary/85 to-gray-950 mix-blend-multiply" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            Internship Opportunities
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Kickstart your engineering career. Learn from real manufacturing projects on our production floor.
          </p>
        </div>
      </section>

      {/* Internship Programs Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Choose Your Domain
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Available Internship Programs
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((prog, idx) => (
              <div 
                key={idx}
                className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div className="space-y-4">
                  <h3 className="font-heading font-extrabold text-xl text-gray-900">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    {prog.description}
                  </p>
                  <hr className="border-gray-200/60" />
                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-2">
                      Core Learning Modules
                    </h4>
                    <ul className="space-y-1.5">
                      {prog.topics.map((t, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-700">
                          <ChevronRight className="w-3.5 h-3.5 text-hebron-primary shrink-0" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Program Benefits Section */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Why Join Us
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Key Internship Benefits
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {benefits.map((b, idx) => (
              <div 
                key={idx}
                className="p-6 bg-white rounded-2xl border border-gray-200/60 shadow-sm text-center flex flex-col items-center justify-between space-y-4 hover:shadow-md transition-all"
              >
                <div className="p-3 bg-hebron-primary/10 text-hebron-primary rounded-xl">
                  {b.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-sm text-gray-900">
                    {b.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Application Form Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Apply Now
            </span>
            <h2 className="font-heading font-black text-3xl text-gray-900">
              Internship Application Form
            </h2>
            <div className="h-1 w-16 bg-hebron-primary mx-auto rounded-full" />
            <p className="text-xs text-gray-500 font-light">
              Submit your academic details to get registered. Form submission redirects directly to our HR team on WhatsApp.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 sm:p-10 bg-gray-50 rounded-3xl border border-gray-150 shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                  placeholder="John Doe"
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
              <div className="space-y-2 col-span-1 sm:col-span-2">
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
                  placeholder="john.doe@college.edu"
                />
              </div>

              {/* College Name */}
              <div className="space-y-2 col-span-1 sm:col-span-2">
                <label htmlFor="collegeName" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  College / University Name
                </label>
                <input
                  type="text"
                  id="collegeName"
                  name="collegeName"
                  required
                  value={formData.collegeName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                  placeholder="Engineering College Name"
                />
              </div>

              {/* Department */}
              <div className="space-y-2">
                <label htmlFor="department" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Department
                </label>
                <input
                  type="text"
                  id="department"
                  name="department"
                  required
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                  placeholder="Mechanical, Automobile, etc."
                />
              </div>

              {/* Year of Study */}
              <div className="space-y-2">
                <label htmlFor="yearOfStudy" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Year of Study
                </label>
                <select
                  id="yearOfStudy"
                  name="yearOfStudy"
                  value={formData.yearOfStudy}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>

              {/* Area of Interest */}
              <div className="space-y-2 col-span-1 sm:col-span-2">
                <label htmlFor="areaOfInterest" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Preferred Program / Area of Interest
                </label>
                <select
                  id="areaOfInterest"
                  name="areaOfInterest"
                  value={formData.areaOfInterest}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                >
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Automobile Engineering">Automobile Engineering</option>
                  <option value="Production Engineering">Production Engineering</option>
                  <option value="Industrial Engineering">Industrial Engineering</option>
                  <option value="Quality Control">Quality Control</option>
                </select>
              </div>

              {/* Mock Resume Upload UI (Frontend only) */}
              <div className="space-y-2 col-span-1 sm:col-span-2">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Resume / CV Upload (Optional)
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 bg-white hover:border-hebron-primary/40 transition-colors flex flex-col items-center justify-center text-center cursor-pointer">
                  <UploadCloud className="w-8 h-8 text-gray-400 mb-2" />
                  <span className="text-xs font-bold text-gray-600">Click to upload or drag & drop</span>
                  <span className="text-[10px] text-gray-400 mt-1">PDF, DOCX, or Image (Max 5MB)</span>
                  <input type="file" className="hidden" accept=".pdf,.docx,.jpg,.png" />
                </div>
              </div>

            </div>

            <button
              type="submit"
              className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-extrabold tracking-wider uppercase transition-all shadow-lg shadow-hebron-primary/10 hover:shadow-hebron-primary/20"
            >
              <Send className="w-4 h-4" />
              Apply via WhatsApp
            </button>
          </form>

        </div>
      </section>

    </div>
  );
};
