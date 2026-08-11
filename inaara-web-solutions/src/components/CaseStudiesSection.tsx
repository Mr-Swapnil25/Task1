import React from 'react';

interface CaseStudiesSectionProps {
  onOpenBooking?: () => void;
}

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="case-studies" className="py-24 px-[20px] md:px-[24px] max-w-[1280px] mx-auto">
      <h2 className="font-space text-3xl md:text-5xl text-white mb-12 border-b-2 border-[#25d1f4]/30 inline-block pb-2 font-bold tracking-tight">
        Deployed Success
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-8 rounded-lg text-center">
          <div className="text-gradient font-space text-6xl font-bold mb-2">300%</div>
          <p className="font-space text-sm text-white uppercase tracking-widest font-semibold">
            Average ROI Increase
          </p>
        </div>

        <div className="glass-card p-8 rounded-lg text-center">
          <div className="text-gradient font-space text-6xl font-bold mb-2">50+</div>
          <p className="font-space text-sm text-white uppercase tracking-widest font-semibold">
            Brands Scaled
          </p>
        </div>

        <div className="glass-card p-8 rounded-lg text-center">
          <div className="text-gradient font-space text-6xl font-bold mb-2">1M+</div>
          <p className="font-space text-sm text-white uppercase tracking-widest font-semibold">
            Leads Generated
          </p>
        </div>
      </div>
    </section>
  );
};
