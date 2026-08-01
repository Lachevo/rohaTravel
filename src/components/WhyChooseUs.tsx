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
  Sparkles 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function WhyChooseUs() {
  const { t } = useLanguage();
  const w = t.whyChooseUs;

  const features = [
    { icon: Users,     title: w.f1Title, subtitle: w.f1Sub, description: w.f1Desc, badge: w.f1Badge },
    { icon: Compass,   title: w.f2Title, subtitle: w.f2Sub, description: w.f2Desc, badge: w.f2Badge },
    { icon: Tag,       title: w.f3Title, subtitle: w.f3Sub, description: w.f3Desc, badge: w.f3Badge },
    { icon: FileCheck, title: w.f4Title, subtitle: w.f4Sub, description: w.f4Desc, badge: w.f4Badge },
    { icon: Headphones,title: w.f5Title, subtitle: w.f5Sub, description: w.f5Desc, badge: w.f5Badge },
    { icon: Handshake, title: w.f6Title, subtitle: w.f6Sub, description: w.f6Desc, badge: w.f6Badge },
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
            <span>{w.badge}</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold font-heading leading-tight">
            {w.title}
          </h2>

          <p className="text-[#EBF3F4]/80 text-base md:text-lg font-light max-w-2xl mx-auto">
            {w.description}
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
                  <span className="text-[11px] font-semibold text-white/50">{w.rohaStd}</span>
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
