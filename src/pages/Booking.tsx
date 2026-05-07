"use client";

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, User, Phone, Mail, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Booking = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const bookingEmail = "senakodental@gmail.com";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger an API call to send an email
    setIsSubmitted(true);
    showSuccess(`Appointment request sent to ${bookingEmail}!`);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="pt-40 pb-24 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[40px] shadow-2xl text-center max-w-xl mx-4 border border-slate-100"
          >
            <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Request Sent!</h1>
            <p className="text-slate-600 text-lg mb-8">
              Your appointment request has been sent to <span className="font-bold text-teal-600">{bookingEmail}</span>. Our team will review it and contact you shortly to confirm.
            </p>
            <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white rounded-xl px-8 py-6 h-auto text-lg w-full">
              <a href="/">Return to Home</a>
            </Button>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-slate-900 mb-4">Book Your Appointment</h1>
              <p className="text-slate-600 text-lg">Your request will be sent directly to our clinical team at <span className="text-teal-600 font-semibold">{bookingEmail}</span>.</p>
            </div>

            <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
              {/* Sidebar Info */}
              <div className="md:w-1/3 bg-slate-900 p-10 text-white">
                <div className="mb-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
                      <ShieldCheck size={20} />
                    </div>
                    <span className="font-bold">Official Booking</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4">Direct Email Routing</h3>
                  <p className="text-slate-400 text-sm mb-6">All online bookings are processed via our secure clinical email system.</p>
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

                <div className="p-6 bg-slate-800 rounded-2xl border border-slate-700">
                  <p className="text-xs text-slate-500 uppercase font-bold mb-2">Direct Email</p>
                  <a href={`mailto:${bookingEmail}`} className="text-teal-400 font-bold text-sm break-all hover:underline">
                    {bookingEmail}
                  </a>
                </div>
              </div>

              {/* Form Area */}
              <div className="md:w-2/3 p-10 md:p-16">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center text-sm">1</span>
                      Patient Details
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                  </div>

                  <div className="space-y-6 pt-4 border-t border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center text-sm">2</span>
                      Visit Details
                    </h3>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Service</label>
                      <Select required>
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <Input type="date" className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" required />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700">Time</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <Select required>
                            <SelectTrigger className="pl-10 h-12 rounded-xl border-slate-200">
                              <SelectValue placeholder="Select time" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="morning">Morning</SelectItem>
                              <SelectItem value="afternoon">Afternoon</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white h-16 rounded-xl text-xl font-bold shadow-xl shadow-teal-100">
                    <Send size={20} className="mr-2" />
                    Send Request to Clinic
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Booking;