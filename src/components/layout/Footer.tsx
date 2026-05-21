"use client";

import React from "react";
import Link from "next/link";
import { Twitter, Linkedin, Github, Instagram, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  className="w-4 h-4 text-white" 
                  stroke="currentColor" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                >
                  <path d="M4.5 16.5L12 3L19.5 16.5" />
                  <path d="M7.5 12H16.5" />
                  <path d="M2 21H22" />
                </svg>
              </div>
              <span className="font-headline text-xl font-bold tracking-tight text-white">ARYA</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Affordable Technology. Premium Solutions. We bridge the gap between enterprise performance and startup budgets.
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Instagram].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 glass rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:border-primary transition-all">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Services</h4>
            <ul className="space-y-4">
              {["Custom Software", "IT Infrastructure", "Cloud Solutions", "Cybersecurity", "UI/UX Design"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center gap-1 group">
                    {item}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Company</h4>
            <ul className="space-y-4">
              {["About Us", "Portfolio", "Pricing", "Contact", "Careers"].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6">Newsletter</h4>
            <p className="text-muted-foreground text-sm mb-4">Get the latest tech insights and ARYA news.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary"
              />
              <Button size="sm">Join</Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10 border-t border-white/5">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} ARYA Elite Technologies. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Privacy Policy</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Terms of Service</Link>
            <Link href="#" className="text-xs text-muted-foreground hover:text-white">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
