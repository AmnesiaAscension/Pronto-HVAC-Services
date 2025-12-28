
import React from 'react';

const Reviews: React.FC = () => {
  const reviews = [
    { name: "John D.", location: "Southwest Houston", text: "Called at 2 AM when our unit died. A technician was here by 4 AM and fixed it on the spot. Lifesaver!", rating: 5 },
    { name: "Sarah L.", location: "Sugar Land", text: "Extremely professional. They replaced our entire system and gave us a fair price. Highly recommend.", rating: 5 },
    { name: "Miguel R.", location: "Bellaire", text: "The best HVAC company in Houston. Honest, pronto response, and clear communication.", rating: 5 },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900">Trusted By Your Neighbors</h2>
          <div className="flex justify-center text-yellow-400 text-2xl mt-4">★★★★★</div>
          <p className="text-slate-600 mt-2">5.0 average rating across all reviews</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <p className="text-slate-700 italic mb-6">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-bold text-slate-500">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{r.name}</p>
                  <p className="text-xs text-slate-500 uppercase font-bold">{r.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
