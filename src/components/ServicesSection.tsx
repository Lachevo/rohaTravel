'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { 
  Plane, 
  Church, 
  Landmark, 
  Stethoscope, 
  Wind, 
  CheckCircle2, 
  ArrowUpRight, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  HeartHandshake,
  Compass,
  Building2,
  FileCheck2,
  Hotel,
  Car
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'international' | 'pilgrimage' | 'ethiopia' | 'medical' | 'adventure'>('all');
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-[#F7FAFA] relative">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="section-badge">
            <Compass className="w-4 h-4 text-[#2E4A5E]" />
            {t.services.badge}
          </span>
          <h2 className="section-title">
            {t.services.title}
          </h2>
          <p className="section-description mx-auto">
            {t.services.description}
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-16">
          {[
            { id: 'all', label: t.services.tabs.all },
            { id: 'international', label: t.services.tabs.international },
            { id: 'pilgrimage', label: t.services.tabs.pilgrimage },
            { id: 'ethiopia', label: t.services.tabs.ethiopia },
            { id: 'medical', label: t.services.tabs.medical },
            { id: 'adventure', label: t.services.tabs.adventure },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-[#2E4A5E] text-white shadow-md scale-105'
                  : 'bg-white text-[#566C7B] hover:bg-[#EBF3F4] hover:text-[#2E4A5E] border border-[#E0EAEC]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* --- SERVICE CATEGORY 1: INTERNATIONAL TOURS --- */}
        {(activeTab === 'all' || activeTab === 'international') && (
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-[#2E4A5E] text-white shadow-md">
                <Plane className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#1E3342]">{t.services.intl.heading}</h3>
                <p className="text-sm text-[#566C7B]">{t.services.intl.subheading}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Italy */}
              <div className="group bg-white rounded-2xl overflow-hidden border border-[#E0EAEC] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src="/hero_bg.jpg" 
                    alt="Italy Travel - Amalfi Coast" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#2E4A5E]">
                    7 - 12 Days
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">{t.services.intl.italy.badge}</span>
                    <h4 className="text-xl font-bold font-heading">{t.services.intl.italy.title}</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    {t.services.intl.italy.description}
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.italy.f1}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.italy.f2}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.italy.f3}</li>
                  </ul>
                  <Link
                    href="/packages/italy"
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>{t.services.intl.italy.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* France */}
              <div className="group bg-white rounded-2xl overflow-hidden border border-[#E0EAEC] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80" 
                    alt="France - Paris & French Riviera" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#2E4A5E]">
                    8 - 14 Days
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">{t.services.intl.france.badge}</span>
                    <h4 className="text-xl font-bold font-heading">{t.services.intl.france.title}</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    {t.services.intl.france.description}
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.france.f1}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.france.f2}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.france.f3}</li>
                  </ul>
                  <Link
                    href="/packages/france"
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>{t.services.intl.france.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Germany & Central Europe */}
              <div className="group bg-white rounded-2xl overflow-hidden border border-[#E0EAEC] shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <Image 
                    src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80" 
                    alt="Germany & Bavaria Castles" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <span className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#2E4A5E]">
                    10 - 15 Days
                  </span>
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">{t.services.intl.germany.badge}</span>
                    <h4 className="text-xl font-bold font-heading">{t.services.intl.germany.title}</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    {t.services.intl.germany.description}
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.germany.f1}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.germany.f2}</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.intl.germany.f3}</li>
                  </ul>
                  <Link
                    href="/packages/germany"
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>{t.services.intl.germany.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- SERVICE CATEGORY 2: PILGRIMAGE TOURS --- */}
        {(activeTab === 'all' || activeTab === 'pilgrimage') && (
          <div className="mb-24 bg-gradient-to-r from-[#1E3342] to-[#2E4A5E] rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-[#B5CDD1]/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 border border-[#B5CDD1]/40 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
                  <Church className="w-4 h-4" />
                  <span>{t.services.pilg.badgeLabel}</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold font-heading leading-tight">
                  {t.services.pilg.heading}
                </h3>
                <p className="text-white/80 text-base leading-relaxed">
                  {t.services.pilg.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                    <h4 className="font-bold text-white mb-1 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.pilg.site1Title}
                    </h4>
                    <p className="text-xs text-white/70">{t.services.pilg.site1Desc}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                    <h4 className="font-bold text-white mb-1 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> {t.services.pilg.site2Title}
                    </h4>
                    <p className="text-xs text-white/70">{t.services.pilg.site2Desc}</p>
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href="/packages/jerusalem"
                    className="btn-mint py-4 px-8 text-sm font-bold shadow-lg"
                  >
                    <span>{t.services.pilg.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="relative h-96 lg:h-[450px] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
                <Image 
                  src="/jerusalem.jpg" 
                  alt="Jerusalem Sacred Pilgrimage" 
                  fill 
                  className="object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13222E]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20">
                  <p className="text-xs font-semibold text-[#B5CDD1] uppercase tracking-wider">{t.services.pilg.imgBadge}</p>
                  <p className="text-sm font-medium text-white">{t.services.pilg.imgDesc}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* --- SERVICE CATEGORY 3: ETHIOPIAN TOURISM --- */}
        {(activeTab === 'all' || activeTab === 'ethiopia') && (
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-2xl bg-[#2E4A5E] text-white shadow-md">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-heading text-[#1E3342]">{t.services.eth.heading}</h3>
                <p className="text-sm text-[#566C7B]">{t.services.eth.subheading}</p>
              </div>
            </div>

            {/* Asymmetrical Grid Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Lalibela - Large Feature */}
              <div className="md:col-span-7 group relative h-[420px] rounded-2xl overflow-hidden shadow-md">
                <Image 
                  src="/lalibela.jpg" 
                  alt="Lalibela Rock-Hewn Churches" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13222E]/90 via-[#13222E]/30 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#B5CDD1] text-[#13222E] text-xs font-bold">
                    {t.services.eth.lalibelaBadge}
                  </span>
                  <h4 className="text-3xl font-bold font-heading">{t.services.eth.lalibelaTitle}</h4>
                  <p className="text-sm text-white/80 max-w-xl font-light">
                    {t.services.eth.lalibelaDesc}
                  </p>
                  <Link
                    href="/packages/lalibela"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#B5CDD1] hover:text-white pt-2"
                  >
                    <span>{t.services.eth.lalibelaBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Simien Mountains - Tall Feature */}
              <div className="md:col-span-5 group relative h-[420px] rounded-2xl overflow-hidden shadow-md">
                <Image 
                  src="/simien.jpg" 
                  alt="Simien Mountains Escarpments" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13222E]/90 via-[#13222E]/30 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white space-y-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold">
                    {t.services.eth.simienBadge}
                  </span>
                  <h4 className="text-2xl font-bold font-heading">{t.services.eth.simienTitle}</h4>
                  <p className="text-sm text-white/80 font-light">
                    {t.services.eth.simienDesc}
                  </p>
                  <Link
                    href="/packages/simien"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#B5CDD1] hover:text-white pt-2"
                  >
                    <span>{t.services.eth.simienBtn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Small Grid Cards: Axum, Gondar, Afar */}
              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Landmark className="w-5 h-5 text-[#B5CDD1]" />
                  <span>{t.services.eth.axumTitle}</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  {t.services.eth.axumDesc}
                </p>
                <Link href="/packages/lalibela" onClick={() => {}} className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>{t.services.eth.axumBtn}</span> <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Building2 className="w-5 h-5 text-[#B5CDD1]" />
                  <span>{t.services.eth.gondarTitle}</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  {t.services.eth.gondarDesc}
                </p>
                <Link href="/packages/simien" className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>{t.services.eth.gondarBtn}</span> <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Compass className="w-5 h-5 text-[#B5CDD1]" />
                  <span>{t.services.eth.afarTitle}</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  {t.services.eth.afarDesc}
                </p>
                <Link href="/packages/lalibela" className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>{t.services.eth.afarBtn}</span> <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>

            </div>
          </div>
        )}

        {/* --- SERVICE CATEGORY 4: MEDICAL TOURISM --- */}
        {(activeTab === 'all' || activeTab === 'medical') && (
          <div className="mb-24 bg-white rounded-3xl p-8 md:p-12 border border-[#E0EAEC] shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF3F4] text-[#2E4A5E] text-xs font-bold uppercase tracking-wider">
                  <Stethoscope className="w-4 h-4 text-[#2E4A5E]" />
                  <span>{t.services.med.badgeLabel}</span>
                </div>

                <h3 className="text-3xl font-bold font-heading text-[#1E3342]">
                  {t.services.med.heading}
                </h3>

                <p className="text-sm text-[#566C7B] leading-relaxed">
                  {t.services.med.description}
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    { title: t.services.med.f1Title, desc: t.services.med.f1Desc, icon: Building2 },
                    { title: t.services.med.f2Title, desc: t.services.med.f2Desc, icon: FileCheck2 },
                    { title: t.services.med.f3Title, desc: t.services.med.f3Desc, icon: Hotel },
                    { title: t.services.med.f4Title, desc: t.services.med.f4Desc, icon: HeartHandshake },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F7FAFA] border border-[#E0EAEC]">
                      <item.icon className="w-5 h-5 text-[#2E4A5E] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-[#1E3342]">{item.title}</h4>
                        <p className="text-[11px] text-[#566C7B]">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                  <Link
                    href="/packages/india-medical"
                    className="btn-primary text-xs py-3.5 px-7"
                  >
                    <span>{t.services.med.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
              </div>

              <div className="lg:col-span-7 relative h-[450px] rounded-2xl overflow-hidden shadow-xl border border-[#E0EAEC]">
                <Image 
                  src="/india.jpg" 
                  alt="Medical Tourism India Hospitals" 
                  fill 
                  className="object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13222E]/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md text-[#1E3342] border border-[#E0EAEC]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E4A5E]">{t.services.med.partnerBadge}</p>
                  <p className="text-xs text-[#566C7B]">{t.services.med.partnerDesc}</p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* --- SERVICE CATEGORY 5: ADVENTURE TOURISM --- */}
        {(activeTab === 'all' || activeTab === 'adventure') && (
          <div className="bg-[#13222E] rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              
              <div className="relative h-[400px] rounded-2xl overflow-hidden border border-white/20">
                <Image 
                  src="/paragliding.jpg" 
                  alt="Paragliding and Paramotoring Adventure" 
                  fill 
                  className="object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <span className="bg-[#B5CDD1] text-[#13222E] text-xs font-bold px-3 py-1 rounded-full">{t.services.adv.imageBadge}</span>
                  <h4 className="text-2xl font-bold font-heading text-white mt-1">{t.services.adv.imageTitle}</h4>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 border border-[#B5CDD1]/40 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
                  <Wind className="w-4 h-4" />
                  <span>{t.services.adv.badgeLabel}</span>
                </div>

                <h3 className="text-3xl font-bold font-heading">
                  {t.services.adv.heading}
                </h3>

                <p className="text-white/80 text-sm leading-relaxed">
                  {t.services.adv.description}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                    <h4 className="font-bold text-[#B5CDD1] text-base mb-1">{t.services.adv.card1Title}</h4>
                    <p className="text-xs text-white/70">{t.services.adv.card1Desc}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                    <h4 className="font-bold text-[#B5CDD1] text-base mb-1">{t.services.adv.card2Title}</h4>
                    <p className="text-xs text-white/70">{t.services.adv.card2Desc}</p>
                  </div>
                </div>

                  <Link
                    href="/packages/adventure"
                    className="btn-mint py-3.5 px-7 text-xs font-bold"
                  >
                    <span>{t.services.adv.btn}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
