'use client';

import React, { useState } from 'react';
import Logo from './Logo';
import { X, Calendar, MapPin, Users, Send, CheckCircle, Sparkles } from 'lucide-react';

interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function TripPlannerModal({ isOpen, onClose, initialService = '' }: TripPlannerModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const [destination, setDestination] = useState(initialService || 'Europe (Italy, France, Germany)');
  const [travelers, setTravelers] = useState('2 Adults');
  const [budget, setBudget] = useState('Premium Luxury');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#13222E]/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E0EAEC] text-[#0E1A24]">
        
        {/* Modal Header */}
        <div className="bg-[#2E4A5E] text-white p-6 md:p-8 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white hover:text-[#2E4A5E] text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center justify-between mb-4">
            <Logo variant="full" size="sm" />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B5CDD1]/20 text-[#B5CDD1] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interactive Builder</span>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold font-heading">Plan Your Roha Travel Journey</h3>
          <p className="text-xs text-[#EBF3F4]/80 font-light mt-1">Select your travel preferences and our advisor will construct a tailored package.</p>
        </div>

        <div className="p-6 md:p-8">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-[#EBF3F4] text-[#2E4A5E] rounded-full flex items-center justify-center mx-auto border border-[#B5CDD1]">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-xl font-bold text-[#1E3342] font-heading">Request Submitted!</h4>
              <p className="text-sm text-[#566C7B]">
                Your travel plan has been assigned to a senior concierge advisor. We will call you within 2 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">Target Destination</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E] bg-white font-medium"
                >
                  <option value="Europe (Italy, France, Germany)">Europe (Italy, France, Germany)</option>
                  <option value="Jerusalem Holy Land Pilgrimage">Jerusalem Holy Land Pilgrimage</option>
                  <option value="Ethiopia Heritage (Lalibela, Simien, Afar)">Ethiopia Heritage (Lalibela, Simien, Afar)</option>
                  <option value="India Medical Tourism">India Medical Tourism Desk</option>
                  <option value="Adventure Paragliding Expedition">Adventure Paragliding Expedition</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">Travelers</label>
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
                  <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">Travel Style</label>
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
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#E0EAEC] text-sm focus:outline-none focus:border-[#2E4A5E]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#566C7B] uppercase tracking-wider mb-1">Phone Number (Required for Callback)</label>
                <input
                  type="tel"
                  required
                  placeholder="+251 911 000 000"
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
                <span>Request Custom Proposal</span>
              </button>

            </form>
          )}
        </div>

      </div>
    </div>
  );
}
