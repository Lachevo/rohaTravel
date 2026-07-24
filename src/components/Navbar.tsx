'use client';

import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, PhoneCall, Compass, CalendarCheck, Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface NavbarProps {
  onOpenPlanner: () => void;
}

export default function Navbar({ onOpenPlanner }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '/#home' },
    { name: t.nav.about, href: '/#about' },
    { name: t.nav.services, href: '/#services' },
    { name: t.nav.destinations, href: '/#destinations' },
    { name: t.nav.testimonials, href: '/#testimonials' },
    { name: t.nav.contact, href: '/#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'shadow-xl py-1 border-b border-white/10'
        : 'bg-gradient-to-b from-[#2C4257]/90 to-transparent py-2'
        }`}
      style={isScrolled ? { backgroundColor: '#2C4257' } : undefined}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/#home" className="flex items-center text-white no-underline focus:outline-none">
          <Logo variant="full" size={isScrolled ? 'md' : 'lg'} />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-white/90 hover:text-[#B5CDD1] text-sm font-medium transition-colors duration-200 no-underline tracking-wide hover:translate-y-[-1px]"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button, Phone & Language Switcher */}
        <div className="hidden lg:flex items-center gap-4">

          {/* Language Switcher Pill */}
          <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 p-1">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                language === 'en'
                  ? 'bg-[#B5CDD1] text-[#13222E] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('am')}
              className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                language === 'am'
                  ? 'bg-[#B5CDD1] text-[#13222E] shadow-sm'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              አማ
            </button>
          </div>

          <a
            href="tel:+251911611111"
            className="flex items-center gap-2 text-xs text-[#B5CDD1] font-medium no-underline hover:text-white transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-[#B5CDD1]" />
            <span>+251-91-161-1111</span>
          </a>

          <button
            onClick={onOpenPlanner}
            className="btn-mint text-xs py-2.5 px-5 shadow-md flex items-center gap-2"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t.nav.planTrip}</span>
          </button>
        </div>

        {/* Mobile menu + language toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full border border-white/20 p-0.5 text-xs">
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                language === 'en' ? 'bg-[#B5CDD1] text-[#13222E]' : 'text-white/80'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('am')}
              className={`px-2 py-0.5 rounded-full font-bold transition-all ${
                language === 'am' ? 'bg-[#B5CDD1] text-[#13222E]' : 'text-white/80'
              }`}
            >
              አማ
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2 focus:outline-none rounded-lg bg-white/10 border border-white/20"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1E3342] border-b border-[#B5CDD1]/30 px-6 py-6 space-y-4 animate-fade-in">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/90 hover:text-[#B5CDD1] font-medium text-base py-2 border-b border-white/10"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPlanner();
              }}
              className="btn-mint w-full justify-center text-sm py-3"
            >
              <Compass className="w-4 h-4" />
              {t.nav.planTrip}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
