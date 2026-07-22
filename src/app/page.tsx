'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ServicesSection from '@/components/ServicesSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import DestinationGallery from '@/components/DestinationGallery';
import Testimonials from '@/components/Testimonials';
import CtaBanner from '@/components/CtaBanner';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import TripPlannerModal from '@/components/TripPlannerModal';

export default function Home() {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const handleOpenPlanner = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setPlannerOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#F7FAFA]">
      <Navbar onOpenPlanner={() => handleOpenPlanner()} />
      <Hero onOpenPlanner={() => handleOpenPlanner()} />
      <ServicesSection onSelectService={(s) => handleOpenPlanner(s)} />
      <WhyChooseUs />
      <DestinationGallery />
      <Testimonials />
      <CtaBanner onOpenPlanner={() => handleOpenPlanner()} />
      <ContactSection />
      <Footer />

      <TripPlannerModal
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
        initialService={selectedService}
      />
    </main>
  );
}
