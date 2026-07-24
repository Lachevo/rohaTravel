'use client';

import React from 'react';
import { CheckCircle, Clock, Phone, MessageCircle, Star, ArrowLeft, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface BookingConfirmationProps {
  referenceNumber: string;
  destination: string;
  travelers: string;
  travelStyle: string;
  name: string;
  phone: string;
  onClose: () => void;
}

export default function BookingConfirmation({
  referenceNumber,
  destination,
  travelers,
  travelStyle,
  name,
  phone,
  onClose,
}: BookingConfirmationProps) {
  const { t } = useLanguage();
  const whatsappNumber = '+251911611111';
  const whatsappMessage = encodeURIComponent(
    `Hello Roha Travel! My booking reference is ${referenceNumber}. I submitted a trip plan request for ${destination}. Name: ${name}, Phone: ${phone}.`
  );

  return (
    <div className="p-6 md:p-8 space-y-6">
      {/* Success Header */}
      <div className="text-center space-y-3">
        <div className="relative inline-block">
          <div className="w-20 h-20 bg-gradient-to-br from-[#2E4A5E] to-[#1E3342] rounded-full flex items-center justify-center mx-auto shadow-xl">
            <CheckCircle className="w-10 h-10 text-[#B5CDD1]" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#B5CDD1] rounded-full flex items-center justify-center">
            <Sparkles className="w-3.5 h-3.5 text-[#1E3342]" />
          </div>
        </div>
        <div>
          <h4 className="text-xl font-bold text-[#1E3342] font-heading">{t.confirmation.title}</h4>
          <p className="text-sm text-[#566C7B] mt-1">
            {t.confirmation.subtitle}
          </p>
        </div>
      </div>

      {/* Reference Number */}
      <div className="bg-gradient-to-r from-[#EBF3F4] to-[#F7FAFA] border border-[#B5CDD1] rounded-2xl p-4 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-[#566C7B] mb-1">{t.confirmation.refLabel}</p>
        <p className="text-2xl font-bold text-[#2E4A5E] font-heading tracking-wider">{referenceNumber}</p>
        <p className="text-[10px] text-[#566C7B] mt-1">{t.confirmation.refSub}</p>
      </div>

      {/* Booking Summary */}
      <div className="bg-white border border-[#E0EAEC] rounded-2xl p-4 space-y-3">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">{t.confirmation.summaryTitle}</h5>
        <div className="space-y-2">
          {[
            { label: t.confirmation.destination, value: destination },
            { label: t.confirmation.travelers, value: travelers },
            { label: t.confirmation.style, value: travelStyle },
            { label: t.confirmation.name, value: name },
            { label: t.confirmation.phone, value: phone },
          ].map((item) => (
            <div key={item.label} className="flex items-start justify-between gap-4">
              <span className="text-xs text-[#566C7B] shrink-0">{item.label}</span>
              <span className="text-xs font-semibold text-[#1E3342] text-right">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* What Happens Next */}
      <div className="space-y-2">
        <h5 className="text-xs font-bold uppercase tracking-wider text-[#566C7B]">{t.confirmation.nextStepsTitle}</h5>
        <div className="space-y-3">
          {[
            { icon: Clock, step: '1', title: t.confirmation.step1Title, desc: t.confirmation.step1Desc, time: t.confirmation.step1Time },
            { icon: Phone, step: '2', title: t.confirmation.step2Title, desc: t.confirmation.step2Desc, time: t.confirmation.step2Time },
            { icon: Star, step: '3', title: t.confirmation.step3Title, desc: t.confirmation.step3Desc, time: t.confirmation.step3Time },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-[#F7FAFA] border border-[#E0EAEC]">
              <div className="w-7 h-7 rounded-full bg-[#2E4A5E] text-white flex items-center justify-center text-xs font-bold shrink-0">
                {item.step}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#1E3342]">{item.title}</p>
                  <span className="text-[10px] text-[#B5CDD1] font-semibold shrink-0">{item.time}</span>
                </div>
                <p className="text-[11px] text-[#566C7B] mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] text-white text-sm font-bold hover:bg-[#1ebe59] transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{t.confirmation.whatsappBtn}</span>
        </a>
        <button
          onClick={onClose}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#F7FAFA] border border-[#E0EAEC] text-[#2E4A5E] text-sm font-bold hover:bg-[#EBF3F4] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.confirmation.closeBtn}</span>
        </button>
      </div>
    </div>
  );
}
