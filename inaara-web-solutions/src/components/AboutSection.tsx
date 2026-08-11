import React from 'react';
import { Phone, Mail, Globe, Shield, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onOpenBooking: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="about" className="py-24 px-5 md:px-8 max-w-[1280px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Brand Story */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 text-xs font-space uppercase tracking-widest text-[#25d1f4] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>About Inaara Web Solutions</span>
          </div>

          <h2 className="font-space text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            We Don't Just Build Websites.<br />
            We Engineer <span className="text-gradient">Growth Systems</span>.
          </h2>

          <p className="text-sm md:text-base text-[#bbc9ce] leading-relaxed">
            Inaara Web Solutions was founded on a singular premise: traditional digital marketing is obsolete. Modern brands require intelligent AI funnels, sub-second web infrastructure, and hyper-targeted ad performance working in unison.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              'Sub-second React & Express Architecture',
              'Custom Gemini AI Agents & Bots',
              'Aggressive Data-Driven Paid Ads',
              'Cinematic Visual & Video Production',
              '24/7 Automated Lead Nurturing',
              'Transparent ROI & Metrics Dashboard'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-xs text-[#dce1fb] bg-[#151b2d] p-3 rounded border border-[#3c494d]/30">
                <CheckCircle2 className="w-4 h-4 text-[#25d1f4] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={onOpenBooking}
              className="btn-primary px-8 py-3.5 rounded text-xs font-space font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <span>Work With Inaara Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="tel:7003316830"
              className="btn-secondary px-6 py-3.5 rounded text-xs font-space font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#25d1f4]" />
              <span>7003316830</span>
            </a>
          </div>
        </div>

        {/* Right Column: Contact & Quick Inquiries Card */}
        <div className="lg:col-span-5">
          <div className="glass-card p-8 rounded-2xl border border-[#25d1f4]/30 shadow-2xl space-y-6">
            <div className="border-b border-[#191f31] pb-4">
              <span className="text-[10px] font-space uppercase tracking-widest text-[#25d1f4] font-bold">
                Direct Contact Lines
              </span>
              <h3 className="font-space text-xl font-bold text-white mt-1">Inaara Executive Desk</h3>
            </div>

            <div className="space-y-4 text-xs">
              <a
                href="tel:7003316830"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#070d1f] border border-[#191f31] hover:border-[#25d1f4]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#25d1f4]/10 text-[#25d1f4] group-hover:bg-[#25d1f4] group-hover:text-black transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-space text-[#859398] uppercase block">Primary Phone</span>
                  <span className="font-mono text-sm font-bold text-white">7003316830</span>
                </div>
              </a>

              <a
                href="tel:9073568772"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#070d1f] border border-[#191f31] hover:border-[#25d1f4]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#25d1f4]/10 text-[#25d1f4] group-hover:bg-[#25d1f4] group-hover:text-black transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-space text-[#859398] uppercase block">Secondary Direct Line</span>
                  <span className="font-mono text-sm font-bold text-white">9073568772</span>
                </div>
              </a>

              <a
                href="mailto:hello@inaara.web"
                className="flex items-center gap-4 p-4 rounded-xl bg-[#070d1f] border border-[#191f31] hover:border-[#25d1f4]/50 transition-colors group"
              >
                <div className="p-2.5 rounded-lg bg-[#7C3AED]/10 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-space text-[#859398] uppercase block">Official Email</span>
                  <span className="font-mono text-sm font-bold text-white">hello@inaara.web</span>
                </div>
              </a>
            </div>

            <div className="p-4 rounded-xl bg-[#151b2d] border border-[#3c494d]/30 text-center">
              <span className="text-xs text-[#25d1f4] font-space font-semibold uppercase block">
                Guaranteed Response Time
              </span>
              <p className="text-[11px] text-[#bbc9ce] mt-1">
                All strategy inquiries are addressed within 2 business hours.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
