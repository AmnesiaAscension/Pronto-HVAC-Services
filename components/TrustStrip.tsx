
import React from 'react';

const TrustStrip: React.FC = () => {
  const trusts = [
    { label: "Google 5.0 Rating", icon: "⭐" },
    { label: "24/7 Dispatch", icon: "🕒" },
    { label: "Licensed & Insured", icon: "🛡️" },
    { label: "Houston Local", icon: "🏠" },
  ];

  return (
    <div className="bg-white border-b border-slate-200 py-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {trusts.map((t, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
              <span className="text-2xl">{t.icon}</span>
              <span className="font-bold text-slate-700 text-sm md:text-base uppercase tracking-tight">{t.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
