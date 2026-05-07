"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Calendar,
  MessageCircle,
  ShieldCheck,
  Star,
  Phone,
} from "lucide-react";
import ClinicLogo from "@/components/ui/ClinicLogo";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=2070"
          alt="Modern Dental Clinic"
          className="w-full h-full object-cover object-center"
        />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <div className="max-w-3xl">
          {/* Logo + Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <ClinicLogo />
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 text-teal-700 text-sm font-bold border border-teal-100">
              Trusted Specialty Dental Care in Addis Ababa
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6"
          >
            Senako Specialty <br />
            <span className="text-teal-600">Dental Clinic</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl"
          >
            Experience world‑class dental treatments with modern technology and a
            team of specialists dedicated to your smile's health and beauty.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              asChild
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white rounded-full px-8 py-7 text-lg shadow-xl shadow-teal-100 group"
            >
              <Link to="/booking" className="flex items-center gap-2">
                <Calendar size={20} className="group-hover:scale-110 transition-transform" />
                Book Appointment
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-7 text-lg border-slate-200 hover:bg-slate-50 group"
            >
              <a href="tel:0935207720" className="flex items-center gap-2">
                <Phone size={20} className="text-teal-600 group-hover:scale-110 transition-transform" />
                Call 0935207720
              </a>
            </Button>
          </motion.div>

          {/* Rest of hero stays unchanged */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex items-center gap-6"
          >
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?u=${i}`}
                  alt="Patient"
                  className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                />
              ))}
            </div>
            <div>
              <div className="flex text-yellow-400 mb-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm font-bold text-slate-900">
                Top Rated Specialty Clinic in Addis Ababa
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-teal-50/50 rounded-tl-full -z-10 blur-3xl" />
    </section>
  );
};

export default Hero;