
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCallBar from './components/StickyCallBar';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <WhyChooseUs />
        <Reviews />
        <FAQ />
        <section className="bg-blue-900 py-16 text-center text-white px-4">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">AC Out? Get It Fixed PRONTO.</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Don't suffer in the Houston humidity. Our technicians are on standby 24/7 to restore your comfort.
          </p>
          <a 
            href="tel:8327481946"
            className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-bold text-xl py-4 px-10 rounded-full shadow-xl transition-all transform hover:scale-105 active:scale-95"
          >
            Call (832) 748-1946 Now
          </a>
        </section>
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  );
};

export default App;
