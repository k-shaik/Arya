
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLink, Tag } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const categories = ["All", "Software", "Infrastructure", "UI/UX"];

const projects = [
  {
    title: "Nova Fintech Dashboard",
    category: "Software",
    image: "https://picsum.photos/seed/p1/800/600",
    tags: ["React", "Node.js", "AWS"],
    desc: "Enterprise financial tracking system with real-time analytics."
  },
  {
    title: "Global Supply Chain Infrastructure",
    category: "Infrastructure",
    image: "https://picsum.photos/seed/p2/800/600",
    tags: ["Cloud", "Security", "DevOps"],
    desc: "Scalable server architecture for a 500+ employee manufacturing giant."
  },
  {
    title: "Luna Mobile Experience",
    category: "UI/UX",
    image: "https://picsum.photos/seed/p3/800/600",
    tags: ["Figma", "iOS", "Android"],
    desc: "Premium wellness app design focused on high user engagement."
  },
  {
    title: "EcoConnect SaaS Platform",
    category: "Software",
    image: "https://picsum.photos/seed/p4/800/600",
    tags: ["Next.js", "PostgreSQL", "Tailwind"],
    desc: "Sustainability tracking platform for green startups."
  }
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projects.filter(p => 
    activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-24 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-6">Proven <span className="text-primary">Impact</span></h2>
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 rounded-full text-sm font-medium transition-all",
                  activeCategory === cat 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "glass text-muted-foreground hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative glass rounded-[2rem] overflow-hidden border border-white/5 hover:border-primary/30 transition-all"
              >
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint="tech project"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                </div>
                
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {project.desc}
                  </p>
                  <Button variant="link" className="p-0 h-auto text-primary group-hover:translate-x-1 transition-transform">
                    View Case Study <ExternalLink className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
