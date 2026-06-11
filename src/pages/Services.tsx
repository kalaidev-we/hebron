import React from 'react';
import { 
  Cpu, 
  Layers, 
  Paintbrush, 
  Boxes, 
  ClipboardCheck, 
  Sparkles, 
  Check, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  const services = [
    {
      title: 'Precision Die Casting',
      icon: <Layers className="w-6 h-6" />,
      description: 'High-pressure aluminum die casting producing complex, thin-walled, high-durability components.',
      applications: ['Engine brackets', 'Motor casings', 'Thermal heat sinks', 'Gearboxes'],
      benefits: ['High dimensional accuracy', 'Excellent surface finish', 'Mass production efficiency']
    },
    {
      title: 'CNC Machining',
      icon: <Cpu className="w-6 h-6" />,
      description: 'High-speed multi-axis vertical machining centers (VMC) providing precision subtractive fabrication.',
      applications: ['Custom tooling', 'Sensor housings', 'Toleranced shafts', 'Connecting links'],
      benefits: ['Micron-level tolerances', 'Complex structural designs', 'High repeatability']
    },
    {
      title: 'Powder Coating',
      icon: <Paintbrush className="w-6 h-6" />,
      description: 'Automated chemical pre-treatment and electrostatic powder painting for robust corrosion resistance.',
      applications: ['Exterior chassis parts', 'Automotive frames', 'Outdoor equipment guards'],
      benefits: ['Corrosion protection', 'Vibrant UV-resistant finishes', 'Uniform paint thickness']
    },
    {
      title: 'Product Assembly',
      icon: <Boxes className="w-6 h-6" />,
      description: 'Integration of cast, machined, and standard hardware parts into ready-to-install functional assemblies.',
      applications: ['Sub-assembly systems', 'Control linkages', 'Pedal boxes', 'Wiper systems'],
      benefits: ['Reduced client logistics', 'Complete component compatibility', 'Saves assembly line time']
    },
    {
      title: 'Quality Inspection',
      icon: <ClipboardCheck className="w-6 h-6" />,
      description: 'Rigorous dimensional inspection, surface testing, and raw material chemical validation.',
      applications: ['Tooling verification', 'Production batch approval', 'Material testing'],
      benefits: ['Zero-defect shipments', 'Full documentation & traceability', 'High client satisfaction']
    },
    {
      title: 'Component Finishing',
      icon: <Sparkles className="w-6 h-6" />,
      description: 'Premium secondary operations including shot blasting, deburring, polishing, and sand blasting.',
      applications: ['Aesthetic castings', 'Internal gear bodies', 'Threaded fittings'],
      benefits: ['Smooth edge profiling', 'Removes flash/burrs', 'Ready for immediate painting']
    }
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Requirement',
      desc: 'Design files (2D/3D CAD drawings), tolerances, and material specifications are submitted for review.'
    },
    {
      step: '02',
      title: 'Design Review',
      desc: 'Tooling design analysis (DFM) is executed to optimize the component for cost, flow, and casting durability.'
    },
    {
      step: '03',
      title: 'Manufacturing',
      desc: 'Die-cast molding, CNC machining, secondary polishing, and chemical powder coating are executed.'
    },
    {
      step: '04',
      title: 'Quality Check',
      desc: 'Strict dimensional inspection via Verniers/CMM and mechanical stress tests are performed on batch samples.'
    },
    {
      step: '05',
      title: 'Delivery',
      desc: 'Premium packaging protects critical surfaces and products are shipped to your assembly plant.'
    }
  ];

  return (
    <div className="relative">
      
      {/* Hero Banner */}
      <section 
        className="relative py-32 sm:py-40 bg-cover bg-center text-white"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950 via-hebron-primary/85 to-gray-950 mix-blend-multiply" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center space-y-4">
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase">
            Manufacturing Services
          </h1>
          <p className="text-base sm:text-lg max-w-2xl mx-auto text-gray-300 font-light">
            Complete Engineering & Manufacturing Solutions under one roof.
          </p>
        </div>
      </section>

      {/* 1. Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Our Capabilities
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              End-to-End Manufacturing Solutions
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((ser, index) => (
              <div 
                key={index}
                className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col justify-between hover:shadow-lg hover:border-hebron-primary/15 transition-all duration-350"
              >
                <div>
                  {/* Icon Header */}
                  <div className="p-4 bg-hebron-primary/10 text-hebron-primary rounded-2xl w-fit mb-6">
                    {ser.icon}
                  </div>
                  
                  <h3 className="font-heading font-extrabold text-xl text-gray-900 mb-3">
                    {ser.title}
                  </h3>
                  
                  <p className="text-xs text-gray-500 leading-relaxed font-light mb-6">
                    {ser.description}
                  </p>

                  <hr className="border-gray-200/60 mb-6" />

                  {/* Applications list */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider font-heading font-bold text-gray-400 mb-2">
                        Common Applications
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {ser.applications.map((app, i) => (
                          <span key={i} className="text-[10px] font-semibold bg-gray-200/50 text-gray-700 px-2.5 py-1 rounded-md">
                            {app}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Benefits list */}
                    <div>
                      <h4 className="text-[10px] uppercase tracking-wider font-heading font-bold text-gray-400 mb-2">
                        Key Benefits
                      </h4>
                      <ul className="space-y-1.5">
                        {ser.benefits.map((ben, i) => (
                          <li key={i} className="flex items-center gap-2 text-xs text-gray-600 font-light">
                            <Check className="w-3.5 h-3.5 text-hebron-primary shrink-0" />
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Process Workflow */}
      <section className="py-24 bg-hebron-light border-y border-gray-200/40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] font-heading font-extrabold text-hebron-primary">
              Our Methodology
            </span>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-gray-900">
              The Production Process Workflow
            </h2>
            <div className="h-1 w-20 bg-hebron-primary mx-auto rounded-full" />
          </div>

          {/* Workflow Steps layout */}
          <div className="relative">
            {/* Horizontal Connection Line */}
            <div className="hidden lg:block absolute top-14 left-16 right-16 h-0.5 bg-gray-200" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
              {workflowSteps.map((step, idx) => (
                <div key={idx} className="flex flex-col items-center text-center space-y-4">
                  {/* Step bubble */}
                  <div className="relative flex items-center justify-center w-24 h-24 rounded-full bg-white border-2 border-gray-200 shadow-md group-hover:border-hebron-primary transition-all">
                    <div className="absolute inset-2 rounded-full bg-hebron-primary/5 flex items-center justify-center font-heading font-black text-2xl text-hebron-primary">
                      {step.step}
                    </div>
                  </div>

                  <div className="space-y-2 max-w-xs">
                    <h3 className="font-heading font-extrabold text-lg text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed font-light">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 3. Quote CTA banner */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="p-3 bg-hebron-primary/10 text-hebron-primary rounded-full inline-block">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-heading font-black text-2xl sm:text-3xl text-gray-900">
            Ready to Start Your Project?
          </h2>
          <p className="text-sm text-gray-500 max-w-2xl mx-auto font-light leading-relaxed">
            Get professional mechanical consulting and production estimation from Hebron. Our Hosur plant is geared to bring your component design to mass production with speed.
          </p>
          <div className="pt-2">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-hebron-primary hover:bg-hebron-secondary text-white font-heading font-extrabold text-sm tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-hebron-primary/10 hover:-translate-y-0.5"
            >
              Get a Free Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
