"use client";

import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import ClinicLogo from "@/components/ui/ClinicLogo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <ClinicLogo />
              <span className="font-bold text-xl tracking-tight text-white">
                Senako<span className="text-teal-500">Specialty Dental</span>
              </span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Senako Specialty Dental Clinic provides premium dental care in
              Addis Ababa with a focus on comfort, technology, and lasting
              results.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/100091350520548/about/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/senako_dental/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all"
              >
                <Instagram size={18} />
              </a>
              <a
                href="mailto:senakodental@gmail.com"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "Services", "About Us", "Contact", "Book Appointment"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={
                        item === "Home"
                          ? "/"
                          : `/${item.toLowerCase().replace(" ", "-")}`
                      }
                      className="hover:text-teal-500 transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500/30" />
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              {[
                "Teeth Whitening",
                "Dental Implants",
                "Invisalign",
                "Root Canal",
                "Cosmetic Dentistry",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="hover:text-teal-500 transition-colors flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500/30" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-teal-500 shrink-0" size={20} />
                <span>Gabon St, Addis Ababa 6895, Ethiopia</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-teal-500 shrink-0" size={20} />
                <span>0935207720</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-teal-500 shrink-0" size={20} />
                <span>senakodental@gmail.com</span>
              </li>
              <li className="flex gap-3">
                <Clock className="text-teal-500 shrink-0" size={20} />
                <div>
                  <p>Mon - Fri: 8:00 AM - 7:00 PM</p>
                  <p>Sat: 9:00 AM - 2:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Senako Specialty Dental Clinic. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;