"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, ArrowRight, CreditCard, ShieldCheck, Wallet } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: "cosmetic",
      title: "Cosmetic Dentistry",
      image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800",
      desc: "Transform your smile with our aesthetic treatments designed to enhance your natural beauty.",
      benefits: ["Customized smile design", "Minimally invasive", "Natural-looking results"],
      faqs: [
        { q: "How long does a smile makeover take?", a: "It depends on the procedures, but most can be completed in 2-3 visits." },
        { q: "Are cosmetic procedures painful?", a: "We use advanced numbing techniques to ensure total comfort." }
      ]
    },
    {
      id: "implants",
      title: "Dental Implants",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
      desc: "The gold standard for replacing missing teeth, restoring both function and aesthetics permanently.",
      benefits: ["Looks and feels like natural teeth", "Prevents bone loss", "Lifetime solution"],
      faqs: [
        { q: "Am I a candidate for implants?", a: "Most adults with healthy gums and enough bone are candidates." },
        { q: "What is the recovery time?", a: "Initial healing takes a few days, while full integration takes a few months." }
      ]
    },
    {
      id: "ortho",
      title: "Orthodontics & Invisalign",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      desc: "Straighten your teeth discreetly and comfortably with our modern orthodontic solutions.",
      benefits: ["Clear, removable aligners", "Faster treatment times", "Improved oral health"],
      faqs: [
        { q: "How long do I wear aligners each day?", a: "For best results, aligners should be worn 20-22 hours a day." },
        { q: "Is Invisalign as effective as braces?", a: "Yes, for most cases, Invisalign provides excellent results." }
      ]
    }
  ];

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
              Complete Dental Solutions <br />
              <span className="text-teal-600">For Every Smile</span>
            </motion.h1>
            <p className="text-slate-600 text-lg">
              We offer a comprehensive range of premium dental services using the latest technology to ensure the best outcomes for our patients.
            </p>
          </div>

          <div className="space-y-32 mb-32">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col lg:items-center gap-16 ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2"
                >
                  <div className="relative">
                    <img src={service.image} alt={service.title} className="rounded-[40px] shadow-2xl w-full h-[500px] object-cover" />
                    <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-3xl shadow-xl hidden md:block">
                      <p className="text-teal-600 font-bold text-2xl">99%</p>
                      <p className="text-slate-500 text-sm">Success Rate</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="lg:w-1/2"
                >
                  <h2 className="text-3xl font-bold text-slate-900 mb-6">{service.title}</h2>
                  <p className="text-slate-600 text-lg mb-8 leading-relaxed">{service.desc}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {service.benefits.map((benefit, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="text-teal-600" size={20} />
                        <span className="text-slate-700 font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-10">
                    <h4 className="font-bold text-slate-900 mb-4">Frequently Asked Questions</h4>
                    <Accordion type="single" collapsible className="w-full">
                      {service.faqs.map((faq, i) => (
                        <AccordionItem key={i} value={`item-${i}`} className="border-slate-100">
                          <AccordionTrigger className="text-left font-semibold text-slate-800 hover:text-teal-600">
                            {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-slate-600">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>

                  <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-6 h-auto text-lg">
                    <Link to="/booking" className="flex items-center gap-2">
                      Book Consultation
                      <ArrowRight size={20} />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            ))}
          </div>

          {/* Pricing & Insurance Section */}
          <section className="bg-slate-50 rounded-[40px] p-10 md:p-20">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Transparent Pricing & Insurance</h2>
              <p className="text-slate-600">We believe in honest, upfront pricing with no hidden fees. We work with most major insurance providers to maximize your benefits.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
                  <ShieldCheck size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-4">Insurance Accepted</h4>
                <p className="text-slate-600 text-sm leading-relaxed">We accept all major PPO insurance plans. Our team handles all the paperwork for you.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center mb-6">
                  <Wallet size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-4">Flexible Financing</h4>
                <p className="text-slate-600 text-sm leading-relaxed">0% interest payment plans available through CareCredit and Sunbit for larger treatments.</p>
              </div>
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                  <CreditCard size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-4">Membership Plan</h4>
                <p className="text-slate-600 text-sm leading-relaxed">No insurance? Join our in-house membership plan for significant savings on all services.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Services;