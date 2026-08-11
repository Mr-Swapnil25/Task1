import React, { useState } from 'react';

interface NavbarProps {
  onOpenBooking: () => void;
  activeSection?: string;
  setActiveSection?: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  activeSection = 'home',
  setActiveSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (setActiveSection) setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0c1324]/80 backdrop-blur-md border-b border-[#3c494d]/20">
      <div className="flex justify-between items-center px-[20px] md:px-[24px] max-w-[1280px] mx-auto h-20">
        <a 
          className="font-space text-2xl font-bold tracking-tighter text-white" 
          href="#home"
          onClick={(e) => handleNav('home', e)}
        >
          INAARA WEB SOLUTIONS
        </a>

        <div className="hidden md:flex space-x-8">
          <a 
            className={`font-space text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              activeSection === 'home' 
                ? 'text-[#25d1f4] font-bold border-b-2 border-[#25d1f4] pb-1 scale-95' 
                : 'text-[#bbc9ce] hover:text-[#25d1f4]'
            }`} 
            href="#home"
            onClick={(e) => handleNav('home', e)}
          >
            Home
          </a>
          <a 
            className={`font-space text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              activeSection === 'capabilities' || activeSection === 'services'
                ? 'text-[#25d1f4] font-bold border-b-2 border-[#25d1f4] pb-1' 
                : 'text-[#bbc9ce] hover:text-[#25d1f4]'
            }`} 
            href="#capabilities"
            onClick={(e) => handleNav('capabilities', e)}
          >
            Services
          </a>
          <a 
            className={`font-space text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              activeSection === 'about' 
                ? 'text-[#25d1f4] font-bold border-b-2 border-[#25d1f4] pb-1' 
                : 'text-[#bbc9ce] hover:text-[#25d1f4]'
            }`} 
            href="#about"
            onClick={(e) => handleNav('about', e)}
          >
            About
          </a>
          <a 
            className={`font-space text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              activeSection === 'case-studies' 
                ? 'text-[#25d1f4] font-bold border-b-2 border-[#25d1f4] pb-1' 
                : 'text-[#bbc9ce] hover:text-[#25d1f4]'
            }`} 
            href="#case-studies"
            onClick={(e) => handleNav('case-studies', e)}
          >
            Case Studies
          </a>
          <a 
            className={`font-space text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
              activeSection === 'contact' 
                ? 'text-[#25d1f4] font-bold border-b-2 border-[#25d1f4] pb-1' 
                : 'text-[#bbc9ce] hover:text-[#25d1f4]'
            }`} 
            href="#contact"
            onClick={(e) => handleNav('contact', e)}
          >
            Contact
          </a>
        </div>

        <button 
          onClick={onOpenBooking}
          className="hidden md:inline-flex items-center justify-center px-6 py-2 btn-primary rounded font-space text-sm uppercase tracking-wider font-bold cursor-pointer"
        >
          Work With Us
        </button>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white cursor-pointer p-1"
          aria-label="Toggle Navigation"
        >
          <span className="material-symbols-outlined text-3xl">
            {mobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#070d1f] border-b border-[#3c494d]/30 px-6 py-6 space-y-4">
          <div className="flex flex-col space-y-3 font-space text-sm uppercase tracking-wider">
            <a 
              href="#home" 
              onClick={(e) => handleNav('home', e)} 
              className="text-white hover:text-[#25d1f4] py-1 border-b border-[#191f31]"
            >
              Home
            </a>
            <a 
              href="#capabilities" 
              onClick={(e) => handleNav('capabilities', e)} 
              className="text-[#bbc9ce] hover:text-[#25d1f4] py-1 border-b border-[#191f31]"
            >
              Services
            </a>
            <a 
              href="#about" 
              onClick={(e) => handleNav('about', e)} 
              className="text-[#bbc9ce] hover:text-[#25d1f4] py-1 border-b border-[#191f31]"
            >
              About
            </a>
            <a 
              href="#case-studies" 
              onClick={(e) => handleNav('case-studies', e)} 
              className="text-[#bbc9ce] hover:text-[#25d1f4] py-1 border-b border-[#191f31]"
            >
              Case Studies
            </a>
            <a 
              href="#contact" 
              onClick={(e) => handleNav('contact', e)} 
              className="text-[#bbc9ce] hover:text-[#25d1f4] py-1 border-b border-[#191f31]"
            >
              Contact
            </a>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full btn-primary py-3 rounded font-space text-xs font-bold uppercase tracking-wider"
            >
              Work With Us
            </button>
            <a
              href="tel:7003316830"
              className="w-full btn-secondary py-3 rounded font-space text-xs font-bold uppercase tracking-wider text-center"
            >
              Call 7003316830
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
