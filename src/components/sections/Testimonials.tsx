
import { PlaceHolderImages } from "@/app/lib/placeholder-images";
import Image from "next/image";

const testimonials = [
  {
    quote: "Luxora transformed our deployment velocity. We went from bi-weekly releases to multiple daily deployments without a single hitch.",
    author: "Elena Vance",
    role: "CTO, QuantumLeap",
    image: PlaceHolderImages.find(i => i.id === "testimonial-1")?.imageUrl
  },
  {
    quote: "The AI Advisor accurately predicted our scaling bottlenecks months before they happened. It's essentially a board member in a box.",
    author: "Marcus Thorne",
    role: "CEO, NexaCorp",
    image: PlaceHolderImages.find(i => i.id === "testimonial-2")?.imageUrl
  },
  {
    quote: "Design matters. Luxora is the first SaaS platform our developers actually enjoy looking at all day. Premium through and through.",
    author: "Sarah Chen",
    role: "VP Design, Atmos",
    image: PlaceHolderImages.find(i => i.id === "testimonial-3")?.imageUrl
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">Social <span className="text-gradient">Velocity</span></h2>
          <p className="text-lg text-muted-foreground">
            Trusted by the architects of tomorrow. See how the world's most 
            ambitious companies are scaling with Luxora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card p-10 rounded-[2rem] flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500">
              <p className="text-lg italic leading-relaxed mb-8 text-muted-foreground">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10">
                  <Image 
                    src={t.image || "https://picsum.photos/seed/person/100/100"} 
                    alt={t.author} 
                    fill 
                    className="object-cover" 
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm">{t.author}</h4>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
