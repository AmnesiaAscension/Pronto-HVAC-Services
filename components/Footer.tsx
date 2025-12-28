
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-32">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h4 className="text-white font-bold text-xl mb-6">{BUSINESS_INFO.name}</h4>
            <p className="mb-6 leading-relaxed">
              Proudly serving Houston with rapid, reliable AC and heating services. Your comfort is our priority, day or night.
            </p>
            <div className="flex text-yellow-500 text-lg mb-2">★★★★★</div>
            <p className="text-xs uppercase font-bold tracking-widest text-slate-500">Google Verified Provider</p>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-500">📍</span>
                <span>{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500">📞</span>
                <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-white font-bold hover:text-blue-400">
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-500">🕒</span>
                <span>{BUSINESS_INFO.hours}</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Service Area</h4>
            <p className="mb-4">We dispatch to all areas in and around:</p>
            <div className="flex flex-wrap gap-2">
              {['Houston', 'Sugar Land', 'Bellaire', 'Missouri City', 'Pearland', 'Katy'].map(city => (
                <span key={city} className="bg-slate-900 px-3 py-1 rounded text-xs border border-slate-800">{city}</span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
