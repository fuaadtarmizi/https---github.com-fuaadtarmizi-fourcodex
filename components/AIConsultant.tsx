
import React, { useState } from 'react';
import { getProjectConsultation } from '../services/geminiService';
import { ConsultantResponse } from '../types';

const AIConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConsultantResponse | null>(null);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    setResult(null);
    const consultation = await getProjectConsultation(prompt);
    setResult(consultation);
    setLoading(false);
  };

  const getDomainFromUrl = (url: string) => {
    try {
      const domain = new URL(url).hostname;
      return domain.replace('www.', '');
    } catch {
      return url;
    }
  };

  return (
    <section id="consultant" className="py-32 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-lg font-medium text-slate-500">/ 03</span>
                <div className="h-[1px] bg-[#c5a059] w-24"></div>
              </div>
              <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">THE AI <br /> ARCHITECT</h2>
              <p className="text-slate-400 text-sm max-w-sm leading-relaxed font-medium">
                Our proprietary AI engine analyzes your requirements and constructs a technical roadmap in seconds.
              </p>
            </div>
            
            <form onSubmit={handleConsult} className="space-y-6">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g. I want a simple business website for RM700..."
                className="w-full h-40 bg-white/[0.02] border border-white/10 rounded-none p-6 text-white focus:outline-none focus:border-[#c5a059] transition-all resize-none font-medium placeholder:text-slate-700"
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="w-fit px-10 rounded py-3 bg-yellow-600 text-black font-black uppercase tracking-widest text-[10px] hover:bg-white transition-all  flex items-center gap-4"
              >
                {loading ? 'Processing...' : 'Build me'}
              </button>
            </form>
          </div>

          <div className="relative min-h-[500px] border-l border-white/5 pl-12">
            {!result && !loading && (
              <div className="absolute inset-0 flex flex-col justify-center">
                 <div className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 mb-4">Input Required</div>
                 <p className="text-slate-700 text-xs italic font-medium max-w-xs">Waiting for your business description to generate architecture...</p>
              </div>
            )}

            {loading && (
              <div className="space-y-8 animate-pulse pt-12">
                <div className="h-4 w-1/3 bg-white/5"></div>
                <div className="h-32 w-full bg-white/5"></div>
                <div className="h-20 w-full bg-white/5"></div>
              </div>
            )}

            {result && (
              <div className="space-y-12 animate-in fade-in duration-1000">
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#c5a059] mb-8">Generated Specs</h4>
                  <ul className="space-y-4">
                    {result.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-4 text-xs text-white font-bold uppercase tracking-widest">
                         <div className="h-[1px] w-4 bg-[#c5a059]"></div>
                         {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Architecture Rationale</h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-medium uppercase tracking-wider">{result.rationale}</p>
                </div>

                {result.exampleUrl && (
                  <div className="p-8 border border-[#c5a059]/30 bg-[#c5a059]/5 flex flex-col space-y-5">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#c5a059]">Reference Benchmark</h4>
                      <svg className="w-4 h-4 text-[#c5a059]/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                      This live site matches your target budget and scope. Use it as a quality benchmark for your project:
                    </p>
                    <div className="pt-2">
                      <a 
                        href={result.exampleUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="group inline-flex flex-col space-y-1"
                      >
                        <span className="text-xs font-black text-white uppercase tracking-widest group-hover:text-[#c5a059] transition-colors">
                          Visit External Website
                        </span>
                        <span className="text-[9px] font-bold text-slate-600 truncate max-w-[200px] border-b border-transparent group-hover:border-[#c5a059] group-hover:text-[#c5a059] transition-all">
                          {getDomainFromUrl(result.exampleUrl)}
                        </span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-8">
                  <div className="space-y-2">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Est. Delivery</div>
                    <div className="text-sm font-black text-white uppercase">{result.estimatedTimeline}</div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Core Tech</div>
                    <div className="text-sm font-black text-white uppercase">{result.suggestedStack}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
