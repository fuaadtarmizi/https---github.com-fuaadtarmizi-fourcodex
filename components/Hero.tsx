
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-stretch overflow-hidden">
      {/* Sidebar Area mimic */}
      <div className="hidden lg:flex flex-col justify-between items-center py-12 border-r border-white/5 w-32 shrink-0">
        <div className="text-2xl font-black tracking-tighter uppercase">
          <div>four</div><div>codex</div></div>
        <div className="flex flex-col justify-end items-center h-full space-y-8 pb-8">
          <a href="https://www.instagram.com/fuaadtarmizi/" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" 
              alt="Instagram"
              className="w-9 opacity-60"
            />
          </a>
          <a href="https://www.threads.com/@fuaadtarmizi" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Threads_%28app%29.svg/960px-Threads_%28app%29.svg.png" 
              alt="Threads"
              className="w-9 opacity-60"
            />
          </a>
          <a href="https://wa.me/60147585029?text=fourcodex" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/WhatsApp_Logo_green.svg/960px-WhatsApp_Logo_green.svg.png" 
              alt="WhatsApp"
              className="w-9 opacity-60"
            />
          </a>
        </div>
      </div>

      <div className="flex-grow flex flex-col">
        <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-0 relative">
          {/* Main Background Image - Dark/Atmospheric */}
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#111] via-transparent to-transparent z-10 lg:w-1/2"></div>
            <img 
              src="./image/bg.jpg" 
              alt="Engineering" 
              className="w-full h-full object-cover opacity-30 grayscale"
            />
          </div>

          <div className="relative z-20 lg:col-span-12 px-5 lg:px-24 flex flex-col justify-center bg">
            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="space-y-12">
                <div className="space-y-4">
                   <div className="flex items-center space-x-4">
                      <span className="text-lg font-medium text-slate-500">/ 01</span>
                      <div className="h-[1px] bg-[#c5a059] w-24"></div>
                   </div>
                   <h2 className="text-xl font-bold uppercase tracking-widest">About FourCodex</h2>
                   <div className="space-y-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                     <div>Systems developer for your business</div>
                   </div>
                </div>
              </div>

              <div className="mt-20 lg:mt-0 text-left lg:text-left">
                <h1 className="text-7xl md:text-9xl font-black uppercase leading-[0.85] tracking-tighter">
                  TECH <br />
                  <span className="text-white">EVERYDAY</span>
                </h1>
                <p className="mt-8 text-slate-400 text-sm max-w-sm ml-auto lg:ml-0 leading-relaxed font-medium">
                  FourCodex is a boutique digital agency crafting high-performance booking engines and interfaces. We turn complex business logic into seamless digital experiences.
                </p>
                <div className="lg:hidden pt-10 space-x-6 flex">
                  <a href="https://www.instagram.com/fuaadtarmizi/" target="_blank" rel="noopener noreferrer">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" 
                      alt="Instagram"
                      className="w-9 opacity-60"
                    />
                  </a>
                  <a href="https://www.threads.com/@fuaadtarmizi" target="_blank" rel="noopener noreferrer">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Threads_%28app%29.svg/960px-Threads_%28app%29.svg.png" 
                      alt="Threads"
                      className="w-9 opacity-60"
                    />
                  </a>
                  <a href="https://wa.me/60147585029?text=fourcodex" target="_blank" rel="noopener noreferrer">
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/WhatsApp_Logo_green.svg/960px-WhatsApp_Logo_green.svg.png" 
                      alt="WhatsApp"
                      className="w-9 opacity-60"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Panel style from reference */}
        <div className="h-48 border-t border-white/5 flex items-stretch bg-black/40">
           <div className="flex-1 border-r border-white/5 p-8 flex flex-col justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white">Event</span>
              </div>
              <div className="space-y-1">
                <div className="text-xs font-bold text-slate-500">FourCodex Tech Summit @ Virtual</div>
                <div className="text-xs font-black uppercase tracking-widest">SF - Sat, July 24 / 15-17PM</div>
              </div>
              <div className="flex space-x-2">
                <div className="w-1 h-1 rounded-full bg-[#c5a059]"></div>
                <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                <div className="w-1 h-1 rounded-full bg-slate-800"></div>
              </div>
           </div>
           <div className="hidden md:block w-72 border-r border-white/5">
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400" 
                alt="News" 
                className="w-full h-full object-cover grayscale opacity-60"
              />
           </div>
           <div className="flex-1 p-8 flex flex-col justify-between">
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white">News</div>
              <p className="text-[10px] text-slate-500 font-bold max-w-xs leading-relaxed">
                Our latest research on headless commerce architecture has seen significant industry adoption.
              </p>
              <a href="#" className="text-[10px] font-black text-[#c5a059] uppercase tracking-widest border-b border-[#c5a059] w-fit">Read more</a>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
