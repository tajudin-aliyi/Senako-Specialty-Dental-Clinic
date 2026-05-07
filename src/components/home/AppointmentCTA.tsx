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
    showSuccess("Appointment request sent to specialist!");
  };

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* ... existing sidebar content ... */}

          {/* Form Area */}
          <div className="md:w-2/3 p-10 md:p-16">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" placeholder="Your Name" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" placeholder="0935207720" required />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Service Needed</label>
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

              {/* Refined button */}
              <Button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 h-auto text-lg font-bold shadow-xl shadow-teal-100 transition-transform duration-200 ease-out transform hover:scale-105"
              >
                Get Specialist Dr
              </Button>

              <p className="text-center text-slate-500 text-sm">Fast response within 15 minutes during working hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentCTA;