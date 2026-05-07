"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Phone, User, MessageSquare } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const AppointmentCTA = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Booking request sent! We'll contact you shortly.");
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
            <h2 className="text-teal-400 font-bold tracking-wider uppercase text-sm mb-4">Ready for a better smile?</h2>
            <p className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">Schedule Your Visit Today</p>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Take the first step towards a healthier, more confident smile. Our team is ready to provide you with the premium care you deserve.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-teal-400">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Call Us</p>
                  <p className="font-bold">(123) 456-7890</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-green-400">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">WhatsApp</p>
                  <p className="font-bold">Quick Booking</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 bg-slate-800/50 p-10 md:p-16 border-l border-slate-800">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <Input className="bg-slate-900 border-slate-700 text-white pl-10 h-12 rounded-xl focus:ring-teal-500" placeholder="John Doe" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <Input className="bg-slate-900 border-slate-700 text-white pl-10 h-12 rounded-xl focus:ring-teal-500" placeholder="(123) 456-7890" required />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Service Needed</label>
                <Select>
                  <SelectTrigger className="bg-slate-900 border-slate-700 text-white h-12 rounded-xl">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700 text-white">
                    <SelectItem value="whitening">Teeth Whitening</SelectItem>
                    <SelectItem value="implants">Dental Implants</SelectItem>
                    <SelectItem value="checkup">General Checkup</SelectItem>
                    <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Preferred Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <Input type="date" className="bg-slate-900 border-slate-700 text-white pl-10 h-12 rounded-xl focus:ring-teal-500" required />
                </div>
              </div>

              <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white h-14 rounded-xl text-lg font-bold shadow-lg shadow-teal-900/20">
                Book My Appointment
              </Button>
              <p className="text-center text-slate-500 text-sm">Fast response within 15 minutes during working hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentCTA;