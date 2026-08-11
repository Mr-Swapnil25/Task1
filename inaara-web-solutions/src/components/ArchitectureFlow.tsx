import React from 'react';

export const ArchitectureFlow: React.FC = () => {
  return (
    <section className="py-24 px-[20px] md:px-[24px] max-w-[1280px] mx-auto">
      <h2 className="font-space text-3xl md:text-5xl text-white mb-12 border-b-2 border-[#25d1f4]/30 inline-block pb-2 font-bold tracking-tight">
        The Deployment Process
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-px bg-[#3c494d]/30 -z-10"></div>

        {/* Phase 1 */}
        <div className="glass-card p-6 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-space text-6xl font-bold text-white">01</div>
          <h3 className="font-space text-[#25d1f4] text-xl font-bold mb-4">Strategy</h3>
          <p className="font-sans text-[#bbc9ce] text-sm leading-relaxed">
            Deep dive into your brand, market analysis, and custom growth blueprint creation.
          </p>
        </div>

        {/* Phase 2 */}
        <div className="glass-card p-6 rounded-lg relative overflow-hidden mt-0 lg:mt-8">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-space text-6xl font-bold text-white">02</div>
          <h3 className="font-space text-[#25d1f4] text-xl font-bold mb-4">Infrastructure</h3>
          <p className="font-sans text-[#bbc9ce] text-sm leading-relaxed">
            Building the digital assets: web platforms, funnels, and automation systems.
          </p>
        </div>

        {/* Phase 3 */}
        <div className="glass-card p-6 rounded-lg relative overflow-hidden mt-0 lg:mt-16">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-space text-6xl font-bold text-white">03</div>
          <h3 className="font-space text-[#25d1f4] text-xl font-bold mb-4">Execution</h3>
          <p className="font-sans text-[#bbc9ce] text-sm leading-relaxed">
            Launching aggressive marketing campaigns and content deployment across channels.
          </p>
        </div>

        {/* Phase 4 */}
        <div className="glass-card p-6 rounded-lg relative overflow-hidden mt-0 lg:mt-24">
          <div className="absolute top-0 right-0 p-4 opacity-10 font-space text-6xl font-bold text-white">04</div>
          <h3 className="font-space text-[#25d1f4] text-xl font-bold mb-4">Optimization</h3>
          <p className="font-sans text-[#bbc9ce] text-sm leading-relaxed">
            Data-driven refinement, scaling successful campaigns, and maximizing ROI.
          </p>
        </div>
      </div>
    </section>
  );
};
