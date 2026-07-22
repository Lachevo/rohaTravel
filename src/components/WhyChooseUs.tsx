'use client';

import React from 'react';
import { 
  Users, 
  Compass, 
  Tag, 
  FileCheck, 
  Headphones, 
  Handshake, 
  ShieldCheck, 
  Award,
  Sparkles 
} from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Users,
      title: 'Trusted Travel Experts',
      subtitle: 'Decades of Combined Excellence',
      description: 'Our senior travel specialists hold extensive regional and international travel expertise, ensuring every detail of your journey is flawlessly planned.',
      badge: 'Certified Team'
    },
    {
      icon: Compass,
      title: 'Personalized Itineraries',
      subtitle: 'Tailored Exactly to Your Vision',
      description: 'No template trips. We craft bespoke daily schedules, accommodation selections, and local excursions based strictly on your individual style.',
      badge: '100% Bespoke'
    },
    {
      icon: Tag,
      title: 'Competitive Pricing',
      subtitle: 'Luxury Without Compromise',
      description: 'Direct relationships with international airlines, hotels, and local ground operators allow us to offer institutional rate advantages.',
      badge: 'Best Value Guarantee'
    },
    {
      icon: FileCheck,
      title: 'Seamless Visa Assistance',
      subtitle: 'Hassle-Free Documentation',
      description: 'Comprehensive guidance for Schengen, Israel, India medical, and international visa applications with maximum approval success rates.',
      badge: 'Fast Track'
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      subtitle: 'Always by Your Side',
      description: 'From pre-departure briefings to dedicated on-trip concierge assistance, our support desk operates around the clock in multiple languages.',
      badge: '24/7 Concierge'
    },
    {
      icon: Handshake,
      title: 'Reliable Travel Partners',
      subtitle: 'Global Vetted Network',
      description: 'We collaborate exclusively with certified international tour operators, insured transport providers, and top-tier hospitality groups.',
      badge: 'Verified Partners'
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-[#13222E] via-[#1E3342] to-[#13222E] text-white relative overflow-hidden">
      
      {/* Soft Glow Circles */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-[#B5CDD1]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#2E4A5E]/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#B5CDD1]/30 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>The Roha Distinction</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight">
            Why Discerning Travelers Choose Roha Travel
          </h2>

          <p className="text-[#EBF3F4]/80 text-base md:text-lg font-light max-w-2xl mx-auto">
            We combine Ethiopian warmth and cultural depth with international luxury standards to deliver unmatched travel experiences.
          </p>
        </div>

        {/* Premium Feature Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative bg-[#1E3342]/80 backdrop-blur-xl p-8 rounded-2xl border border-[#B5CDD1]/20 hover:border-[#B5CDD1]/60 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[#2E4A5E] border border-[#B5CDD1]/30 flex items-center justify-center text-[#B5CDD1] group-hover:bg-[#B5CDD1] group-hover:text-[#13222E] transition-all duration-300 shadow-md">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 text-[#B5CDD1] border border-white/10">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white mb-1 group-hover:text-[#B5CDD1] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs font-medium text-[#B5CDD1] mb-4 uppercase tracking-wider">
                    {item.subtitle}
                  </p>

                  <p className="text-xs text-white/70 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-white/50">Roha Standard</span>
                  <ShieldCheck className="w-4 h-4 text-[#B5CDD1]/70" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
