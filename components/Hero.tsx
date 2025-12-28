
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-slate-900 py-16 md:py-32 overflow-hidden">
      {/* Background Image Placeholder with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=80&w=2000" 
          alt="HVAC Technician working" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-orange-600 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-6 animate-pulse-custom">
            🚨 Emergency Service Available 24/7
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-6">
            Houston's Fastest <br/>
            <span className="text-orange-500">24/7 AC Repair</span> Specialist
          </h1>
          <p className="text-xl text-slate-200 mb-10 leading-relaxed max-w-xl">
            Don't get stuck in the Texas heat. Pronto HVAC Services provides immediate, professional cooling restoration in Houston, TX. 
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-orange-500 hover:bg-orange-600 text-white text-center font-black text-2xl py-5 px-10 rounded-xl shadow-2xl transition-all transform hover:scale-105 active:scale-95 flex flex-col items-center"
            >
              <span>CALL (832) 748-1946</span>
              <span className="text-sm font-normal opacity-90 mt-1">Average response: Under 2 Hours</span>
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-2">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://picsum.photos/seed/${i}/64`} className="w-10 h-10 rounded-full border-2 border-slate-900" alt="Customer" />
               ))}
            </div>
            <div className="text-white">
              <div className="flex text-yellow-400 text-lg">★★★★★</div>
              <p className="text-sm font-bold">5.0 Rating (4 Reviews)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
