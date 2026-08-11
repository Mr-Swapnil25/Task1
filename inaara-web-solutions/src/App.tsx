import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CapabilitiesGrid } from './components/CapabilitiesGrid';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { FinalCTA } from './components/FinalCTA';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingService, setBookingService] = useState<string>('');

  const handleOpenBooking = (serviceName: string = '') => {
    setBookingService(serviceName);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="bg-[#0c1324] text-[#dce1fb] font-sans antialiased min-h-screen flex flex-col selection:bg-[#25d1f4] selection:text-black">
      {/* TopNavBar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content */}
      <main className="pt-28 flex-grow">
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Core Capabilities Grid */}
        <CapabilitiesGrid
          onBookService={(service) => handleOpenBooking(service)}
        />

        {/* The Deployment Process */}
        <ArchitectureFlow />

        {/* Metrics / Case Studies */}
        <CaseStudiesSection
          onOpenBooking={() => handleOpenBooking('Performance Marketing & AI Funnels')}
        />

        {/* Final CTA */}
        <FinalCTA
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* About Section */}
        <AboutSection
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
        onOpenBooking={() => handleOpenBooking()}
      />

      {/* Interactive Booking / Strategy Call Modal */}
      <ConsultationModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        preselectedService={bookingService}
      />
    </div>
  );
}
