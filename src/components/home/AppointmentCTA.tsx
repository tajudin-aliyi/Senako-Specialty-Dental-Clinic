"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Phone, User, Mail, MessageSquare } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const AppointmentCTA = () => {
  const bookingEmail = "senakodental@gmail.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess(`Booking request sent to ${bookingEmail}!`);
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-10 md:p-16 flex flex-col justify-center">
            <h2 className="text-teal-400 font-bold tracking-wider uppercase text-sm mb-4">Ready for a better smile?</h2>
            <p className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">Schedule Your Visit Today</p>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Your request will be sent directly to <span className="text-teal-400 font-semibold">{bookingEmail}</span> for immediate processing by our specialists.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-teal-400">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Call Us</p>
                  <p className="font-bold">0935207720</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-green-400">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase font-bold">Email Us</p>
                  <p className="font-bold text-sm break-all">{bookingEmail}</p>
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
                    <Input className="bg-slate-900 border-slate-700 text-white pl-10 h-12 rounded-xl focus:ring-teal-500" placeholder="Your Name" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                    <Input className="bg-slate-900 border-slate-700 text-white pl-10 h-12 rounded-xl focus:ring-teal-500" placeholder="0935207720" required />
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

              <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white h-14 rounded-xl text-lg font-bold shadow-lg shadow-teal-900/20">
                Send Request to {bookingEmail}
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