import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8 border-t-4 border-hebron-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-hebron-primary text-white">
                <Shield className="w-6 h-6 stroke-[2]" />
              </div>
              <div>
                <span className="font-heading font-extrabold text-xl tracking-wider text-white block leading-none">
                  HEBRON
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 block mt-0.5">
                  Automotive Products
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed">
              Leading manufacturer of high-precision die-cast, CNC machined, powder-coated, and custom assemblies for automotive and engineering sectors.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-gray-800 hover:bg-hebron-primary hover:text-white rounded-lg transition-all" aria-label="LinkedIn">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-hebron-primary hover:text-white rounded-lg transition-all" aria-label="Facebook">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="p-2 bg-gray-800 hover:bg-hebron-primary hover:text-white rounded-lg transition-all" aria-label="Twitter">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>


          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-white text-base tracking-wider uppercase mb-6 pb-2 border-b border-gray-800 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white hover:translate-x-1 transition-all inline-block">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white hover:translate-x-1 transition-all inline-block">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white hover:translate-x-1 transition-all inline-block">Services</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white hover:translate-x-1 transition-all inline-block">Products</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white hover:translate-x-1 transition-all inline-block">Gallery</Link>
              </li>
              <li>
                <Link to="/internship" className="hover:text-white hover:translate-x-1 transition-all inline-block">Internship</Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white hover:translate-x-1 transition-all inline-block">Careers</Link>
              </li>
              <li>
                <Link to="/quote" className="hover:text-white hover:translate-x-1 transition-all inline-block text-hebron-secondary font-bold">Request a Quote</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Address */}
          <div>
            <h3 className="font-heading font-bold text-white text-base tracking-wider uppercase mb-6 pb-2 border-b border-gray-800 inline-block">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-hebron-secondary shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  <strong>Hebron Automotive Products Pvt Ltd</strong><br />
                  No. 3/250, Bharathiyar Nagar,<br />
                  Avalapalli Road,<br />
                  Hosur – 635109,<br />
                  Krishnagiri District,<br />
                  Tamil Nadu, India
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-4 h-4 text-hebron-secondary shrink-0" />
                <a href="tel:+916381100663" className="hover:text-white transition-all">+91 63811 00663</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-4 h-4 text-hebron-secondary shrink-0" />
                <a href="mailto:hebronautomotive@gmail.com" className="hover:text-white transition-all">hebronautomotive@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Location Map */}
          <div>
            <h3 className="font-heading font-bold text-white text-base tracking-wider uppercase mb-6 pb-2 border-b border-gray-800 inline-block">
              Our Location
            </h3>
            <div className="w-full h-44 rounded-xl overflow-hidden shadow-lg border border-gray-800">
              <iframe
                title="Hebron Automotive Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3893.634691456108!2d77.818451!3d12.606346!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae713f00000001%3A0xe6bf446d3eb740fa!2sAvalapalli%20Rd%2C%20Hosur%2C%20Tamil%20Nadu%20635109!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-hebron-primary" />
            <span>ISO 9001:2015 Certified Manufacturing Facility</span>
          </div>
          <p className="text-center md:text-right">
            &copy; {new Date().getFullYear()} Hebron Automotive Products Pvt Ltd. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
