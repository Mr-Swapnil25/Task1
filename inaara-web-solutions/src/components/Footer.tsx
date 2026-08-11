import React, { useState } from 'react';

interface FooterProps {
  setActiveSection?: (section: string) => void;
  onOpenBooking?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveSection }) => {
  const [activePolicyModal, setActivePolicyModal] = useState<string | null>(null);

  const handleNav = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (setActiveSection) setActiveSection(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#070d1f] w-full pt-24 pb-8 border-t border-[#3c494d]/10">
      <div className="max-w-[1280px] mx-auto px-[20px] md:px-[24px] grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div>
          <a 
            className="font-space text-2xl font-bold text-white mb-6 block tracking-tight hover:text-[#25d1f4] transition-colors" 
            href="#home"
            onClick={(e) => handleNav('home', e)}
          >
            INAARA WEB SOLUTIONS
          </a>
          <p className="font-sans text-[#bbc9ce] mb-6 text-sm leading-relaxed">
            Next-generation digital growth systems powered by AI, data-driven marketing, and cinematic storytelling.
          </p>
        </div>

        <div>
          <h4 className="font-space text-xs text-white uppercase tracking-wider mb-4 font-bold">
            Navigation
          </h4>
          <ul className="space-y-3 font-sans text-sm">
            <li>
              <a 
                className="text-[#bbc9ce] hover:text-[#25d1f4] transition-colors" 
                href="#home"
                onClick={(e) => handleNav('home', e)}
              >
                Home
              </a>
            </li>
            <li>
              <a 
                className="text-[#bbc9ce] hover:text-[#25d1f4] transition-colors" 
                href="#capabilities"
                onClick={(e) => handleNav('capabilities', e)}
              >
                Services
              </a>
            </li>
            <li>
              <a 
                className="text-[#bbc9ce] hover:text-[#25d1f4] transition-colors" 
                href="#about"
                onClick={(e) => handleNav('about', e)}
              >
                About
              </a>
            </li>
            <li>
              <a 
                className="text-[#bbc9ce] hover:text-[#25d1f4] transition-colors" 
                href="#case-studies"
                onClick={(e) => handleNav('case-studies', e)}
              >
                Case Studies
              </a>
            </li>
            <li>
              <a 
                className="text-[#bbc9ce] hover:text-[#25d1f4] transition-colors" 
                href="#contact"
                onClick={(e) => handleNav('contact', e)}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-space text-xs text-white uppercase tracking-wider mb-4 font-bold">
            Expertise
          </h4>
          <ul className="space-y-3 font-sans text-sm">
            <li className="text-[#bbc9ce]">AI Automation</li>
            <li className="text-[#bbc9ce]">Web Development</li>
            <li className="text-[#bbc9ce]">Performance Ads</li>
            <li className="text-[#bbc9ce]">Social Media</li>
            <li className="text-[#bbc9ce]">SEO & Local</li>
          </ul>
        </div>

        <div>
          <h4 className="font-space text-xs text-white uppercase tracking-wider mb-4 font-bold">
            Inquiries
          </h4>
          <ul className="space-y-3 font-sans text-sm">
            <li className="flex items-center text-[#bbc9ce]">
              <span className="material-symbols-outlined mr-2 text-[18px] text-[#25d1f4]">call</span>
              <a href="tel:7003316830" className="hover:text-[#25d1f4] transition-colors font-mono">7003316830</a>
            </li>
            <li className="flex items-center text-[#bbc9ce]">
              <span className="material-symbols-outlined mr-2 text-[18px] text-[#25d1f4]">call</span>
              <a href="tel:9073568772" className="hover:text-[#25d1f4] transition-colors font-mono">9073568772</a>
            </li>
            <li className="flex items-center text-[#bbc9ce]">
              <span className="material-symbols-outlined mr-2 text-[18px] text-[#25d1f4]">mail</span>
              <a href="mailto:hello@inaara.web" className="hover:text-[#25d1f4] transition-colors font-mono">hello@inaara.web</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-[20px] md:px-[24px] flex flex-col md:flex-row justify-between items-center border-t border-[#3c494d]/10 pt-8">
        <p className="font-sans text-[#bbc9ce] text-xs mb-4 md:mb-0">
          © 2026 INAARA WEB SOLUTIONS. DEPLOYING THE FUTURE.
        </p>

        <div className="flex space-x-6">
          <button 
            onClick={() => setActivePolicyModal('Privacy Policy')}
            className="font-space text-[#bbc9ce] hover:text-[#25d1f4] transition-colors text-xs uppercase tracking-wider cursor-pointer"
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => setActivePolicyModal('Terms of Service')}
            className="font-space text-[#bbc9ce] hover:text-[#25d1f4] transition-colors text-xs uppercase tracking-wider cursor-pointer"
          >
            Terms of Service
          </button>
          <button 
            onClick={() => setActivePolicyModal('Cookie Policy')}
            className="font-space text-[#bbc9ce] hover:text-[#25d1f4] transition-colors text-xs uppercase tracking-wider cursor-pointer"
          >
            Cookie Policy
          </button>
        </div>
      </div>

      {/* Policy modal overlay */}
      {activePolicyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="glass-card max-w-lg w-full p-6 rounded-xl border border-[#25d1f4]/30 space-y-4">
            <div className="flex justify-between items-center border-b border-[#191f31] pb-3">
              <h3 className="font-space text-lg font-bold text-white">{activePolicyModal}</h3>
              <button 
                onClick={() => setActivePolicyModal(null)} 
                className="text-[#bbc9ce] hover:text-white font-mono text-xl"
              >
                ✕
              </button>
            </div>
            <p className="text-xs text-[#bbc9ce] leading-relaxed bg-[#070d1f] p-4 rounded border border-[#191f31]">
              Inaara Web Solutions operates under strict enterprise compliance and data protection standards. All client telemetry, lead funnels, and business metrics are encrypted end-to-end and handled strictly for growth execution purposes.
            </p>
            <div className="text-right">
              <button 
                onClick={() => setActivePolicyModal(null)} 
                className="btn-primary px-4 py-2 rounded text-xs uppercase font-space font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
