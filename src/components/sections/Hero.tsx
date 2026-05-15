
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Shield, Rocket } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/app/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-abstract");

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-primary/20 text-primary animate-pulse-slow">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs font-bold tracking-widest uppercase">The Future has Arrived</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-headline font-extrabold leading-tight">
              Elevate Your <span className="text-gradient">SaaS Velocity</span> with Luxora.
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Experience the next generation of enterprise software. Precision-engineered 
              for startups that demand peak performance and premium aesthetics.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full h-14 px-8 bg-primary hover:bg-primary/90 text-lg shadow-xl shadow-primary/20 group">
                Begin Deployment <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full h-14 px-8 glass text-lg hover:bg-white/10">
                View Blueprint
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-white/5">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Shield className="w-5 h-5 text-secondary" />
                <span className="text-sm">Enterprise Security</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Rocket className="w-5 h-5 text-secondary" />
                <span className="text-sm">99.9% Velocity</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full animate-pulse-slow" />
            <div className="relative glass p-4 rounded-[2rem] border-white/20 rotate-3 animate-float overflow-hidden">
              <div className="aspect-video relative rounded-2xl overflow-hidden">
                <Image
                  src={heroImage?.imageUrl || "https://picsum.photos/seed/luxora-hero/1200/800"}
                  alt="Luxora Hero"
                  fill
                  className="object-cover"
                  priority
                  data-ai-hint={heroImage?.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
