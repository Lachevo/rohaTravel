'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Camera, X, Maximize2, MapPin, Tag } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface GalleryItem {
  id: number;
  titleKey: string;
  category: 'europe' | 'jerusalem' | 'india' | 'lalibela' | 'axum' | 'afar' | 'adventure';
  location: string;
  image: string;
  span: string;
  descriptionKey: string;
}

export default function DestinationGallery() {
  const { t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const items: GalleryItem[] = [
    {
      id: 1,
      titleKey: t.gallery.items.i1Title,
      category: 'europe',
      location: t.gallery.items.i1Loc,
      image: '/hero_bg.jpg',
      span: 'md:col-span-8 md:row-span-2 h-[420px]',
      descriptionKey: t.gallery.items.i1Desc
    },
    {
      id: 2,
      titleKey: t.gallery.items.i2Title,
      category: 'lalibela',
      location: t.gallery.items.i2Loc,
      image: '/lalibela.jpg',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i2Desc
    },
    {
      id: 3,
      titleKey: t.gallery.items.i3Title,
      category: 'jerusalem',
      location: t.gallery.items.i3Loc,
      image: '/jerusalem.jpg',
      span: 'md:col-span-4 md:row-span-2 h-[420px]',
      descriptionKey: t.gallery.items.i3Desc
    },
    {
      id: 4,
      titleKey: t.gallery.items.i4Title,
      category: 'adventure',
      location: t.gallery.items.i4Loc,
      image: '/simien.jpg',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i4Desc
    },
    {
      id: 5,
      titleKey: t.gallery.items.i5Title,
      category: 'india',
      location: t.gallery.items.i5Loc,
      image: '/india.jpg',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i5Desc
    },
    {
      id: 6,
      titleKey: t.gallery.items.i6Title,
      category: 'adventure',
      location: t.gallery.items.i6Loc,
      image: '/paragliding.jpg',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i6Desc
    },
    {
      id: 7,
      titleKey: t.gallery.items.i7Title,
      category: 'europe',
      location: t.gallery.items.i7Loc,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i7Desc
    },
    {
      id: 8,
      titleKey: t.gallery.items.i8Title,
      category: 'axum',
      location: t.gallery.items.i8Loc,
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i8Desc
    },
    {
      id: 9,
      titleKey: t.gallery.items.i9Title,
      category: 'afar',
      location: t.gallery.items.i9Loc,
      image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=800&q=80',
      span: 'md:col-span-4 md:row-span-1 h-[250px]',
      descriptionKey: t.gallery.items.i9Desc
    }
  ];

  const filters = [
    { id: 'all', label: t.gallery.filterAll },
    { id: 'europe', label: t.gallery.filterEurope },
    { id: 'jerusalem', label: t.gallery.filterJerusalem },
    { id: 'lalibela', label: t.gallery.filterLalibela },
    { id: 'axum', label: t.gallery.filterAxum },
    { id: 'afar', label: t.gallery.filterAfar },
    { id: 'india', label: t.gallery.filterIndia },
    { id: 'adventure', label: t.gallery.filterAdventure },
  ];

  const filteredItems = selectedFilter === 'all'
    ? items
    : items.filter(item => item.category === selectedFilter);

  return (
    <section id="destinations" className="py-24 bg-[#F7FAFA]">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="section-badge">
            <Camera className="w-4 h-4 text-[#2E4A5E]" />
            {t.gallery.badge}
          </span>
          <h2 className="section-title">
            {t.gallery.title}
          </h2>
          <p className="section-description mx-auto">
            {t.gallery.description}
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                selectedFilter === filter.id
                  ? 'bg-[#2E4A5E] text-white shadow-md'
                  : 'bg-white text-[#566C7B] hover:bg-[#EBF3F4] border border-[#E0EAEC]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-min">
          {filteredItems.map(item => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer shadow-md border border-[#E0EAEC] ${item.span}`}
            >
              <Image
                src={item.image}
                alt={item.titleKey}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#13222E]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
              
              <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <div className="flex items-center gap-2 text-[#B5CDD1] text-xs font-semibold uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{item.location}</span>
                </div>
                <h3 className="text-xl font-bold font-heading">{item.titleKey}</h3>
                <p className="text-xs text-white/80 line-clamp-1 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.descriptionKey}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeItem && (
          <div className="fixed inset-0 z-50 bg-[#13222E]/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
            <div className="relative max-w-4xl w-full bg-[#1E3342] rounded-3xl overflow-hidden border border-[#B5CDD1]/30 text-white shadow-2xl">
              
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-4 right-4 z-20 p-3 rounded-full bg-black/40 text-white hover:bg-white hover:text-[#13222E] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative h-[450px]">
                <Image
                  src={activeItem.image}
                  alt={activeItem.titleKey}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8 space-y-3">
                <div className="flex items-center gap-2 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
                  <Tag className="w-4 h-4" />
                  <span>{activeItem.category} • {activeItem.location}</span>
                </div>
                <h3 className="text-2xl font-bold font-heading text-white">{activeItem.titleKey}</h3>
                <p className="text-sm text-white/80 font-light leading-relaxed">{activeItem.descriptionKey}</p>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
