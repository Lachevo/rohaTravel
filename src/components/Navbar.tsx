'use client';

import React, { useState, useEffect } from 'react';
import Logo from './Logo';
import { Menu, X, PhoneCall, Compass, CalendarCheck } from 'lucide-react';

interface NavbarProps {
  onOpenPlanner: () => void;
}

export default function Navbar({ onOpenPlanner }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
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
        <a href="#home" className="flex items-center text-white no-underline focus:outline-none">
          <Logo variant="full" size={isScrolled ? 'md' : 'lg'} />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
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

        {/* Action Button & Contact info */}
        <div className="hidden lg:flex items-center gap-4">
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
            <span>Plan My Trip</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-white p-2 focus:outline-none rounded-lg bg-white/10 border border-white/20"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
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
              Plan My Trip
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
