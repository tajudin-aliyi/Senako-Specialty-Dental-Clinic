"use client";

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp';
import { motion } from 'framer-motion';
import { Shield, Heart, Award, Users, Camera } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: "Dr. Elena Vance",
      role: "Lead Cosmetic Dentist",
      image: "https://images.unsplash.com/photo-1559839734-2b71f153678f?auto=format&fit=crop&q=80&w=400",
      bio: "Specializing in aesthetic restoration with over 15 years of experience."
    },
    {
      name: "Dr. Marcus Thorne",
      role: "Implant Specialist",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
      bio: "Expert in complex oral surgery and permanent dental restorations."
    },
    {
      name: "Dr. Sarah Miller",
      role: "Orthodontist",
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
      bio: "Passionate about creating perfect alignments using modern technology."
    }
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-32 pb-24">
        {/* Hero Section */}
        <section className="container mx-auto px-4 md:px-6 mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">
                Redefining the <br />
                <span className="text-teal-600">Dental Experience</span>
              </h1>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Founded in 2010, Senako Specialty Dental Clinic was born from a simple vision: to provide world‑class dental care in an environment that feels more like a spa than a clinic.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We believe that a visit to the dentist shouldn't be something to fear. By combining the latest medical technology with a deep focus on patient comfort, we've helped thousands of patients rediscover their confidence through their smiles.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-4xl font-bold text-teal-600 mb-1">15k+</p>
                  <p className="text-slate-500 font-medium">Happy Patients</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-teal-600 mb-1">25+</p>
                  <p className="text-slate-500 font-medium">Awards Won</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Clinic Interior" 
                className="rounded-[40px] shadow-2xl"
              />
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-slate-100 max-w-xs hidden md:block">
                <p className="text-slate-600 italic">"Our mission is to provide care that is as gentle as it is effective."</p>
                <p className="mt-4 font-bold text-slate-900">— Dr. Elena Vance</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-24 bg-slate-900 text-white mb-24 overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-500/10 text-teal-400 text-sm font-bold mb-4 border border-teal-500/20">
                  <Camera size={16} />
                  <span>Our Environment</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6">A Space Designed for <span className="text-teal-400">Your Comfort</span></h2>
                <p className="text-slate-400 text-lg">Take a virtual tour of our state‑of‑the‑art facility where technology meets tranquility.</p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
              {gallery.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative aspect-square rounded-3xl overflow-hidden group"
                >
                  <img src={img} alt="Clinic" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-teal-600/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Meet Our Specialists</h2>
            <p className="text-slate-600">Our team of experts is dedicated to providing you with the highest level of care.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="relative mb-6 overflow-hidden rounded-[30px]">
                  <img src={member.image} alt={member.name} className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h4 className="text-2xl font-bold text-slate-900 mb-1">{member.name}</h4>
                <p className="text-teal-600 font-bold mb-4">{member.role}</p>
                <p className="text-slate-600">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default About;