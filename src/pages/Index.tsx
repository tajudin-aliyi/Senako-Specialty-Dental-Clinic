"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import TrustIndicators from '@/components/home/TrustIndicators';
import VideoShowcase from '@/components/home/VideoShowcase';
import BeforeAfterShowcase from '@/components/home/BeforeAfterShowcase';
import ServicesPreview from '@/components/home/ServicesPreview';
import BeforeAfter from '@/components/home/BeforeAfter';
import Testimonials from '@/components/home/Testimonials';
import AppointmentCTA from '@/components/home/AppointmentCTA';
import SmileAssessment from '@/components/home/SmileAssessment';
import BlogPreview from '@/components/home/BlogPreview';
import NewsletterSignup from '@/components/home/NewsletterSignup';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { MapPin, Clock, Phone } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <VideoShowcase />
        <BeforeAfterShowcase />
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
                <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">The Senako Difference</h2>
                <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">A New Standard of Dental Comfort</p>
                <div className="space-y-8">
                  {[
                    { title: "Specialty Expertise", desc: "Our clinic focuses on specialized dental care, ensuring you receive the highest level of clinical precision." },
                    { title: "Modern Technology", desc: "We use the latest diagnostic and treatment equipment available in Addis Ababa." },
                    { title: "Patient-Centered Care", desc: "Your comfort and health are our top priorities. We listen to your needs and tailor our treatments." }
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
        <NewsletterSignup />
        <AppointmentCTA />

        {/* Location Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1 space-y-8">
                <div>
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">Visit Our Clinic</h2>
                  <p className="text-slate-600 mb-8">Located on Gabon St in Addis Ababa, our clinic is easily accessible with a professional and welcoming environment.</p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Location</h4>
                      <p className="text-slate-600">Gabon St, Addis Ababa 6895, Ethiopia</p>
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
                      <h4 className="font-bold text-slate-900">Contact Number</h4>
                      <p className="text-teal-600 font-bold">0935207720</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-2 h-[450px] rounded-[40px] overflow-hidden shadow-xl border border-slate-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.553447165171!2d38.7636155!3d9.0109295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cef6c8f4459%3A0xb10ed6d9b5050c93!2sGabon%20St%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1633000000000!5m2!1sen!2set" 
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