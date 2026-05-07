"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { CheckCircle2, ArrowRight, Sparkles, Camera, Smile, Shield } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const SmileAssessment = () => {
  const [step, setStep] = useState(0);
  const [selections, setSelections] = useState<string[]>([]);

  const steps = [
    {
      title: "What's your primary goal?",
      options: ["Whiter Teeth", "Straighter Smile", "Fix Missing Teeth", "General Health"],
      icon: Sparkles
    },
    {
      title: "Any specific concerns?",
      options: ["Staining", "Gaps", "Crowding", "Sensitivity"],
      icon: Smile
    },
    {
      title: "When was your last visit?",
      options: ["Last 6 months", "1-2 years ago", "3+ years ago", "I'm a new patient"],
      icon: Shield
    }
  ];

  const handleSelect = (option: string) => {
    setSelections([...selections, option]);
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(steps.length); // Final step (form)
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Assessment sent! Our specialists will review it and contact you.");
    setStep(steps.length + 1); // Success state
  };

  return (
    <section className="py-24 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
          <div className="lg:w-2/5 bg-teal-600 p-10 md:p-16 text-white flex flex-col justify-center">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-8">
              <Camera size={32} />
            </div>
            <h2 className="text-3xl font-bold mb-6">Free Virtual Smile Assessment</h2>
            <p className="text-teal-50 text-lg mb-8 leading-relaxed">
              Not sure which treatment is right for you? Answer 3 quick questions and get a personalized recommendation from our lead dentists.
            </p>
            <div className="space-y-4">
              {["Takes less than 60 seconds", "100% Free & No Obligation", "Expert clinical review"].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 size={20} className="text-teal-200" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-3/5 p-10 md:p-16 flex flex-col justify-center min-h-[500px]">
            <AnimatePresence mode="wait">
              {step < steps.length ? (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-4 mb-2">
                    <span className="text-teal-600 font-bold text-sm uppercase tracking-widest">Step {step + 1} of {steps.length}</span>
                    <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-teal-600 transition-all duration-500" 
                        style={{ width: `${((step + 1) / steps.length) * 100}%` }} 
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{steps[step].title}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {steps[step].options.map((option, i) => (
                      <button
                        key={i}
                        onClick={() => handleSelect(option)}
                        className="p-6 rounded-2xl border-2 border-slate-100 text-left font-bold text-slate-700 hover:border-teal-600 hover:bg-teal-50 transition-all group flex justify-between items-center"
                      >
                        {option}
                        <ArrowRight size={18} className="text-slate-300 group-hover:text-teal-600 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : step === steps.length ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-bold text-slate-900">Almost there! Where should we send your results?</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-teal-600 outline-none transition-all"
                        required
                      />
                      <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-teal-600 outline-none transition-all"
                        required
                      />
                    </div>
                    <input 
                      type="email" 
                      placeholder="Email Address" 
                      className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-teal-600 outline-none transition-all"
                      required
                    />
                    <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white h-14 rounded-xl text-lg font-bold">
                      Get My Personalized Plan
                    </Button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-6"
                >
                  <div className="w-20 h-20 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Thank You!</h3>
                  <p className="text-slate-600">Our specialists are reviewing your assessment. You'll receive your personalized smile plan via email within 24 hours.</p>
                  <Button variant="outline" onClick={() => setStep(0)} className="rounded-xl">
                    Start Over
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SmileAssessment;