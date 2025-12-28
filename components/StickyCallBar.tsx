
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const StickyCallBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[100] p-4 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
      <a 
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex items-center justify-between bg-orange-500 active:bg-orange-600 text-white font-black text-xl py-4 px-6 rounded-2xl animate-pulse-custom"
      >
        <span className="flex items-center gap-3">
          <span className="text-2xl">📞</span>
          CALL NOW
        </span>
        <span className="text-sm font-bold opacity-90">{BUSINESS_INFO.phone}</span>
      </a>
    </div>
  );
};

export default StickyCallBar;
