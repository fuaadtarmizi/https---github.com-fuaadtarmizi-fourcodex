
import React from 'react';

const services = [
  { title: 'Booking Engines', id: '01' },
  { title: 'Enterprise E-Com', id: '02' },
  { title: 'Headless Web', id: '03' },
  { title: 'Legacy Modernization', id: '04' }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className="text-lg font-medium text-slate-500">/ 02</span>
              <div className="h-[1px] bg-[#c5a059] w-24"></div>
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none">CORE <br /> SERVICES</h2>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest max-w-xs leading-relaxed">
            Focused expertise in high-transaction digital environments and boutique interface design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-white/5">
          {services.map((service, idx) => (
            <div key={idx} className="group p-12 border-r border-b border-white/5 hover:bg-[#c5a059]/5 transition-all duration-500">
              <div className="text-[10px] font-black text-[#c5a059] mb-8 uppercase tracking-widest">{service.id}</div>
              <h3 className="text-xl font-black text-white uppercase tracking-tighter group-hover:text-[#c5a059] transition-colors">
                {service.title}
              </h3>
              <div className="mt-12 h-[1px] w-0 bg-[#c5a059] group-hover:w-full transition-all duration-700"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
