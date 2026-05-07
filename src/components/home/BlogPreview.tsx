"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const BlogPreview = () => {
  const posts = [
    {
      title: "5 Tips for Maintaining a Brighter Smile After Whitening",
      excerpt: "Professional whitening is an investment. Here is how to make the results last for years...",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
      author: "Dr. Elena Vance",
      date: "Oct 15, 2023",
      readTime: "5 min read"
    },
    {
      title: "Invisalign vs. Braces: Which One is Right for You?",
      excerpt: "Choosing between clear aligners and traditional braces depends on several factors...",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600",
      author: "Dr. Sarah Miller",
      date: "Oct 10, 2023",
      readTime: "8 min read"
    },
    {
      title: "The Connection Between Oral Health and Overall Wellness",
      excerpt: "Your mouth is the gateway to your body. Discover why dental health matters more than you think...",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600",
      author: "Dr. Marcus Thorne",
      date: "Oct 05, 2023",
      readTime: "6 min read"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">Dental Education</h2>
            <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Latest Insights & Oral Health Tips</p>
            <p className="text-slate-600 text-lg">Stay informed with expert advice from our clinical team to keep your smile healthy and beautiful.</p>
          </div>
          <Link to="/blog" className="text-teal-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Articles
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden mb-6 shadow-sm">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-teal-600">
                  Oral Health
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                <div className="flex items-center gap-1">
                  <User size={14} />
                  {post.author}
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={14} />
                  {post.readTime}
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <span className="text-teal-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                Read More <ArrowRight size={14} />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPreview;