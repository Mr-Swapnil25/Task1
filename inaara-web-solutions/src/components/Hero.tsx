import React from 'react';

interface HeroProps {
  onOpenBooking: () => void;
  onNavigateToAudit?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="py-24 px-[20px] md:px-[24px] max-w-[1280px] mx-auto text-center relative flex flex-col items-center justify-center min-h-[819px]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#25d1f4]/10 via-[#0c1324] to-[#0c1324]"></div>
      
      <div className="inline-flex items-center space-x-2 bg-[#23293c] px-4 py-1.5 rounded-full border border-[#25d1f4]/20 mb-8">
        <span className="w-2 h-2 rounded-full bg-[#25d1f4] animate-pulse"></span>
        <span className="font-space text-xs text-[#25d1f4] tracking-widest uppercase font-semibold">
          The Future of Growth is AI
        </span>
      </div>

      <h1 className="font-space text-4xl md:text-6xl lg:text-[64px] text-white max-w-4xl mx-auto mb-6 leading-tight font-bold tracking-tight">
        AI Powered <span class="text-gradient">Growth Systems</span><br />for Modern Brands
      </h1>

      <p className="font-sans text-lg md:text-xl text-[#bbc9ce] max-w-2xl mx-auto mb-10 leading-relaxed">
        We build high-converting digital ecosystems that scale your business online through intelligent automation and aggressive data-driven strategy.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
        <button
          onClick={onOpenBooking}
          className="btn-primary px-8 py-4 rounded font-space text-sm font-bold uppercase tracking-wider w-full sm:w-auto text-center cursor-pointer shadow-lg"
        >
          Book Strategy Call
        </button>
        <a
          href="tel:7003316830"
          className="btn-secondary px-8 py-4 rounded font-space text-sm font-bold uppercase tracking-wider w-full sm:w-auto text-center flex items-center justify-center gap-2"
        >
          7003316830
        </a>
      </div>
    </section>
  );
};
