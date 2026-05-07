"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const BeforeAfter = () => {
  const cases = [
    {
      title: "Smile Transformation",
      type: "Veneers & Whitening",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
      result: "Full aesthetic restoration"
    },
    {
      title: "Orthodontic Success",
      type: "Invisalign Treatment",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
      result: "Perfect alignment in 12 months"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">Real Results</h2>
            <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Witness the Power of a Perfect Smile</p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Our clinical expertise delivers life-changing results. We combine artistry with medical precision to create smiles that look natural and feel great.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Customized treatment plans for every patient",
                "Advanced digital smile design technology",
                "Minimally invasive cosmetic procedures",
                "Long-lasting, durable dental materials"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-teal-100 flex items-center justify-center text-teal-600">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {cases.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-6">
                  <span className="text-teal-400 text-xs font-bold uppercase tracking-widest mb-1">{item.type}</span>
                  <h3 className="text-white font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-slate-300 text-sm">{item.result}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;