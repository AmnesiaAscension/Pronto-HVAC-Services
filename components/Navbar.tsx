
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm border-b border-slate-100">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center text-white font-bold text-xl">P</div>
          <span className="font-extrabold text-xl tracking-tight text-blue-900 hidden sm:block">
            {BUSINESS_INFO.name}
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-4">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest">Available 24/7</span>
            <span className="text-lg font-bold text-slate-800">{BUSINESS_INFO.phone}</span>
          </div>
          <a 
            href={`tel:${BUSINESS_INFO.phoneRaw}`}
            className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 px-6 rounded-full transition-colors flex items-center gap-2"
          >
            <span className="sm:hidden">Call Now</span>
            <span className="hidden sm:inline">Click to Call</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
