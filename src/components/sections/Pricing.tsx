
import { Button } from "@/components/ui/button";
import { Check, ShieldCheck, Zap, Globe, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Founder",
    price: "499",
    description: "Ideal for high-growth stealth startups.",
    features: ["5 Core Seats", "Standard AI Advisor", "1TB Data Velocity", "Community Deployment Support"],
    icon: <Zap className="w-6 h-6" />,
    popular: false
  },
  {
    name: "Scale",
    price: "1,299",
    description: "Built for enterprises reaching global scale.",
    features: ["25 Core Seats", "Neural AI Advisor", "10TB Data Velocity", "24/7 Concierge Support", "Custom Branding"],
    icon: <Sparkles className="w-6 h-6" />,
    popular: true
  },
  {
    name: "Apex",
    price: "4,999",
    description: "Unlimited power for industry titans.",
    features: ["Unlimited Seats", "Quantum AI Advisor", "Unlimited Velocity", "Dedicated Logic Architect", "Advanced Security Mesh"],
    icon: <ShieldCheck className="w-6 h-6" />,
    popular: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">Premium <span className="text-gradient">Tiers</span></h2>
          <p className="text-lg text-muted-foreground">
            Invest in excellence. Our pricing structure is designed to reflect the 
            premium nature of your enterprise mission.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={cn(
                "glass-card p-10 rounded-[3rem] relative flex flex-col group pricing-glow",
                plan.popular ? "border-primary/50 bg-white/10 scale-105 z-20" : ""
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-[10px] font-bold tracking-widest uppercase">
                  Most Requested
                </div>
              )}
              
              <div className="mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.description}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-headline font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>

              <Button 
                variant={plan.popular ? "default" : "outline"} 
                className={cn(
                  "w-full h-12 rounded-full",
                  plan.popular ? "bg-primary" : "glass"
                )}
              >
                Secure Deployment
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
