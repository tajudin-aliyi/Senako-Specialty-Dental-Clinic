"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Activity, Smile, Baby, Heart, Zap, Stethoscope } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ServicesPreview = () => {
  const services = [
    {
      icon: Sparkles,
      title: "Teeth Whitening",
      desc: "Brighten your smile by up to 8 shades in just one visit with our professional laser whitening.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Shield,
      title: "Dental Implants",
      desc: "Permanent, natural-looking solutions for missing teeth that restore function and confidence.",
      color: "bg-teal-50 text-teal-600"
    },
    {
      icon: Activity,
      title: "Braces & Invisalign",
      desc: "Straighten your teeth discreetly with clear aligners or modern orthodontic solutions.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Smile,
      title: "Smile Makeover",
      desc: "A comprehensive cosmetic plan to give you the perfect smile you've always dreamed of.",
      color: "bg-pink-50 text-pink-600"
    },
    {
      icon: Baby,
      title: "Pediatric Dentistry",
      desc: "Gentle, fun, and stress-free dental care designed specifically for our youngest patients.",
      color: "bg-orange-50 text-orange-600"
    },
    {
      icon: Zap,
      title: "Emergency Care",
      desc: "Immediate relief for toothaches, broken teeth, or other urgent dental issues.",
      color: "bg-red-50 text-red-600"
    }
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">Our Expertise</h2>
            <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Comprehensive Care for Every Smile</p>
            <p className="text-slate-600 text-lg">From routine checkups to complex cosmetic transformations, we provide a full range of dental services under one roof.</p>
          </div>
          <Button asChild variant="outline" className="rounded-full px-8 border-slate-200 hover:bg-white">
            <Link to="/services" className="flex items-center gap-2">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">{service.desc}</p>
              <Link 
                to="/services" 
                className="inline-flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;