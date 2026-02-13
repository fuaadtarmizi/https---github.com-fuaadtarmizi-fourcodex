
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 bg-black border-t border-white/5 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
          <div className="md:col-span-1 space-y-8">
            <div className="text-2xl font-black tracking-tighter text-white">FourCodex</div>
            <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] leading-loose">
              High-performance engineering studio. Based globally, operating in the future.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Studio</h4>
            <ul className="space-y-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Methodology</a></li>
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-[#c5a059] transition-colors">Manifesto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Social</h4>
            <ul className="space-y-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              <li><a href="https://www.instagram.com/fuaadtarmizi/" className="hover:text-[#c5a059] transition-colors">instagram</a></li>
              <li><a href="https://www.threads.com/@fuaadtarmizi" className="hover:text-[#c5a059] transition-colors">threads</a></li>
              <li><a href="https://wa.me/60147585029?text=fourcodex" className="hover:text-[#c5a059] transition-colors">whatsapp</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white mb-8">Newsletter</h4>
            <div className="flex border-b border-white/10 pb-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent text-[10px] font-bold text-white uppercase tracking-widest w-full focus:outline-none"
              />
              <button className="text-[#c5a059] text-xs">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-700">
            © 2025 FourCodex | Fuad Tarmizi
          </div>
          <div className="flex items-center space-x-12">
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700">Digital Solution</span>
             <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-700 italic">Est. 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
