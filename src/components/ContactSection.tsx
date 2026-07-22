'use client';

import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Twitter,
  Globe,
  Sparkles
} from 'lucide-react';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'International Europe Tours',
    travelers: '1-2 Travelers',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'International Europe Tours',
        travelers: '1-2 Travelers',
        message: ''
      });
      setFormSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-[#F7FAFA] relative">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="section-badge">
            <Mail className="w-4 h-4 text-[#2E4A5E]" />
            Connect With Us
          </span>
          <h2 className="section-title">
            Start Planning Your Extraordinary Journey
          </h2>
          <p className="section-description mx-auto">
            Our expert advisors are ready to tailor your travel experience down to the finest detail. Reach out to us via form, phone, or visit our office.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details & Office info */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-white p-8 rounded-3xl border border-[#E0EAEC] shadow-md space-y-6">
              <h3 className="text-2xl font-bold font-heading text-[#1E3342]">Roha Travel Headquarters</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-[#EBF3F4] text-[#2E4A5E] shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">Office Address</h4>
                    <a href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0E1A24] mt-0.5 hover:text-[#2E4A5E] transition-colors inline-block">
                      Addis Ababa, Ethiopia
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-[#EBF3F4] text-[#2E4A5E] shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">Telephone & WhatsApp</h4>
                    <p className="text-sm font-semibold text-[#0E1A24] mt-0.5">
                      <a href="tel:+251911611111" className="hover:text-[#2E4A5E] transition-colors">+251-91-161-1111</a> / <a href="tel:+251911888666" className="hover:text-[#2E4A5E] transition-colors">+251-91-188-8666</a><br />
                      <a href="tel:+251913118414" className="hover:text-[#2E4A5E] transition-colors">+251-91-311-8414</a> / <a href="tel:+251978231313" className="hover:text-[#2E4A5E] transition-colors">+251-97-823-1313</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-[#EBF3F4] text-[#2E4A5E] shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">Email Address</h4>
                    <a href="mailto:info@roha-travels.com" className="text-sm font-semibold text-[#0E1A24] mt-0.5 hover:text-[#2E4A5E] transition-colors inline-block">
                      info@roha-travels.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-[#EBF3F4] text-[#2E4A5E] shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">Business Hours</h4>
                    <p className="text-sm font-semibold text-[#0E1A24] mt-0.5">
                      Mon - Sat: 8:30 AM - 6:00 PM (EAT)<br />24/7 Emergency Medical Support
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-[#E0EAEC]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#566C7B] mb-3">Follow Roha Travel</h4>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Facebook, href: '#' },
                    { icon: Instagram, href: '#' },
                    { icon: Linkedin, href: '#' },
                    { icon: Twitter, href: '#' },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      className="p-3 rounded-full bg-[#EBF3F4] text-[#2E4A5E] hover:bg-[#2E4A5E] hover:text-white transition-all duration-300"
                    >
                      <s.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>

            </div>

            {/* Styled Google Maps Placeholder */}
            <a href="https://maps.google.com/?q=Addis+Ababa,+Ethiopia" target="_blank" rel="noopener noreferrer" className="relative h-64 rounded-3xl overflow-hidden shadow-md border border-[#E0EAEC] bg-[#1E3342] flex items-center justify-center text-center p-6 block group hover:shadow-xl transition-all cursor-pointer">
              {/* Map grid aesthetic */}
              <div className="absolute inset-0 bg-[radial-gradient(#B5CDD1_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
              
              <div className="relative z-10 space-y-2">
                <div className="w-12 h-12 rounded-full bg-[#B5CDD1] text-[#13222E] flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-white text-base font-heading">Roha Travel Headquarters</h4>
                <p className="text-xs text-[#B5CDD1]">Addis Ababa, Ethiopia</p>
                <span className="inline-block text-[10px] uppercase font-bold text-white/60 pt-1 group-hover:text-white transition-colors">Open Interactive Google Map</span>
              </div>
            </a>

          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 rounded-3xl border border-[#E0EAEC] shadow-xl">
            <h3 className="text-2xl font-bold font-heading text-[#1E3342] mb-2">Send Us a Message</h3>
            <p className="text-xs text-[#566C7B] mb-8">Fill out the details below and an itinerary specialist will contact you within 4 hours.</p>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-[#EBF3F4] text-center space-y-4 border border-[#B5CDD1]">
                <div className="w-14 h-14 bg-[#2E4A5E] text-white rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-[#1E3342] font-heading">Inquiry Received Successfully!</h4>
                <p className="text-sm text-[#566C7B]">
                  Thank you for reaching out to Roha Travel. Our senior travel advisor will contact you shortly with your customized proposal.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-2">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Abebe Bikila"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-2">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-2">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+251 911 000 000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-2">Travel Service Interest</label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] transition-colors bg-white"
                    >
                      <option value="International Europe Tours">International Europe Tours</option>
                      <option value="Jerusalem Pilgrimage">Jerusalem Holy Land Pilgrimage</option>
                      <option value="Ethiopian Tourism">Ethiopian Heritage & Eco Tours</option>
                      <option value="India Medical Tourism">India Medical Tourism</option>
                      <option value="Paramotoring & Paragliding">Paramotoring & Paragliding</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-2">Your Message / Travel Request</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your planned travel dates, preferences, number of travelers, or specific requests..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] transition-colors resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-4 text-sm font-bold shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Travel Inquiry</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
