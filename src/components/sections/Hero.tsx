
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { BookingModal } from "@/components/modals/BookingModal";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-20 bg-grid">
      {/* Background Orbs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-muted-foreground text-[13px] font-medium mb-10 backdrop-blur-sm"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          Now booking Q3 projects — limited slots
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.05]"
        >
          Affordable IT &<br />
          Software Solutions<br />
          That <span className="text-gradient">Scale Your Business</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl text-lg md:text-xl text-muted-foreground mb-12 leading-relaxed"
        >
          Deliver enterprise-grade technology solutions at startup-friendly pricing. 
          From custom software to infrastructure — we ship products that grow with you.
        </motion.p>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-5 items-center mb-24"
        >
          <BookingModal>
            <Button size="lg" className="rounded-full px-10 h-14 text-lg font-bold btn-gradient border-none shadow-2xl shadow-primary/20 group">
              Get Free Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </BookingModal>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg font-bold glass border-white/10 hover:bg-white/10 text-white">
            View Services
          </Button>
        </motion.div>

        {/* Trust/Metric Cards Shadow (from screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full"
        >
          {[
            { label: "Active Users", val: "100k+" },
            { label: "Uptime Rate", val: "99.9%" },
            { label: "Support", val: "24/7" },
            { label: "Success", val: "100%" },
          ].map((item, i) => (
            <div key={i} className="glass p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center gap-2 group hover:border-white/20 transition-all">
              <span className="text-2xl font-bold text-white group-hover:scale-110 transition-transform">{item.val}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
