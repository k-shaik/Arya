
"use client";

import React from "react";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogTrigger 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface BookingModalProps {
  children: React.ReactNode;
}

export function BookingModal({ children }: BookingModalProps) {
  const { toast } = useToast();
  const [open, setOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Requested",
      description: "We'll be in touch shortly to confirm your roadmap call.",
    });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[450px] bg-[#0c0c0e] border-white/10 p-8 rounded-[2rem]">
        <DialogHeader className="space-y-3 mb-6">
          <DialogTitle className="text-2xl font-bold font-headline">Book your free consultation</DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm leading-relaxed">
            A 30-minute call with a senior engineer. No sales pitch — just a roadmap.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[13px] font-medium text-white/70">Name</Label>
            <Input 
              id="name" 
              placeholder="Your name" 
              className="bg-white/5 border-white/10 h-11 focus:ring-primary/20" 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-[13px] font-medium text-white/70">Email *</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="john@example.com" 
              className="bg-white/5 border-white/10 h-11 focus:ring-primary/20" 
              required 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-[13px] font-medium text-white/70">Phone (optional)</Label>
            <Input 
              id="phone" 
              placeholder="+1 (555) 000-0000" 
              className="bg-white/5 border-white/10 h-11 focus:ring-primary/20" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time" className="text-[13px] font-medium text-white/70">Preferred time</Label>
            <Input 
              id="time" 
              placeholder="e.g. Tue 3pm PT" 
              className="bg-white/5 border-white/10 h-11 focus:ring-primary/20" 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes" className="text-[13px] font-medium text-white/70">Notes</Label>
            <Textarea 
              id="notes" 
              placeholder="Tell us about your project or challenges..." 
              className="bg-white/5 border-white/10 min-h-[100px] focus:ring-primary/20" 
            />
          </div>
          <Button type="submit" className="w-full h-12 text-md font-bold btn-gradient border-none mt-4 rounded-xl">
            Confirm Consultation
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
