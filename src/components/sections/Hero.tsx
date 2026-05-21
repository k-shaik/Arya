
"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, CheckCircle2 } from "lucide-react";

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 100]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Next Gen IT Solutions for Modern Startups
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
        >
          Affordable IT & Software <br />
          <span className="text-gradient">Solutions That Scale</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-10"
        >
          Enterprise-grade technology without the enterprise price tag. 
          We build, deploy, and manage high-performance infrastructure for the next generation of businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <Button size="lg" className="rounded-full px-8 h-14 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25">
            Get Free Consultation
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg font-semibold glass border-white/10 hover:bg-white/5">
            <Play className="mr-2 w-4 h-4 fill-current" />
            View Services
          </Button>
        </motion.div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/5 pt-10 w-full"
        >
          {[
            { label: "Projects Delivered", value: "250+" },
            { label: "Happy Clients", value: "98%" },
            { label: "Avg Response Time", value: "< 2hr" },
            { label: "Support Availability", value: "24/7" },
          ].map((metric, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="font-headline text-3xl font-bold text-white mb-1">
                {metric.value}
              </span>
              <span className="text-sm text-muted-foreground uppercase tracking-widest font-medium">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Parallax Floating Elements */}
      <motion.div 
        style={{ y: y1 }}
        className="hidden lg:block absolute top-[20%] right-[10%] w-24 h-24 glass rounded-2xl border-white/5 flex items-center justify-center"
      >
        <div className="w-12 h-12 bg-accent/20 rounded-full blur-md" />
        <CheckCircle2 className="absolute text-accent w-8 h-8" />
      </motion.div>

      <motion.div 
        style={{ y: y2 }}
        className="hidden lg:block absolute bottom-[20%] left-[10%] w-32 h-32 glass rounded-3xl border-white/5 flex items-center justify-center"
      >
        <div className="flex flex-col gap-2 p-4 w-full">
          <div className="h-2 w-full bg-white/10 rounded-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent bg-[length:200%_100%]" />
          <div className="h-2 w-[60%] bg-white/10 rounded-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent bg-[length:200%_100%]" />
          <div className="h-2 w-[80%] bg-white/10 rounded-full animate-shimmer bg-gradient-to-r from-transparent via-white/5 to-transparent bg-[length:200%_100%]" />
        </div>
      </motion.div>
    </section>
  );
}
