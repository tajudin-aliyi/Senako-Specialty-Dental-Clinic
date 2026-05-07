"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import TrustIndicators from '@/components/home/TrustIndicators';
import ServicesPreview from '@/components/home/ServicesPreview';
import BeforeAfter from '@/components/home/BeforeAfter';
import Testimonials from '@/components/home/Testimonials';
import AppointmentCTA from '@/components/home/AppointmentCTA';
import SmileAssessment from '@/components/home/SmileAssessment';
import BlogPreview from '@/components/home/BlogPreview';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { MapPin, Clock, Phone } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <ServicesPreview />
        <BeforeAfter />
        <SmileAssessment />
        <Testimonials />
        
        {/* Why Choose Us Section */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                  alt="Modern Clinic" 
                  className="rounded-[40px] shadow-2xl relative z-10"
                />
                <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-teal-600 rounded-[40px] -z-0 hidden md:block" />
              </div>
              <div>
                <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">The Lumina Difference</h2>
                <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">A New Standard of Dental Comfort</p>
                <div className="space-y-8">
                  {[
                    { title: "Pain-Free Philosophy", desc: "We use advanced numbing techniques and sedation options to ensure you never feel a thing." },
                    { title: "Transparent Pricing", desc: "No hidden costs. We provide detailed treatment plans and costs upfront before we begin." },
                    { title: "Personalized Care", desc: "You're not just a patient number. We take the time to listen to your concerns and goals." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center text-teal-600 shrink-0 font-bold text-xl">
                        0{i+1}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h4>
                        <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <BlogPreview />
        <AppointmentCTA />

        {/* Location Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit Our Clinic</h2>
                  <p className="text-slate-600 mb-8">Conveniently located in the heart of the medical district with ample free parking for all patients.</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Location</h4>
                      <p className="text-slate-600">123 Dental Plaza, Medical District, City 54321</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Working Hours</h4>
                      <p className="text-slate-600">Mon - Fri: 8:00 AM - 7:00 PM</p>
                      <p className="text-slate-600">Sat: 9:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Emergency Contact</h4>
                      <p className="text-teal-600 font-bold">(123) 999-0000</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2 h-[450px] rounded-[40px] overflow-hidden shadow-xl border border-slate-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019297165171!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050c93!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1633000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;