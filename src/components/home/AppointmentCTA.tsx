"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Phone, User, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const AppointmentCTA = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Appointment request sent to specialist!");
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          {/* Sidebar Info */}
          <div className="lg:w-1/3 bg-slate-900 p-10 text-white">
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
                  <ShieldCheck size={20} />
                </div>
                <span className="font-bold">Quick Booking</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Fast Track Your Appointment</h3>
              <p className="text-slate-400 text-sm mb-6">Fill out the form and our specialist will contact you within 15 minutes during working hours.</p>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li className="flex gap-3">
                  <CheckCircle2 size={16} className="text-teal-400 shrink-0" />
                  Verified by Senako Dental
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 size={16} className="text-teal-400 shrink-0" />
                  Priority response
                </li>
              </ul>
            </div>
          </div>

          {/* Form Area */}
          <div className="lg:w-2/3 p-10 md:p-16 bg-white">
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
                  <SelectTrigger className="h-12 rounded-xl border-slate-200">
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="whitening">Teeth Whitening</SelectItem>
                    <SelectItem value="implants">Dental Implants</SelectItem>
                    <SelectItem value="checkup">General Checkup</SelectItem>
                    <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 h-auto text-lg font-bold shadow-xl shadow-teal-100 hover:scale-105 transition-transform"
              >
                Get Specialist Dr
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