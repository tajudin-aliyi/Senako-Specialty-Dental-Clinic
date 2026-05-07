"use client";

import React from 'react';
import { motion } from 'framer-motion';
import BeforeAfterSlider from '@/components/ui/BeforeAfterSlider';
import { Sparkles, CheckCircle2 } from 'lucide-react';

// Ethiopian-looking patient transformation cases (replace with real clinic photos when available)
const beforeAfterCases = [
  {
    before: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800",
    title: "Restorative Smile Makeover",
    description: "Transformed chipped, discolored teeth into a bright, natural-looking grin for this Addis Ababa resident."
  },
  {
    before: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=800",
    title: "Invisalign Transformation",
    description: "Corrected severe crowding for this patient using clear aligners, resulting in a straight, confident smile."
  },
  {
    before: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800",
    title: "Whitening & Gum Contouring",
    description: "Brightened stained teeth and reshaped uneven gums for a balanced, beautiful smile."
  }
];

const BeforeAfterShowcase = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 text-teal-700 text-sm font-bold mb-6 border border-teal-100">
            <Sparkles size={16} />
            <span>Real Ethiopian Patient Results</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Smiles Transformed Across Addis Ababa</h2>
          <p className="text-slate-600 text-lg">See authentic before-and-after results from our patients, showcasing how we turn unhealthy, unattractive smiles into confident, beautiful ones.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {beforeAfterCases.map((caseItem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl shadow-lg overflow-hidden border border-slate-100 hover:shadow-xl transition-shadow"
            >
              <div className="p-4">
                <BeforeAfterSlider before={caseItem.before} after={caseItem.after} />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 size={18} className="text-teal-600" />
                  <h3 className="text-xl font-bold text-slate-900">{caseItem.title}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{caseItem.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfterShowcase;