
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Brain, ArrowRight, Loader2, CheckCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { aiServiceArchitectRecommendation, type AiServiceArchitectRecommendationOutput } from "@/ai/flows/ai-service-architect-recommendation";

export function ServiceArchitect() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    businessNeeds: "",
    businessGoals: "",
    industry: "",
    budgetRange: "startup budget",
  });
  const [result, setResult] = useState<AiServiceArchitectRecommendationOutput | null>(null);

  const handleRecommend = async () => {
    setLoading(true);
    try {
      const recommendation = await aiServiceArchitectRecommendation(formData);
      setResult(recommendation);
      setStep(3);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
            <Sparkles className="w-8 h-8" />
          </div>
          <h2 className="font-headline text-4xl md:text-5xl font-bold mb-4">
            Intelligent <span className="text-primary">Service Architect</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Our AI analyzes your business parameters to architect the perfect technical infrastructure bundle 
            tailored for your specific growth stage.
          </p>
        </div>

        <Card className="glass border-white/10 overflow-hidden">
          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Industry</label>
                      <Input 
                        placeholder="e.g. Fintech, Healthcare, E-commerce" 
                        className="bg-white/5 border-white/10"
                        value={formData.industry}
                        onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Budget Range</label>
                      <select 
                        className="w-full h-10 px-3 bg-white/5 border border-white/10 rounded-md text-sm"
                        value={formData.budgetRange}
                        onChange={(e) => setFormData({...formData, budgetRange: e.target.value})}
                      >
                        <option value="startup budget">Startup Budget ($500 - $2k)</option>
                        <option value="mid-range">Growth Mid-range ($2k - $10k)</option>
                        <option value="enterprise-level">Enterprise level ($10k+)</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">What are your current business needs?</label>
                    <Textarea 
                      placeholder="Tell us about the challenges you're facing..." 
                      className="bg-white/5 border-white/10 min-h-[120px]"
                      value={formData.businessNeeds}
                      onChange={(e) => setFormData({...formData, businessNeeds: e.target.value})}
                    />
                  </div>
                  <Button 
                    className="w-full h-12 text-lg font-semibold"
                    onClick={() => setStep(2)}
                  >
                    Next Step
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium">What are your 12-month business goals?</label>
                    <Textarea 
                      placeholder="Where do you see your technology stack in a year?" 
                      className="bg-white/5 border-white/10 min-h-[120px]"
                      value={formData.businessGoals}
                      onChange={(e) => setFormData({...formData, businessGoals: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                    <Button 
                      className="flex-[2] h-12 text-lg font-semibold"
                      onClick={handleRecommend}
                      disabled={loading}
                    >
                      {loading ? <Loader2 className="animate-spin mr-2" /> : <Brain className="mr-2 w-5 h-5" />}
                      Generate Architect Plan
                    </Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && result && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-10"
                >
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
                      <CheckCircle className="w-4 h-4" /> Optimized Plan Generated
                    </div>
                    <h3 className="text-2xl font-headline font-bold">Recommended Architecture</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {result.recommendations.map((rec, i) => (
                      <div key={i} className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-primary uppercase tracking-widest">{rec.category}</span>
                          <CheckCircle className="w-4 h-4 text-primary" />
                        </div>
                        <h4 className="font-bold mb-1">{rec.serviceName}</h4>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6 pt-8 border-t border-white/10">
                    <h3 className="text-xl font-headline font-bold flex items-center gap-2">
                      <Package className="text-accent" /> Cost-Effective Bundles
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {result.pricingBundles.map((bundle, i) => (
                        <Card key={i} className="glass border-accent/20">
                          <CardHeader>
                            <CardTitle className="text-lg flex justify-between items-center">
                              {bundle.bundleName}
                              <span className="text-sm text-accent font-mono">{bundle.estimatedPrice}</span>
                            </CardTitle>
                            <CardDescription className="text-xs">
                              Included: {bundle.servicesIncluded.join(", ")}
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <p className="text-sm text-muted-foreground">{bundle.benefits}</p>
                            <Button className="w-full mt-4 h-10 text-sm" variant="outline">Select Bundle</Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <Button variant="link" className="w-full text-muted-foreground" onClick={() => setStep(1)}>
                    Start Over with New Requirements
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
