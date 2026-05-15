
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({
        title: "Deployment Sync Initiated",
        description: "Your transmission has been received by our mission control.",
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-card rounded-[3rem] p-12 lg:p-20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
                Begin Your <span className="text-gradient">Ascension</span>.
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
                Ready to redefine your enterprise software stack? Contact our 
                premium integration team to start your Luxora journey.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Mission Control</h4>
                    <p className="text-muted-foreground">priority@luxora.premium</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Global HQ</h4>
                    <p className="text-muted-foreground">Digital Nebula, Horizon Sector 7</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Identity</Label>
                  <Input placeholder="Your Full Name" className="glass h-12 border-white/10" required />
                </div>
                <div className="space-y-2">
                  <Label>Communication Channel</Label>
                  <Input type="email" placeholder="email@enterprise.com" className="glass h-12 border-white/10" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Transmission Details</Label>
                <Textarea placeholder="How can we assist your scale?" className="glass min-h-[150px] border-white/10" required />
              </div>
              <Button type="submit" disabled={loading} className="w-full h-14 rounded-full bg-primary hover:bg-primary/90 text-lg group">
                {loading ? "Syncing..." : <>Initiate Sync <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
