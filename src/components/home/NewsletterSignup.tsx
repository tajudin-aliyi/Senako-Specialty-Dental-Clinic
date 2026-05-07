"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { showSuccess } from "@/utils/toast";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      // In a real app you would send this to your backend / mailing service
      showSuccess("Thanks for subscribing! 🎉");
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-teal-50">
      <div className="container mx-auto px-4 md:px-6 max-w-2xl">
        <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
          Stay Updated with Our Latest News
        </h2>
        <p className="text-slate-600 text-center mb-8">
          Get exclusive tips, offers, and clinic updates straight to your inbox.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
          <Input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 h-12 rounded-xl border-slate-300 focus:border-teal-600 focus:ring-teal-600"
          />
          <Button
            type="submit"
            className="h-12 rounded-xl bg-teal-600 hover:bg-teal-700 text-white"
          >
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
};

export default NewsletterSignup;