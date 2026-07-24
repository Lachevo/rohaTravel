'use client';

import React, { useState } from 'react';
import { ArrowRight, Compass, ShieldCheck, MapPin, Search, Sparkles, Award, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface HeroProps {
  onOpenPlanner: () => void;
}

export default function Hero({ onOpenPlanner }: HeroProps) {
  const [selectedDestination, setSelectedDestination] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const { t } = useLanguage();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const destinationsEl = document.getElementById('destinations');
    if (destinationsEl) {
      destinationsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#13222E]">
      {/* Background Image with Dark Steel Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 transform scale-105"
        style={{ backgroundImage: `url('/hero_bg.jpg')` }}
      >
        {/* Layered Gradient Overlay using Brand Colors */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#13222E]/95 via-[#2E4A5E]/80 to-[#13222E]/85"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#B5CDD1]/20 via-transparent to-transparent"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          
          {/* Luxury Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#B5CDD1]/30 text-[#B5CDD1] text-xs md:text-sm font-medium uppercase tracking-widest animate-fade-in">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>{t.hero.badge}</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-heading leading-tight tracking-tight drop-shadow-md">
            {t.hero.titleMain} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B5CDD1] via-white to-[#B5CDD1]">{t.hero.titleSub}</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg md:text-xl text-[#EBF3F4]/90 max-w-3xl mx-auto font-light leading-relaxed">
            {t.hero.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a href="#destinations" className="btn-mint w-full sm:w-auto text-base py-4 px-8 shadow-xl hover:scale-105">
              <span>{t.hero.exploreBtn}</span>
              <Compass className="w-5 h-5" />
            </a>

            <a href="#contact" className="btn-glass w-full sm:w-auto text-base py-4 px-8">
              <span>{t.hero.contactBtn}</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Interactive Search / Filter Bar */}
          <div className="pt-8">
            <form onSubmit={handleSearch} className="bg-white/95 backdrop-blur-xl p-4 md:p-6 rounded-2xl md:rounded-full shadow-2xl border border-[#B5CDD1]/40 text-left max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              
              <div className="flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r border-gray-200">
                <MapPin className="w-5 h-5 text-[#2E4A5E]" />
                <div className="w-full">
                  <label className="block text-xs uppercase font-bold text-[#566C7B] tracking-wider">{t.hero.destLabel}</label>
                  <select 
                    value={selectedDestination}
                    onChange={(e) => setSelectedDestination(e.target.value)}
                    className="w-full text-sm font-semibold text-[#0E1A24] bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="">{t.hero.allDestinations}</option>
                    <option value="europe">Europe (Italy, France, Germany)</option>
                    <option value="jerusalem">Jerusalem (Pilgrimage)</option>
                    <option value="ethiopia">Ethiopia (Heritage & Parks)</option>
                    <option value="india">India (Medical Tourism)</option>
                    <option value="adventure">Adventure (Paragliding)</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 px-3 py-2 border-b sm:border-b-0 sm:border-r border-gray-200">
                <Globe className="w-5 h-5 text-[#2E4A5E]" />
                <div className="w-full">
                  <label className="block text-xs uppercase font-bold text-[#566C7B] tracking-wider">{t.hero.categoryLabel}</label>
                  <select 
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full text-sm font-semibold text-[#0E1A24] bg-transparent focus:outline-none cursor-pointer"
                  >
                    <option value="">{t.hero.allCategories}</option>
                    <option value="leisure">Leisure & International</option>
                    <option value="spiritual">Spiritual Pilgrimage</option>
                    <option value="cultural">Ethiopian Cultural Heritage</option>
                    <option value="medical">Medical Travel</option>
                    <option value="adventure">Thrill & Adventure</option>
                  </select>
                </div>
              </div>

              <div>
                <button type="submit" className="btn-primary w-full py-3.5 px-6 rounded-xl sm:rounded-full text-sm font-bold flex items-center justify-center gap-2">
                  <Search className="w-4 h-4" />
                  <span>{t.hero.searchBtn}</span>
                </button>
              </div>

            </form>
          </div>

          {/* Quick Trust Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Award className="w-5 h-5 text-[#B5CDD1]" />
              <span className="text-sm font-medium">{t.hero.trust1}</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/90">
              <ShieldCheck className="w-5 h-5 text-[#B5CDD1]" />
              <span className="text-sm font-medium">{t.hero.trust2}</span>
            </div>
            <div className="flex items-center justify-center gap-3 text-white/90">
              <Compass className="w-5 h-5 text-[#B5CDD1]" />
              <span className="text-sm font-medium">{t.hero.trust3}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
