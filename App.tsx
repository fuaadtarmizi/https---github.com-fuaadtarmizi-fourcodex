
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import AIConsultant from './components/AIConsultant';
import Footer from './components/Footer';
import "tailwindcss";
const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-[#c5a059] selection:text-black">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Trusted Partners - Adjusted transparency for background visibility */}
        <section className="py-10 border-y border-white/5 bg-black/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-12">
             <div className="flex flex-wrap justify-between items-center gap-12  hover:opacity-100 transition-opacity duration-1000">
                <span className="text-md font-black tracking-[0.2em] text-white">BKDOTMY ENTERPRISE</span>
                <span className="text-md font-black tracking-[0.2em] text-white">YEG SDN BHD</span>
                <span className="text-md font-black tracking-[0.2em] text-white">WCE</span>
                <span className="text-md font-black tracking-[0.2em] text-white">MISA</span>
                {/* <span className="text-xs font-black tracking-[0.2em] text-white">VELOCITY</span> */}
             </div>
          </div>
        </section>

        <Services />
        
        {/* Wrap content in glass container for readability against the complex background */}
        <div className="bg-slate-900">
          <AIConsultant />
        </div>

        {/* CTA - Bold Impact */}
        <section className="py-48 relative border-t border-white/5 overflow-hidden bg-black/60 backdrop-blur-sm">
           <div className="max-w-7xl mx-auto px-12 text-center relative z-10">
              <div className="space-y-12">
                <h2 className="text-7xl md:text-[12rem] font-black text-white tracking-tighter leading-[0.75] uppercase italic">
                  READY TO <br /> SHIP?
                </h2>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-8 pt-12">
                  <button className="px-16 py-6 bg-white text-black font-black uppercase tracking-widest text-[10px] hover:bg-[#c5a059] transition-all">
                    Initiate Project
                  </button>
                  <button className="px-16 py-6 border border-white/20 text-white font-black uppercase tracking-widest text-[10px] hover:bg-white/5 transition-all">
                    View Methodology
                  </button>
                </div>
              </div>
           </div>
           
           {/* Abstract large text in background */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-black text-white/[0.03] uppercase pointer-events-none select-none tracking-tighter">
             SHIP
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
