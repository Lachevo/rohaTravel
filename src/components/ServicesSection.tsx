'use client';

import React, { useState } from 'react';
import Image from 'next/image';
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

  return (
    <section id="services" className="py-24 bg-[#F7FAFA] relative">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Main Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="section-badge">
            <Compass className="w-4 h-4 text-[#2E4A5E]" />
            Bespoke Travel Solutions
          </span>
          <h2 className="section-title">
            Tailored Experiences Designed For Discerning Travelers
          </h2>
          <p className="section-description mx-auto">
            From international European getaways and ancient spiritual pilgrimages to world-class medical travel and high-adrenaline adventure, Roha Travel delivers end-to-end excellence.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-16">
          {[
            { id: 'all', label: 'All Offerings' },
            { id: 'international', label: 'International Tours' },
            { id: 'pilgrimage', label: 'Pilgrimage Tours' },
            { id: 'ethiopia', label: 'Ethiopian Heritage' },
            { id: 'medical', label: 'Medical Tourism' },
            { id: 'adventure', label: 'Adventure Travel' },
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
                <h3 className="text-2xl font-bold font-heading text-[#1E3342]">International Tours</h3>
                <p className="text-sm text-[#566C7B]">Curated European getaways with full luxury concierge support</p>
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
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">Featured Destination</span>
                    <h4 className="text-xl font-bold font-heading">Italy & The Amalfi Riviera</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    Experience Rome&apos;s ancient majesty, Florence&apos;s Renaissance art, and romantic coastal retreats along Positano and Capri.
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Guided Vatican & Colosseum access</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Private wine tasting in Tuscany</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> 5-Star Boutique accommodation</li>
                  </ul>
                  <button 
                    onClick={() => onSelectService('Italy European Tour')}
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>Inquire Package</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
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
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">Classical Luxury</span>
                    <h4 className="text-xl font-bold font-heading">Paris & French Riviera</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    Walk the Champs-Élysées, admire Versailles palace, and soak in the sun at Nice and Cannes with VIP handling.
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Seine River luxury dinner cruise</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Express Schengen Visa assistance</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Personal shopping guide</li>
                  </ul>
                  <button 
                    onClick={() => onSelectService('France Tour')}
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>Inquire Package</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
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
                    <span className="text-xs uppercase tracking-widest font-semibold text-[#B5CDD1]">Historic Castles</span>
                    <h4 className="text-xl font-bold font-heading">Germany & Bavarian Alps</h4>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <p className="text-sm text-[#566C7B]">
                    Discover Munich, Neuschwanstein Castle, Berlin history, and scenic Alpine roads with tailored itineraries.
                  </p>
                  <ul className="space-y-2 text-xs font-medium text-[#2E4A5E]">
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Neuschwanstein fairytale tour</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Luxury train & chauffeur transfers</li>
                    <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Full multi-city itinerary</li>
                  </ul>
                  <button 
                    onClick={() => onSelectService('Germany Tour')}
                    className="w-full mt-2 btn-secondary justify-between text-xs py-3"
                  >
                    <span>Inquire Package</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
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
                  <span>Sacred Spiritual Journeys</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-bold font-heading leading-tight">
                  Regional Pilgrimage Tours: Holy Land Jerusalem
                </h3>
                <p className="text-white/80 text-base leading-relaxed">
                  Embark on a profound spiritual pilgrimage to the Holy Land of Jerusalem. Roha Travel coordinates every detail—from religious scholar guides and spiritual ceremonies to comfortable hotels and visa processing—allowing you to focus entirely on your faith and reflection.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                    <h4 className="font-bold text-white mb-1 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Old City & Golgotha
                    </h4>
                    <p className="text-xs text-white/70">Church of Holy Sepulchre, Via Dolorosa & Mount of Olives</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15">
                    <h4 className="font-bold text-white mb-1 text-sm flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#B5CDD1]" /> Bethlehem & Jordan River
                    </h4>
                    <p className="text-xs text-white/70">Church of Nativity & Holy Baptism site experiences</p>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={() => onSelectService('Jerusalem Pilgrimage')}
                    className="btn-mint py-4 px-8 text-sm font-bold shadow-lg"
                  >
                    <span>Reserve Pilgrimage Seat</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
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
                  <p className="text-xs font-semibold text-[#B5CDD1] uppercase tracking-wider">Group & Private Pilgrimages</p>
                  <p className="text-sm font-medium text-white">Full spiritual support with experienced Amharic & English guides.</p>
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
                <h3 className="text-2xl font-bold font-heading text-[#1E3342]">Ethiopian Heritage & Eco Tourism</h3>
                <p className="text-sm text-[#566C7B]">Immerse yourself in Ethiopia&apos;s 3,000-year history and untamed landscapes</p>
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
                    UNESCO World Heritage
                  </span>
                  <h4 className="text-3xl font-bold font-heading">Lalibela Rock-Hewn Churches</h4>
                  <p className="text-sm text-white/80 max-w-xl font-light">
                    Explore the 11 monolithic medieval churches carved out of solid volcanic rock—the 8th wonder of the ancient world.
                  </p>
                  <button 
                    onClick={() => onSelectService('Lalibela Tour')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#B5CDD1] hover:text-white pt-2"
                  >
                    <span>View Itinerary Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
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
                    Highland Wildlife Trek
                  </span>
                  <h4 className="text-2xl font-bold font-heading">Simien Mountains Park</h4>
                  <p className="text-sm text-white/80 font-light">
                    Trek alongside rare Gelada baboons, Ethiopian wolves, and dramatic 1,500m mountain escarpments.
                  </p>
                  <button 
                    onClick={() => onSelectService('Simien Mountains Trek')}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#B5CDD1] hover:text-white pt-2"
                  >
                    <span>View Itinerary Details</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Small Grid Cards: Axum, Gondar, Afar */}
              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Landmark className="w-5 h-5 text-[#B5CDD1]" />
                  <span>Axum Stelae Kingdom</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  Discover ancient obelisks, royal tombs, and the legendary resting sanctuary of the Ark of the Covenant.
                </p>
                <button onClick={() => onSelectService('Axum Tour')} className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>Explore Axum</span> <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Building2 className="w-5 h-5 text-[#B5CDD1]" />
                  <span>Gondar Royal Enclosure</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  Walk through Fasil Ghebbi, the Camelot of Africa, featuring 17th-century castles and imperial palaces.
                </p>
                <button onClick={() => onSelectService('Gondar Castle Tour')} className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>Explore Gondar</span> <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>

              <div className="md:col-span-4 bg-white p-6 rounded-2xl border border-[#E0EAEC] shadow-sm hover:shadow-md transition-all">
                <div className="flex items-center gap-3 text-[#2E4A5E] font-bold text-lg mb-2 font-heading">
                  <Compass className="w-5 h-5 text-[#B5CDD1]" />
                  <span>Afar & Danakil Depression</span>
                </div>
                <p className="text-xs text-[#566C7B] leading-relaxed mb-4">
                  Experience Earth&apos;s lowest volcanic salt desert, Erta Ale active lava lake, and neon hydrothermal springs.
                </p>
                <button onClick={() => onSelectService('Afar Expedition')} className="text-xs font-bold text-[#2E4A5E] hover:underline flex items-center gap-1">
                  <span>Explore Afar</span> <ArrowUpRight className="w-3 h-3" />
                </button>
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
                  <span>Global Healthcare Travel</span>
                </div>

                <h3 className="text-3xl font-bold font-heading text-[#1E3342]">
                  Medical Tourism in India
                </h3>

                <p className="text-sm text-[#566C7B] leading-relaxed">
                  Roha Travel provides compassionate, seamless medical travel coordination to premier JCI-accredited super-specialty hospitals in India (New Delhi, Mumbai, Bangalore). We handle everything so patients and families can focus entirely on recovery.
                </p>

                <div className="space-y-3 pt-2">
                  {[
                    { title: 'Hospital Coordination', desc: 'Direct doctor consultations and appointment priority with top surgeons.', icon: Building2 },
                    { title: 'Medical Visa Assistance', desc: 'Fast-track medical visa invitation letters and processing.', icon: FileCheck2 },
                    { title: 'Travel & Accommodation', desc: 'Flights, airport ambulance pick-ups, and patient-friendly hotels.', icon: Hotel },
                    { title: 'End-to-End Concierge', desc: 'Dedicated Amharic translator and 24/7 personal coordinator on site.', icon: HeartHandshake },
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

                <button 
                  onClick={() => onSelectService('India Medical Tourism')}
                  className="btn-primary text-xs py-3.5 px-7"
                >
                  <span>Request Medical Desk Consultation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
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
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2E4A5E]">Trusted Medical Partner Network</p>
                  <p className="text-xs text-[#566C7B]">Partnered with Apollo Hospitals, Fortis Healthcare, Max Healthcare & Manipal.</p>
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
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="bg-[#B5CDD1] text-[#13222E] text-xs font-bold px-3 py-1 rounded-full">High-Aerial Thrill</span>
                  <h4 className="text-2xl font-bold font-heading text-white mt-1">Sky High Freedom</h4>
                </div>
              </div>

              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 border border-[#B5CDD1]/40 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
                  <Wind className="w-4 h-4" />
                  <span>Extreme & Aerial Sports</span>
                </div>

                <h3 className="text-3xl font-bold font-heading">
                  Adventure Tourism: Paramotoring & Paragliding
                </h3>

                <p className="text-white/80 text-sm leading-relaxed">
                  Soar high above breathtaking Ethiopian rift valleys and mountain ranges with certified international flight instructors. Experience the adrenaline of tandem paramotoring and thermal paragliding with top-grade safety equipment.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                    <h4 className="font-bold text-[#B5CDD1] text-base mb-1">Tandem Paragliding</h4>
                    <p className="text-xs text-white/70">Silent glide over lush mountain peaks with seasoned pilots.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/10 border border-white/10">
                    <h4 className="font-bold text-[#B5CDD1] text-base mb-1">Paramotoring Flights</h4>
                    <p className="text-xs text-white/70">Powered flight exploration over lakes and scenic valleys.</p>
                  </div>
                </div>

                <button 
                  onClick={() => onSelectService('Adventure Paragliding')}
                  className="btn-mint py-3.5 px-7 text-xs font-bold"
                >
                  <span>Book Adventure Expedition</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
