'use client';

import React from 'react';
import Logo from './Logo';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#13222E] text-white pt-20 pb-10 border-t border-[#B5CDD1]/20">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Company Bio */}
          <div className="lg:col-span-2 space-y-6">
            <Logo variant="full" size="lg" />

            <p className="text-xs text-white/70 font-light leading-relaxed max-w-sm">
              {t.footer.desc}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#B5CDD1]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.footer.license}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B5CDD1] font-heading">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5 text-xs text-white/80 font-light">
              <li><a href="#home" className="hover:text-[#B5CDD1] transition-colors">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-[#B5CDD1] transition-colors">{t.nav.about}</a></li>
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.nav.services}</a></li>
              <li><a href="#destinations" className="hover:text-[#B5CDD1] transition-colors">{t.nav.destinations}</a></li>
              <li><a href="#testimonials" className="hover:text-[#B5CDD1] transition-colors">{t.nav.testimonials}</a></li>
              <li><a href="#contact" className="hover:text-[#B5CDD1] transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Travel Offerings */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B5CDD1] font-heading">{t.footer.specializations}</h4>
            <ul className="space-y-2.5 text-xs text-white/80 font-light">
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.footer.spec1}</a></li>
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.footer.spec2}</a></li>
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.footer.spec3}</a></li>
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.footer.spec4}</a></li>
              <li><a href="#services" className="hover:text-[#B5CDD1] transition-colors">{t.footer.spec5}</a></li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#B5CDD1] font-heading">{t.footer.contactDirect}</h4>
            <div className="space-y-3 text-xs text-white/80 font-light flex flex-col items-start">
              <a href="tel:+251911611111" className="flex items-center gap-2 hover:text-[#B5CDD1] transition-colors">
                <Phone className="w-4 h-4 text-[#B5CDD1]" />
                <span>+251-91-161-1111 / +251-91-188-8666</span>
              </a>
              <a href="mailto:info@roha-travels.com" className="flex items-center gap-2 hover:text-[#B5CDD1] transition-colors">
                <Mail className="w-4 h-4 text-[#B5CDD1]" />
                <span>info@roha-travels.com</span>
              </a>
              <a href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-[#B5CDD1] transition-colors text-left">
                <MapPin className="w-4 h-4 text-[#B5CDD1] shrink-0 mt-0.5" />
                <span>Addis Ababa, Ethiopia</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 font-light gap-4">
          <p>© {new Date().getFullYear()} {t.footer.rights}</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">{t.footer.privacy}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.terms}</a>
            <a href="#" className="hover:text-white transition-colors">{t.footer.cookies}</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
