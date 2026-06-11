import React, { useState } from 'react';
import { Briefcase, Heart, GraduationCap, ShieldAlert, Award, Compass, Send } from 'lucide-react';

export const Careers: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    position: 'CNC Operator',
    experience: '1-2 Years',
    message: '',
  });

  const jobs = [
    {
      title: 'CNC Operator',
      experience: '2-5 Years',
      qualification: 'Diploma in Mechanical Eng. / ITI Machinist',
      description: 'Setup and operate vertical machining centers (VMC). Read 2D engineering drawings, write offset adjustments, and perform dimensional checks using calipers.',
      duties: ['Verify offset inputs', 'Run production batches', 'Keep work cells compliant with 5S']
    },
    {
      title: 'Production Engineer',
      experience: '3-6 Years',
      qualification: 'B.E. / B.Tech in Mechanical or Production Eng.',
      description: 'Supervise daily shift production targets for high-pressure die casting and assembly lines. Troubleshoot shop floor flow bottlenecks and minimize cycle delays.',
      duties: ['Manage team shift assignments', 'Coordinate tool setup intervals', 'Monitor scrap rate controls']
    },
    {
      title: 'Quality Engineer',
      experience: '2-4 Years',
      qualification: 'Diploma / B.E. in Mechanical Engineering',
      description: 'Perform batch quality inspections using Coordinate Measuring Machines (CMM) and profile projectors. Log QA sheets and file customer compliance approvals.',
      duties: ['Run dimension tests', 'Log non-conformance reports', 'Conduct raw material hardness tests']
    },
    {
      title: 'Machine Operator',
      experience: '1-3 Years',
      qualification: 'ITI Machinist / Fitters / Turner',
      description: 'Operate automated powder coating lines and helper casting machines. Load metal parts, control conveyor speed ovens, and perform visually-guided inspections.',
      duties: ['Monitor conveyor line speed', 'Execute visual inspections', 'Maintain safety gear compliance']
    },
    {
      title: 'Assembly Technician',
      experience: '1-3 Years',
      qualification: 'ITI Fitter / Diploma (Mechanical)',
      description: 'Perform mechanical sub-assemblies of structural links, pedal boxes, and bushing insertions using press tooling and hand torque tools.',
      duties: ['Verify assembly torque values', 'Pack finished assemblies', 'Execute pneumatic leak checks']
    }
  ];

  const benefits = [
    {
      title: 'Career Growth',
      desc: 'Regular skill reviews and pathway progressions to transition operators into shift supervisors.',
      icon: <Compass className="w-6 h-6 text-hebron-primary" />
    },
    {
      title: 'Training Programs',
      desc: 'Hands-on instruction on multi-axis CNC machines and casting safety protocols from industry experts.',
      icon: <GraduationCap className="w-6 h-6 text-hebron-primary" />
    },
    {
      title: 'Safe Work Environment',
      desc: 'Strict plant safety audits, personal protective equipment (PPE) enforcement, and medical checkups.',
      icon: <ShieldAlert className="w-6 h-6 text-hebron-primary" />
    },
    {
      title: 'Team Culture',
      desc: 'Collaborative, inclusive culture emphasizing shared accountability, growth, and team milestones.',
      icon: <Heart className="w-6 h-6 text-hebron-primary" />
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const text = `Hello Hebron Automotive, I would like to apply for a job position.

*Applicant Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Position Applied For: ${formData.position}
Experience: ${formData.experience}
Message: ${formData.message}`;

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
            Join Our Team
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Build Your Career with Hebron Automotive. Grow your skills in a high-tech manufacturing plant.
          </p>
        </div>
      </section>

      {/* Current Openings Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary flex items-center justify-center gap-1.5">
              <Briefcase className="w-4 h-4" />
              Careers
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Current Job Openings
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="space-y-8 max-w-4xl mx-auto">
            {jobs.map((job, idx) => (
              <div 
                key={idx}
                className="p-6 sm:p-8 bg-gray-50 rounded-3xl border border-gray-150 shadow-sm flex flex-col md:flex-row justify-between gap-6 hover:shadow-md hover:border-hebron-primary/20 transition-all duration-300"
              >
                {/* Details side */}
                <div className="space-y-4 flex-1">
                  <div className="space-y-1.5">
                    <h3 className="font-heading font-extrabold text-xl text-gray-900">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-2 text-xs font-semibold text-gray-500">
                      <span className="bg-gray-200/50 px-3 py-1 rounded-md text-gray-700">
                        Experience: {job.experience}
                      </span>
                      <span className="bg-gray-200/50 px-3 py-1 rounded-md text-gray-700">
                        Qual: {job.qualification}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-light">
                    {job.description}
                  </p>

                  <div>
                    <h4 className="text-[10px] uppercase font-bold tracking-wider text-gray-400 mb-1.5">
                      Key Responsibilities
                    </h4>
                    <ul className="list-disc pl-4 text-xs text-gray-600 font-light space-y-1">
                      {job.duties.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Apply button side */}
                <div className="flex md:flex-col justify-end shrink-0 pt-4 md:pt-0">
                  <a
                    href="#apply-form"
                    onClick={() => setFormData(prev => ({ ...prev, position: job.title }))}
                    className="px-6 py-2.5 bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all text-center w-full md:w-auto"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Employee Benefits Section */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary flex items-center justify-center gap-1.5">
              <Award className="w-4 h-4" />
              Workplace
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              Employee Benefits & Culture
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, idx) => (
              <div 
                key={idx}
                className="p-6 bg-white rounded-2xl border border-gray-200/60 shadow-sm flex flex-col justify-between space-y-4 hover:shadow-md transition-all"
              >
                <div className="p-3 bg-hebron-primary/10 rounded-xl w-fit">
                  {b.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-base text-gray-900">
                    {b.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply-form" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Join Us
            </span>
            <h2 className="font-heading font-black text-3xl text-gray-900">
              Job Application Form
            </h2>
            <div className="h-1 w-16 bg-hebron-primary mx-auto rounded-full" />
            <p className="text-xs text-gray-500 font-light">
              Submit your professional credentials. Submitting the form opens a pre-formatted WhatsApp chat with our hiring coordinators.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8 sm:p-10 bg-gray-50 rounded-3xl border border-gray-150 shadow-sm space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                  placeholder="Your Name"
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
                  placeholder="your.email@domain.com"
                />
              </div>

              {/* Position Applying For */}
              <div className="space-y-2">
                <label htmlFor="position" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Position Applying For
                </label>
                <select
                  id="position"
                  name="position"
                  value={formData.position}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                >
                  <option value="CNC Operator">CNC Operator</option>
                  <option value="Production Engineer">Production Engineer</option>
                  <option value="Quality Engineer">Quality Engineer</option>
                  <option value="Machine Operator">Machine Operator</option>
                  <option value="Assembly Technician">Assembly Technician</option>
                </select>
              </div>

              {/* Years of Experience */}
              <div className="space-y-2">
                <label htmlFor="experience" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Years of Experience
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                >
                  <option value="Entry Level (Fresher)">Entry Level (Fresher)</option>
                  <option value="1-2 Years">1-2 Years</option>
                  <option value="2-5 Years">2-5 Years</option>
                  <option value="5+ Years">5+ Years</option>
                </select>
              </div>

              {/* Cover Message */}
              <div className="space-y-2 col-span-1 sm:col-span-2">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-600 block">
                  Short Message / Cover Note
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-hebron-primary/40 focus:border-hebron-primary text-sm bg-white"
                  placeholder="Briefly state your qualifications and training background..."
                />
              </div>

            </div>

            <button
              type="submit"
              className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-extrabold tracking-wider uppercase transition-all shadow-lg shadow-hebron-primary/10 hover:shadow-hebron-primary/20"
            >
              <Send className="w-4 h-4" />
              Submit Application via WhatsApp
            </button>
          </form>

        </div>
      </section>

    </div>
  );
};
