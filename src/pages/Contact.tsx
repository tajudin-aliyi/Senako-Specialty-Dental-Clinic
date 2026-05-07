"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { User, Phone, Mail, MapPin, Clock, MessageSquare, Send } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Message sent! We'll get back to you shortly.");
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold text-slate-900 mb-6"
            >
              Get In <span className="text-teal-600">Touch</span>
            </motion.h1>
            <p className="text-slate-600 text-lg">
              Have questions or ready to book? We're here to help. Reach out via any of the channels below or fill out the form.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
            {/* Contact Info Cards */}
            <div className="space-y-6">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-teal-600 mb-6">
                  <Phone size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Call Us</h4>
                <p className="text-slate-600 mb-1">Main: 0935207720</p>
                <p className="text-slate-600">Specialty Care: 0935207720</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-teal-600 mb-6">
                  <Mail size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Email Us</h4>
                <p className="text-slate-600 mb-1">senakodental@gmail.com</p>
              </div>
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-green-500 mb-6">
                  <MessageSquare size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Social Media</h4>
                <p className="text-slate-600 mb-4">Follow us for updates and dental tips.</p>
                <div className="flex gap-4">
                  <a href="https://www.instagram.com/senako_dental/" target="_blank" rel="noopener noreferrer" className="text-teal-600 font-bold hover:underline">Instagram</a>
                  <a href="https://www.facebook.com/100091350520548/about/" target="_blank" rel="noopener noreferrer" className="text-teal-600 font-bold hover:underline">Facebook</a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[40px] shadow-2xl shadow-slate-100 border border-slate-100">
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Send Us a Message</h3>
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
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <Input type="email" className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" placeholder="your@email.com" required />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <Input className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" placeholder="0935207720" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Subject</label>
                    <Input className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-teal-500" placeholder="How can we help?" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Message</label>
                  <Textarea className="min-h-[150px] rounded-xl border-slate-200 focus:ring-teal-500" placeholder="Tell us more about your needs..." required />
                </div>
                <Button type="submit" className="w-full md:w-auto bg-teal-600 hover:bg-teal-700 text-white h-14 rounded-xl text-lg font-bold">
                  <Send size={20} className="mr-2" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          {/* Map & Hours */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2 h-[500px] rounded-[40px] overflow-hidden shadow-xl border border-slate-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.553447165171!2d38.7636155!3d9.0109295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef6c8f4459%3A0xb10ed6d9b5050c93!2sGabon%20St%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1633000000000!5m2!1sen!2set" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
            <div className="bg-slate-900 p-10 rounded-[40px] text-white">
              <h3 className="text-2xl font-bold mb-8">Clinic Hours</h3>
              <div className="space-y-6">
                {[
                  { day: "Monday", hours: "8:00 AM - 7:00 PM" },
                  { day: "Tuesday", hours: "8:00 AM - 7:00 PM" },
                  { day: "Wednesday", hours: "8:00 AM - 7:00 PM" },
                  { day: "Thursday", hours: "8:00 AM - 7:00 PM" },
                  { day: "Friday", hours: "8:00 AM - 7:00 PM" },
                  { day: "Saturday", hours: "9:00 AM - 2:00 PM" },
                  { day: "Sunday", hours: "Closed" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-slate-800 pb-4 last:border-0 last:pb-0">
                    <span className="font-medium text-slate-400">{item.day}</span>
                    <span className="font-bold">{item.hours}</span>
                  </div>
                ))}
              </div>
              <div className="mt-10 p-6 bg-slate-800 rounded-2xl border border-slate-700">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                  <span className="text-sm font-bold text-teal-400 uppercase tracking-wider">Location</span>
                </div>
                <p className="text-sm text-slate-400">Gabon St, Addis Ababa, Ethiopia</p>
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

export default Contact;