
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-8 px-12 flex justify-between items-center pointer-events-none">
      <div className="pointer-events-auto">
        {/* Empty space for sidebar logo layout if needed, or small logo here */}
      </div>
      
      <div className="hidden md:flex items-center space-x-12 pointer-events-auto">
        <a href="#" className="text-xs font-bold tracking-widest uppercase text-white border-b-2 border-[#c5a059] pb-1">Home</a>
        <a href="#services" className="text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-white transition-colors">Services</a>
        <a href="#consultant" className="text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-white transition-colors">AI Architect</a>
        <a href="#" className="text-xs font-bold tracking-widest uppercase text-slate-400 hover:text-white transition-colors">Portfolio</a>
        <button className="text-slate-400 hover:text-white transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
