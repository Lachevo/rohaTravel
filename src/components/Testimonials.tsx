'use client';

import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      name: 'Dr. Samuel Tadesse',
      role: 'Cardiac Surgery Patient Traveler',
      trip: 'Medical Tourism to India',
      text: 'Roha Travel took complete care of my father’s complex valve replacement journey to Apollo Delhi. From visa approvals within 48 hours to airport pick-ups and hospital liaison, they turned a stressful situation into a smooth healing experience.',
      stars: 5,
      date: 'June 2026'
    },
    {
      id: 2,
      name: 'Bethlehem Alemu',
      role: 'Family Vacationer',
      trip: 'European Tour (Italy & France)',
      text: 'Our 10-day vacation to Rome, Florence, and Paris was meticulously organized! The hotels were exquisite, transfers were seamless, and we never had to worry about a single detail. Roha Travel is truly top class.',
      stars: 5,
      date: 'May 2026'
    },
    {
      id: 3,
      name: 'Deacon Yared Bekele',
      role: 'Pilgrimage Group Leader',
      trip: 'Jerusalem Holy Land Pilgrimage',
      text: 'Leading our parish group of 24 pilgrims to Jerusalem with Roha Travel was a divine blessing. The spiritual guides were knowledgeable, the hotels near the Old City were ideal, and the visa process was effortless.',
      stars: 5,
      date: 'April 2026'
    },
    {
      id: 4,
      name: 'Eleni Kassa',
      role: 'Eco Adventure Enthusiast',
      trip: 'Simien Mountains & Lalibela Expedition',
      text: 'As an Ethiopian diaspora returning after 12 years, showing my children Lalibela and Simien Mountains through Roha Travel was unforgettable. Their local expertise and luxury vehicles made all the difference.',
      stars: 5,
      date: 'March 2026'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => clearInterval(timer);
  }, [reviews.length]);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-24 bg-gradient-to-b from-[#13222E] to-[#1E3342] text-white relative overflow-hidden">
      
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B5CDD1]/10 rounded-full blur-3xl"></div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-[#B5CDD1]/30 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-4 h-4" />
            <span>Verified Traveler Stories</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-heading">
            Stories From Our Valued Journeys
          </h2>

          <p className="text-[#EBF3F4]/80 text-base font-light max-w-xl mx-auto">
            Read authentic experiences shared by travelers who trusted Roha Travel with their international holidays, pilgrimages, and medical trips.
          </p>
        </div>

        {/* Testimonials Carousel Display */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-[#2E4A5E]/80 backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-[#B5CDD1]/30 shadow-2xl min-h-[340px] flex flex-col justify-between">
            
            <Quote className="w-12 h-12 text-[#B5CDD1]/40 absolute top-8 right-8 pointer-events-none" />

            <div className="space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(reviews[currentIndex].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              <p className="text-lg md:text-xl text-white font-light leading-relaxed italic">
                &quot;{reviews[currentIndex].text}&quot;
              </p>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/15">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-white text-lg tracking-wide">{reviews[currentIndex].name}</h4>
                  <p className="text-xs text-[#B5CDD1] font-medium">{reviews[currentIndex].role}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-[#B5CDD1] border border-white/10">
                    {reviews[currentIndex].trip}
                  </span>
                  <span className="text-xs text-white/50">{reviews[currentIndex].date}</span>
                </div>
              </div>

              {/* Navigation controls & dot indicators */}
              <div className="flex items-center justify-between pt-2">
                {/* Carousel Indicators */}
                <div className="flex items-center gap-2">
                  {reviews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        currentIndex === index ? 'w-8 bg-[#B5CDD1]' : 'w-2.5 bg-white/20 hover:bg-white/40'
                      }`}
                      aria-label={`Go to review ${index + 1}`}
                    />
                  ))}
                </div>

                {/* Arrow Navigation */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevReview}
                    className="p-3 rounded-full bg-white/10 hover:bg-[#B5CDD1] hover:text-[#13222E] text-white transition-colors"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextReview}
                    className="p-3 rounded-full bg-white/10 hover:bg-[#B5CDD1] hover:text-[#13222E] text-white transition-colors"
                    aria-label="Next review"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

