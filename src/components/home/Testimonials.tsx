"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Marketing Executive",
      image: "https://i.pravatar.cc/150?u=sarah",
      text: "I've always been terrified of the dentist, but the team at Lumina made me feel so comfortable. The pain-free treatment was exactly as promised!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Software Engineer",
      image: "https://i.pravatar.cc/150?u=michael",
      text: "The technology here is incredible. I got my dental implants done and the process was smooth, professional, and the results are perfect.",
      rating: 5
    },
    {
      name: "Emma Williams",
      role: "Teacher",
      image: "https://i.pravatar.cc/150?u=emma",
      text: "Best pediatric dentist in the city! My kids actually look forward to their appointments. The staff is so friendly and patient.",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-teal-600 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full border-8 border-white" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full border-8 border-white" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-100 font-bold tracking-wider uppercase text-sm mb-4">Patient Stories</h2>
          <p className="text-3xl md:text-4xl font-bold text-white mb-6">What Our Patients Say About Us</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-xl relative"
            >
              <Quote className="absolute top-6 right-8 text-teal-50 opacity-20" size={60} />
              <div className="flex text-yellow-400 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <p className="text-slate-600 italic mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;