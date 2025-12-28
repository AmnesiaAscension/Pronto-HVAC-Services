
import React from 'react';

const WhyChooseUs: React.FC = () => {
  const features = [
    { title: "No Hidden Fees", desc: "Upfront pricing before any work starts. No surprises." },
    { title: "Experienced Techs", desc: "Master technicians who understand the Houston heat." },
    { title: "Emergency Priority", desc: "We triage our calls to get families without cooling first." },
    { title: "Transparent Service", desc: "We explain exactly what's wrong and your options." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <img 
            src="https://images.unsplash.com/photo-1621905252507-b354bcadcabc?auto=format&fit=crop&q=80&w=1000" 
            alt="Houston HVAC Unit" 
            className="rounded-3xl shadow-2xl"
          />
        </div>
        <div className="lg:w-1/2">
          <h2 className="text-sm font-black text-orange-600 uppercase tracking-widest mb-2">Why Pronto?</h2>
          <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight">
            Built for Houston Comfort. Available 24/7.
          </h3>
          <p className="text-slate-600 text-lg mb-8">
            In Houston, a broken AC isn't just an inconvenience—it's an emergency. At Pronto HVAC Services, we've built our reputation on speed, honesty, and quality.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {features.map((f, idx) => (
              <div key={idx}>
                <h4 className="font-bold text-slate-900 mb-1 flex items-center gap-2">
                  <span className="text-blue-600">✓</span> {f.title}
                </h4>
                <p className="text-sm text-slate-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
