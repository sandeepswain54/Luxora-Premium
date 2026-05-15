
import { Cpu, Globe, Lock, MousePointer2, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    title: "AI Business Advisor",
    description: "Neural-powered engine that analyzes your architecture and recommends optimal scaling paths.",
    icon: <Cpu className="w-8 h-8 text-primary" />,
    gradient: "from-primary/20 to-transparent"
  },
  {
    title: "Velocity Engine",
    description: "Lightning-fast data processing with zero-latency edge delivery worldwide.",
    icon: <Zap className="w-8 h-8 text-secondary" />,
    gradient: "from-secondary/20 to-transparent"
  },
  {
    title: "Quantum Security",
    description: "End-to-end encryption protocols that exceed standard military requirements.",
    icon: <Lock className="w-8 h-8 text-primary" />,
    gradient: "from-primary/20 to-transparent"
  },
  {
    title: "Global Mesh",
    description: "Connect your enterprise infrastructure across continents with a single click.",
    icon: <Globe className="w-8 h-8 text-secondary" />,
    gradient: "from-secondary/20 to-transparent"
  },
  {
    title: "Insight Portal",
    description: "Deep analytics that provide predictive modeling for your business growth.",
    icon: <BarChart3 className="w-8 h-8 text-primary" />,
    gradient: "from-primary/20 to-transparent"
  },
  {
    title: "Zero-Click UX",
    description: "Intuitive glassmorphic interfaces designed for effortless user interactions.",
    icon: <MousePointer2 className="w-8 h-8 text-secondary" />,
    gradient: "from-secondary/20 to-transparent"
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">Built for the <span className="text-gradient">Next Era</span></h2>
          <p className="text-lg text-muted-foreground">
            Our technology suite is designed from the ground up to support large-scale deployments 
            with a premium, futuristic touch.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="glass-card p-8 rounded-[2rem] group relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="mb-6 inline-block p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
