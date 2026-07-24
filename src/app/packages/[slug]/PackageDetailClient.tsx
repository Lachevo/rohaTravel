'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Package } from '@/lib/packages';
import TripPlannerModal from '@/components/TripPlannerModal';
import { useLanguage } from '@/context/LanguageContext';
import {
  ArrowLeft,
  CheckCircle2,
  X,
  Clock,
  Users,
  Star,
  MapPin,
  ArrowUpRight,
  Calendar,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface Props {
  pkg: Package;
}

export default function PackageDetailClient({ pkg }: Props) {
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [expandedDay, setExpandedDay] = useState<number | null>(0);
  const { t } = useLanguage();

  return (
    <>
      <main className="min-h-screen bg-[#F7FAFA]">

        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
          <Image
            src={pkg.heroImage}
            alt={pkg.heroAlt}
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1A24]/90 via-[#0E1A24]/40 to-[#0E1A24]/20" />

          {/* Back nav */}
          <Link
            href="/#services"
            className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold hover:bg-white/20 transition-colors border border-white/20"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.packagePage.backToServices}
          </Link>

          {/* Badge */}
          <div className="absolute top-6 right-6">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B5CDD1] text-[#1E3342] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              {pkg.badge}
            </span>
          </div>

          {/* Hero text */}
          <div className="absolute bottom-10 left-0 right-0 px-6 md:px-16 max-w-5xl mx-auto">
            <p className="text-[#B5CDD1] text-xs uppercase tracking-widest font-semibold mb-2">{pkg.mapRegion}</p>
            <h1 className="text-3xl md:text-5xl font-bold font-heading text-white leading-tight mb-3">{pkg.title}</h1>
            <p className="text-white/80 text-sm md:text-base max-w-2xl">{pkg.tagline}</p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-4 mt-6">
              {[
                { icon: Clock, label: pkg.duration },
                { icon: Users, label: pkg.travelers },
                { icon: MapPin, label: pkg.mapRegion },
                { icon: Star, label: `${pkg.rating} / 5.0` },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                  <stat.icon className="w-3.5 h-3.5 text-[#B5CDD1]" />
                  <span className="text-xs text-white font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Body ─────────────────────────────────────────────────────── */}
        <div className="container mx-auto px-4 md:px-8 py-16 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Left column — main content */}
            <div className="lg:col-span-2 space-y-14">

              {/* Overview */}
              <section>
                <h2 className="text-2xl font-bold font-heading text-[#1E3342] mb-4">{t.packagePage.overview}</h2>
                <p className="text-[#566C7B] leading-relaxed">{pkg.overview}</p>

                {/* Highlights */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {pkg.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2 p-3 bg-white rounded-xl border border-[#E0EAEC]">
                      <CheckCircle2 className="w-4 h-4 text-[#2E4A5E] shrink-0 mt-0.5" />
                      <span className="text-xs font-medium text-[#1E3342]">{h}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Day-by-Day Itinerary */}
              <section>
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded-xl bg-[#2E4A5E] text-white">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold font-heading text-[#1E3342]">{t.packagePage.itinerary}</h2>
                </div>

                <div className="relative space-y-3">
                  {/* Vertical line */}
                  <div className="absolute left-5 top-6 bottom-6 w-0.5 bg-[#E0EAEC] hidden md:block" />

                  {pkg.itinerary.map((day, idx) => (
                    <div
                      key={day.day}
                      className="relative bg-white border border-[#E0EAEC] rounded-2xl overflow-hidden shadow-sm"
                    >
                      <button
                        onClick={() => setExpandedDay(expandedDay === idx ? null : idx)}
                        className="w-full flex items-center gap-4 p-5 text-left hover:bg-[#F7FAFA] transition-colors"
                      >
                        {/* Day badge */}
                        <div className="w-10 h-10 rounded-full bg-[#2E4A5E] text-white flex items-center justify-center text-xs font-bold shrink-0 z-10">
                          {day.day}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[10px] uppercase tracking-widest text-[#B5CDD1] font-bold">{t.packagePage.day} {day.day}</p>
                          <h3 className="text-sm font-bold text-[#1E3342] leading-snug">{day.title}</h3>
                        </div>
                        {expandedDay === idx
                          ? <ChevronUp className="w-4 h-4 text-[#566C7B] shrink-0" />
                          : <ChevronDown className="w-4 h-4 text-[#566C7B] shrink-0" />}
                      </button>
                      {expandedDay === idx && (
                        <div className="px-5 pb-5 pt-0">
                          <div className="pl-14">
                            <p className="text-sm text-[#566C7B] leading-relaxed">{day.description}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Included / Excluded */}
              <section>
                <h2 className="text-2xl font-bold font-heading text-[#1E3342] mb-6">{t.packagePage.included} &amp; {t.packagePage.excluded}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl border border-[#E0EAEC] p-6 space-y-3">
                    <h3 className="text-sm font-bold text-[#2E4A5E] uppercase tracking-wider flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4" /> {t.packagePage.included}
                    </h3>
                    <ul className="space-y-2">
                      {pkg.included.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#1E3342]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B5CDD1] shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-white rounded-2xl border border-[#E0EAEC] p-6 space-y-3">
                    <h3 className="text-sm font-bold text-[#566C7B] uppercase tracking-wider flex items-center gap-2">
                      <X className="w-4 h-4" /> {t.packagePage.excluded}
                    </h3>
                    <ul className="space-y-2">
                      {pkg.excluded.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-[#566C7B]">
                          <X className="w-3.5 h-3.5 text-red-300 shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

            </div>

            {/* Right column — pricing + CTA sticky */}
            <div className="space-y-6 lg:sticky lg:top-8 lg:self-start">

              {/* Pricing Tiers */}
              <div className="bg-white rounded-2xl border border-[#E0EAEC] shadow-sm p-6 space-y-4">
                <h2 className="text-lg font-bold font-heading text-[#1E3342]">{t.packagePage.selectPackage}</h2>
                <div className="space-y-4">
                  {pkg.pricing.map((tier, i) => (
                    <div
                      key={i}
                      className={`rounded-xl p-4 border-2 transition-all ${
                        tier.highlight
                          ? 'border-[#2E4A5E] bg-[#EBF3F4]'
                          : 'border-[#E0EAEC] bg-[#F7FAFA]'
                      }`}
                    >
                      {tier.highlight && (
                        <span className="inline-block text-[10px] uppercase tracking-widest font-bold text-[#2E4A5E] bg-[#B5CDD1]/40 px-2 py-0.5 rounded-full mb-2">
                          {t.packagePage.mostPopular}
                        </span>
                      )}
                      <div className="flex items-end justify-between mb-3">
                        <h3 className="text-sm font-bold text-[#1E3342]">{tier.label}</h3>
                        <div className="text-right">
                          {tier.currency && <span className="text-xs text-[#566C7B]">{tier.currency} </span>}
                          <span className="text-xl font-bold text-[#2E4A5E]">{tier.price}</span>
                          {tier.currency && <span className="text-xs text-[#566C7B]">{t.packagePage.perPerson}</span>}
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {tier.features.map((f, fi) => (
                          <li key={fi} className="flex items-center gap-2 text-xs text-[#566C7B]">
                            <CheckCircle2 className="w-3 h-3 text-[#B5CDD1] shrink-0" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => setPlannerOpen(true)}
                className="btn-primary w-full py-4 text-sm font-bold shadow-lg"
              >
                <span>{t.packagePage.planThisTrip}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <p className="text-center text-xs text-[#566C7B]">
                {t.packagePage.freeConsultation}
              </p>

              {/* Contact quick links */}
              <div className="bg-[#1E3342] rounded-2xl p-5 text-white space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B5CDD1]">{t.packagePage.needHelp}</p>
                <a
                  href="https://wa.me/251911611111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#B5CDD1] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  WhatsApp Us
                </a>
                <a
                  href="tel:+251911611111"
                  className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#B5CDD1] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  +251-91-161-1111
                </a>
                <a
                  href="mailto:info@roha-travels.com"
                  className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#B5CDD1] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                  info@roha-travels.com
                </a>
              </div>

            </div>
          </div>
        </div>
      </main>

      <TripPlannerModal
        isOpen={plannerOpen}
        onClose={() => setPlannerOpen(false)}
        initialService={pkg.title}
      />
    </>
  );
}
