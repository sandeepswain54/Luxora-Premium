
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, BrainCircuit, CheckCircle2, ChevronRight } from "lucide-react";
import { generateLuxoraConfiguration, type GenerateLuxoraConfigurationOutput } from "@/ai/flows/generate-luxora-configuration";

export function AIAdvisor() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateLuxoraConfigurationOutput | null>(null);
  const [formData, setFormData] = useState({
    projectDescription: "",
    projectScope: "mid-sized enterprise",
    budget: "",
    keyFeaturesNeeded: "",
    targetAudience: "",
    currentChallenges: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await generateLuxoraConfiguration({
        ...formData,
        keyFeaturesNeeded: formData.keyFeaturesNeeded.split(",").map(f => f.trim())
      });
      setResult(response);
    } catch (error) {
      console.error("Failed to generate configuration:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="advisor" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary">
              <BrainCircuit className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">AI Intelligence Core</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">
              Analyze Your <span className="text-gradient">Potential</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Let our neural advisor evaluate your project scope and craft a bespoke Luxora 
              configuration tailored for your specific success metrics.
            </p>

            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-[2rem] space-y-6">
              <div className="space-y-2">
                <Label>Project Vision</Label>
                <Textarea 
                  placeholder="Describe your project goals..." 
                  className="glass border-white/10"
                  value={formData.projectDescription}
                  onChange={(e) => setFormData({...formData, projectDescription: e.target.value})}
                  required
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Scope</Label>
                  <select 
                    className="w-full h-10 px-3 rounded-md glass border-white/10 text-sm"
                    value={formData.projectScope}
                    onChange={(e) => setFormData({...formData, projectScope: e.target.value})}
                  >
                    <option value="small startup">Small Startup</option>
                    <option value="mid-sized enterprise">Mid-sized Enterprise</option>
                    <option value="large-scale deployment">Large-scale Deployment</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Budget Indicator</Label>
                  <Input 
                    placeholder="e.g. $10k - $50k" 
                    className="glass border-white/10"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Required Features (comma separated)</Label>
                <Input 
                  placeholder="Analytics, Security, AI..." 
                  className="glass border-white/10"
                  value={formData.keyFeaturesNeeded}
                  onChange={(e) => setFormData({...formData, keyFeaturesNeeded: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Primary Challenges</Label>
                <Input 
                  placeholder="What's holding you back?" 
                  className="glass border-white/10"
                  value={formData.currentChallenges}
                  onChange={(e) => setFormData({...formData, currentChallenges: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label>Target Audience</Label>
                <Input 
                  placeholder="Who are your users?" 
                  className="glass border-white/10"
                  value={formData.targetAudience}
                  onChange={(e) => setFormData({...formData, targetAudience: e.target.value})}
                  required
                />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-12 rounded-full">
                {loading ? <><Loader2 className="mr-2 animate-spin" /> Calculating Strategy...</> : "Run Intelligence Check"}
              </Button>
            </form>
          </div>

          <div className="min-h-[600px] flex items-center justify-center">
            {result ? (
              <div className="w-full animate-in fade-in zoom-in duration-700">
                <div className="glass-card p-10 rounded-[3rem] border-primary/30 relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
                  
                  <div className="relative z-10 space-y-8">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-3xl font-headline font-bold mb-2">Neural Recommendation</h3>
                        <Badge className="bg-primary/20 text-primary border-primary/30 px-4 py-1">
                          Tier: {result.pricingTier}
                        </Badge>
                      </div>
                      <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                        <BrainCircuit className="w-8 h-8 text-primary" />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-lg leading-relaxed">{result.recommendedConfiguration}</p>
                      <div className="p-6 rounded-2xl bg-white/5 border border-white/10 italic text-muted-foreground">
                        "{result.justification}"
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-secondary" />
                        Enabled Features
                      </h4>
                      <div className="grid grid-cols-2 gap-3">
                        {result.featuresIncluded.map((feat, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full h-14 rounded-full bg-primary group">
                      Initialize This Stack <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6 max-w-sm">
                <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto animate-pulse">
                  <BrainCircuit className="w-12 h-12 text-muted-foreground/30" />
                </div>
                <h3 className="text-xl font-headline font-bold text-muted-foreground/50">Awaiting Input Data</h3>
                <p className="text-muted-foreground/40 italic">Complete the form to generate your premium architecture strategy.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
