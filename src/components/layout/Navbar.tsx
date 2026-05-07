"use client";

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  Phone,
  Calendar,
  Search as SearchIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ClinicLogo from "@/components/ui/ClinicLogo";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
  { name: "Book", path: "/booking" },
];

const Navbar = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/90 backdrop-blur-md py-3 border-slate-200 shadow-sm"
          : "bg-transparent py-5 border-transparent",
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo + Brand */}
        <div className="flex items-center gap-3">
          <ClinicLogo />
          <Link
            to="/"
            className={cn(
              "text-sm font-medium transition-colors hover:text-teal-600",
              location.pathname === "/" ? "text-teal-600" : "text-slate-600",
            )}
          >
            Senako<span className="text-teal-600">Specialty Dental</span>
          </Link>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-teal-600",
                location.pathname === link.path
                  ? "text-teal-600"
                  : "text-slate-600",
              )}
            >
              {link.name}
            </Link>
          ))}

          {/* Mobile menu toggle (hidden on desktop) */}
          <button
            className="md:hidden p-2 text-slate-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile navigation panel */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl animate-in slide-in-from-top duration-300">
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={cn(
                    "text-lg font-medium py-2 border-b border-slate-50",
                    location.pathname === link.path
                      ? "text-teal-600"
                      : "text-slate-600",
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 flex flex-col gap-4">
                <a
                  href="tel:0935207720"
                  className="flex items-center gap-3 text-slate-600 font-semibold"
                >
                  <Phone size={20} className="text-teal-600" />
                  0935207720
                </a>
                <Button
                  asChild
                  className="bg-teal-600 hover:bg-teal-700 text-white w-full rounded-xl py-6 text-lg"
                >
                  <Link to="/booking" onClick={() => setIsOpen(false)}>
                    <Calendar size={18} /> Book Appointment
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;