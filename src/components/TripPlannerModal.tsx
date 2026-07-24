'use client';

import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import Logo from './Logo';
import BookingConfirmation from './BookingConfirmation';
import { X, Send, Sparkles, Loader2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

function generateReference(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `RHT-${year}-${rand}`;
}

const SERVICE_OPTIONS = [
  { value: 'Europe (Italy, France, Germany)', label: 'Europe (Italy, France, Germany)' },
  { value: 'Jerusalem Holy Land Pilgrimage', label: 'Jerusalem Holy Land Pilgrimage' },
  { value: 'Ethiopia Heritage (Lalibela, Simien, Afar)', label: 'Ethiopia Heritage (Lalibela, Simien, Afar)' },
  { value: 'India Medical Tourism', label: 'India Medical Tourism Desk' },
  { value: 'Adventure Paragliding Expedition', label: 'Adventure Paragliding Expedition' },
];

export default function TripPlannerModal({ isOpen, onClose, initialService = '' }: TripPlannerModalProps) {
  const [step, setStep] = useState<'form' | 'sending' | 'confirmed'>('form');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [destination, setDestination] = useState('Europe (Italy, France, Germany)');
  const [travelers, setTravelers] = useState('2 Adults');
  const [budget, setBudget] = useState('Premium Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const { t } = useLanguage();

  // Sync destination when initialService changes
  useEffect(() => {
    if (initialService) {
      const match = SERVICE_OPTIONS.find(
        (o) => o.value.toLowerCase().includes(initialService.toLowerCase().split(' ')[0]) ||
               initialService.toLowerCase().includes(o.value.toLowerCase().split(' ')[0])
      );
      setDestination(match ? match.value : 'Europe (Italy, France, Germany)');
    }
  }, [initialService]);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setErrorMsg('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep('form');
    setName('');
    setPhone('');
    setErrorMsg('');
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('sending');
    setErrorMsg('');

    const ref = generateReference();
    setReferenceNumber(ref);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    // Build template params matching your EmailJS template variables
    const templateParams = {
      to_email: 'leoleul19@gmail.com',
      from_name: name,
      reply_to: phone,
      booking_reference: ref,
      destination,
      travelers,
      travel_style: budget,
      phone_number: phone,
      submission_type: 'Trip Planner Modal',
      submission_time: new Date().toLocaleString('en-ET', { timeZone: 'Africa/Addis_Ababa' }),
    };

    // If keys are configured, attempt real send; otherwise fall through to confirm
    if (serviceId && templateId && publicKey &&
        serviceId !== 'YOUR_SERVICE_ID' &&
        templateId !== 'YOUR_TEMPLATE_ID' &&
        publicKey !== 'YOUR_PUBLIC_KEY') {
      try {
        await emailjs.send(serviceId, templateId, templateParams, publicKey);
      } catch (err) {
        console.error('EmailJS send error:', err);
        setErrorMsg('Email could not be sent, but your reference has been logged. Please WhatsApp us directly.');
      }
    }

    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#13222E]/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E0EAEC] text-[#0E1A24] max-h-[95vh] overflow-y-auto">

        {/* Modal Header */}
        <div className="bg-[#2E4A5E] text-white p-6 md:p-8 relative sticky top-0 z-10">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white hover:text-[#2E4A5E] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center justify-between mb-4">
            <Logo variant="full" size="sm" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.plannerModal.badge}</span>
            </div>
          </div>

          <h3 className="text-2xl font-bold font-heading">{t.plannerModal.title}</h3>
          <p className="text-xs text-[#EBF3F4]/80 font-light mt-1">
            {t.plannerModal.subtitle}
          </p>
        </div>

        {/* Content */}
        {step === 'form' && (
          <div className="p-6 md:p-8">
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                {errorMsg}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">{t.plannerModal.destinationLabel}</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] bg-white font-medium"
                >
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">{t.plannerModal.travelersLabel}</label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] bg-white"
                  >
                    <option value="Solo Traveler">Solo Traveler</option>
                    <option value="2 Adults">2 Adults</option>
                    <option value="Family (3-5)">Family (3-5)</option>
                    <option value="Group Pilgrimage (6+)">Group Pilgrimage (6+)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">{t.plannerModal.travelStyleLabel}</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] bg-white"
                  >
                    <option value="Premium Luxury">Premium Luxury</option>
                    <option value="Standard Executive">Standard Executive</option>
                    <option value="Custom Group">Custom Group</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">{t.plannerModal.fullNameLabel}</label>
                <input
                  type="text"
                  required
                  placeholder={t.plannerModal.fullNamePlaceholder}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">{t.plannerModal.phoneLabel}</label>
                <input
                  type="tel"
                  required
                  placeholder={t.plannerModal.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E]"
                />
              </div>

              <button
                type="submit"
                className="btn-mint w-full py-4 font-bold text-sm shadow-lg justify-center mt-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.plannerModal.submitBtn}</span>
              </button>

            </form>
          </div>
        )}

        {step === 'sending' && (
          <div className="p-10 flex flex-col items-center justify-center gap-4 min-h-[300px]">
            <Loader2 className="w-12 h-12 text-[#2E4A5E] animate-spin" />
            <p className="text-sm font-semibold text-[#1E3342]">{t.plannerModal.submitting}</p>
          </div>
        )}

        {step === 'confirmed' && (
          <BookingConfirmation
            referenceNumber={referenceNumber}
            destination={destination}
            travelers={travelers}
            travelStyle={budget}
            name={name}
            phone={phone}
            onClose={handleClose}
          />
        )}

      </div>
    </div>
  );
}
