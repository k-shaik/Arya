
"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Server, Shield, Cloud, Monitor, Globe, Code, Smartphone, Layout, 
  Settings, Zap, Database, BarChart3, Lock, Wifi, PenTool, Cpu
} from "lucide-react";
import { cn } from "@/lib/utils";

const itServices = [
  { icon: Shield, name: "Cybersecurity Services", desc: "Advanced threat detection and security protocols for distributed teams." },
  { icon: Server, name: "Server Administration", desc: "Enterprise-grade uptime and performance monitoring for your apps." },
  { icon: Cloud, name: "Cloud Migration", desc: "Seamlessly transition your on-prem workload to AWS/Azure/GCP." },
  { icon: Wifi, name: "Network Setup", desc: "Bulletproof connectivity and robust VPN architectures for remote offices." },
  { icon: Monitor, name: "CCTV Solutions", desc: "Smart IP camera systems with cloud-based remote monitoring." },
  { icon: Settings, name: "IT Troubleshooting", desc: "24/7 priority support to keep your critical systems running." },
];

const softwareServices = [
  { icon: Globe, name: "Web Development", desc: "Modern, high-performance web applications built with Next.js & React." },
  { icon: Zap, name: "SaaS Solutions", desc: "Scalable multi-tenant architectures for your next big product." },
  { icon: Smartphone, name: "Mobile Development", desc: "Native and cross-platform mobile apps for iOS and Android." },
  { icon: Layout, name: "UI/UX Design", desc: "Premium interface design focused on conversion and user retention." },
  { icon: Database, name: "CRM/ERP Systems", desc: "Custom business management tools tailored to your workflows." },
  { icon: Cpu, name: "AI Integrations", desc: "Leverage Large Language Models to automate complex business processes." },
];

function ServiceCard({ icon: Icon, name, desc, index, delay = 0 }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 + delay }}
      whileHover={{ y: -5 }}
      className="glass group p-6 rounded-3xl border border-white/5 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors" />
      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-xl font-headline font-bold mb-2 text-white">{name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4">Our Expertise</h2>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h3 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold max-w-2xl">
              Professional IT & Software <br />
              <span className="text-muted-foreground">Ecosystem Management.</span>
            </h3>
            <p className="text-muted-foreground max-w-sm">
              We provide a full-spectrum of technical services designed to eliminate friction and accelerate your business growth.
            </p>
          </div>
        </div>

        <div className="space-y-24">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-1 bg-border" />
              <h4 className="font-headline text-2xl font-bold flex items-center gap-2">
                <Server className="text-primary w-6 h-6" /> IT Infrastructure
              </h4>
              <div className="h-[1px] flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {itServices.map((service, i) => (
                <ServiceCard key={i} {...service} index={i} />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="h-[1px] flex-1 bg-border" />
              <h4 className="font-headline text-2xl font-bold flex items-center gap-2">
                <Code className="text-accent w-6 h-6" /> Software Engineering
              </h4>
              <div className="h-[1px] flex-1 bg-border" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {softwareServices.map((service, i) => (
                <ServiceCard key={i} {...service} index={i} delay={0.3} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
