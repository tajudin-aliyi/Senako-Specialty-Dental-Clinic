"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Award, ShieldCheck, Zap, HeartPulse, Microscope, Clock } from 'lucide-react';

const TrustIndicators = () => {
  const indicators = [
    {
      icon: Award,
      title: "Certified Experts",
      desc: "Our team consists of board-certified specialists with 15+ years of experience."
    },
    {
      icon: Microscope,
      title: "Modern Equipment",
      desc: "We use the latest 3D imaging and laser technology for precise treatments."
    },
    {
      icon: Zap,
      title: "Pain-Free Care",
      desc: "Advanced sedation and gentle techniques to ensure your total comfort."
    },
    {
      icon: ShieldCheck,
      title: "Hygiene Standards",
      desc: "Exceeding international sterilization protocols for your safety."
    },
    {
      icon: HeartPulse,
      title: "Patient-First",
      desc: "Personalized treatment plans tailored to your unique needs and goals."
    },
    {
      icon: Clock,
      title: "Emergency Support",
      desc: "Same-day appointments available for urgent dental emergencies."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">why you choose senako specialty dental clinic</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Setting the Gold Standard in Modern Dentistry</p>
          <p className="text-slate-600 text-lg">We combine clinical excellence with a warm, patient-centered approach to provide an experience that changes how you feel about the dentist.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {indicators.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-teal-600 mb-6 shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-colors">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustIndicators;