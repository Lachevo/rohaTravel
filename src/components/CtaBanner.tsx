'use client';

import React from 'react';
import { ArrowRight, Calendar, Compass, PhoneCall } from 'lucide-react';

interface CtaBannerProps {
  onOpenPlanner: () => void;
}

export default function CtaBanner({ onOpenPlanner }: CtaBannerProps) {
  return (
    <section className="py-20 bg-[#F7FAFA] relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="relative bg-gradient-to-r from-[#13222E] via-[#2E4A5E] to-[#1E3342] rounded-3xl p-10 md:p-16 text-white shadow-2xl overflow-hidden border border-[#B5CDD1]/30">
          
          {/* Subtle Background Pattern */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 w-80 h-80 bg-[#B5CDD1]/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Begin Your Journey</span>
              </span>

              <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight">
                Ready for Your Next Journey?
              </h2>

              <p className="text-[#EBF3F4]/80 text-base md:text-lg font-light max-w-2xl">
                Contact our travel advisors today to craft your bespoke international vacation, spiritual pilgrimage, medical itinerary, or Ethiopian highland expedition.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-4 justify-end">
              <button
                onClick={onOpenPlanner}
                className="btn-mint py-4 px-8 text-sm font-bold shadow-xl justify-center"
              >
                <Calendar className="w-5 h-5" />
                <span>Plan Custom Itinerary</span>
              </button>

              <a
                href="#contact"
                className="btn-glass py-4 px-8 text-sm justify-center"
              >
                <span>Contact Us Now</span>
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
