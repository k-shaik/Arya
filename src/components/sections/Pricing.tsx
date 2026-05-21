
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

const pricingPlans = [
  {
    name: "Starter",
    price: { monthly: 499, annual: 399 },
    desc: "Perfect for solopreneurs and early startups.",
    features: ["Standard IT Support", "Email & Domain Setup", "5-Page Basic Website", "Weekly Data Backups", "Business Hour Support"],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Growth",
    price: { monthly: 1299, annual: 999 },
    desc: "Comprehensive solutions for growing teams.",
    features: ["Priority IT Support", "Cloud Migration Consulting", "E-commerce/Web App", "Infrastructure Monitoring", "Security Audits", "24/7 Slack Support"],
    cta: "Scale Now",
    popular: true
  },
  {
    name: "Business",
    price: { monthly: 2499, annual: 1999 },
    desc: "Complete enterprise ecosystem management.",
    features: ["Dedicated Technical Manager", "CRM/ERP Integration", "SaaS Infrastructure", "Custom API Development", "Advanced Cybersecurity", "Monthly Strategy Calls"],
    cta: "Go Enterprise",
    popular: false
  }
];

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Transparent & <span className="text-primary">Affordable</span></h2>
          <div className="flex items-center gap-4 text-sm font-medium">
            <span className={cn(isAnnual ? "text-muted-foreground" : "text-white")}>Monthly</span>
            <Switch checked={isAnnual} onCheckedChange={setIsAnnual} />
            <span className={cn(isAnnual ? "text-white" : "text-muted-foreground")}>
              Yearly <span className="text-primary ml-1">(Save 20%)</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={cn(
                "relative p-8 rounded-[2.5rem] border transition-all duration-300",
                plan.popular 
                  ? "bg-primary/5 border-primary shadow-[0_0_40px_rgba(59,130,246,0.1)]" 
                  : "glass border-white/5 hover:border-white/20"
              )}
            >
              {plan.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 px-4 py-1 bg-primary text-white text-xs font-bold rounded-full uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">{plan.desc}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-headline font-bold text-white">
                    ${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-muted-foreground mb-1">/month</span>
                </div>
              </div>

              <div className="space-y-4 mb-10">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-3 text-sm">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.popular ? "default" : "outline"}
                className={cn(
                  "w-full h-12 rounded-full font-bold",
                  plan.popular ? "bg-primary hover:bg-primary/90" : "hover:bg-white/5"
                )}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 glass rounded-3xl p-8 border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-2xl font-bold font-headline mb-2">Need a custom quote?</h4>
            <p className="text-muted-foreground">For larger enterprises with unique requirements, let's talk about a bespoke package.</p>
          </div>
          <Button size="lg" className="rounded-full px-8 bg-accent hover:bg-accent/90">
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
}
