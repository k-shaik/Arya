
"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <div className="mb-10">
              <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Let's build something <span className="text-primary">Extraordinary</span></h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                Ready to upgrade your technology stack? Get in touch with our experts today and discover how ARYA can scale your business.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Email Us", val: "hello@aryaelite.com" },
                { icon: Phone, label: "Call Us", val: "+1 (555) 000-0000" },
                { icon: MapPin, label: "Visit Us", val: "Tech Hub Plaza, Silicon Valley" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-muted-foreground uppercase tracking-widest">{item.label}</span>
                    <span className="text-lg font-medium">{item.val}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex gap-4">
              <Button size="lg" className="rounded-full bg-[#25D366] hover:bg-[#128C7E] border-none flex items-center gap-2">
                <MessageCircle /> WhatsApp Us
              </Button>
              <Button size="lg" variant="outline" className="rounded-full flex items-center gap-2">
                <MessageSquare /> Schedule a Meeting
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-10 rounded-[2.5rem] border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <Input placeholder="John Doe" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input type="email" placeholder="john@example.com" className="bg-white/5 border-white/10" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Company</label>
                  <Input placeholder="Acme Corp" className="bg-white/5 border-white/10" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Service Needed</label>
                  <select className="w-full h-10 px-3 bg-white/5 border border-white/10 rounded-md text-sm">
                    <option>Software Development</option>
                    <option>IT Infrastructure</option>
                    <option>Cybersecurity</option>
                    <option>Cloud Migration</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project Details</label>
                <Textarea placeholder="Tell us more about your project..." className="bg-white/5 border-white/10 min-h-[150px]" />
              </div>
              <Button className="w-full h-14 rounded-full text-lg font-bold group">
                Send Message
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
