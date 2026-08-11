import React from 'react';

interface FinalCTAProps {
  onOpenBooking: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenBooking }) => {
  return (
    <section className="py-24 px-[20px] md:px-[24px] max-w-[1280px] mx-auto text-center">
      <div className="glass-card p-12 rounded-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[#25d1f4]/5"></div>
        <h2 className="font-space text-4xl md:text-6xl text-white mb-6 relative z-10 font-bold tracking-tight">
          Ready to Scale?
        </h2>
        <p className="font-sans text-lg md:text-xl text-[#bbc9ce] max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
          Stop leaving money on the table. Let's build your AI-powered growth engine today.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10 w-full sm:w-auto">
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
      </div>
    </section>
  );
};
