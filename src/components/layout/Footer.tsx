
import { Zap, Twitter, Github, Linkedin } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-xl bg-primary/20 group-hover:bg-primary/30 transition-colors">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <span className="text-2xl font-headline font-bold tracking-tight">LUXORA</span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              The premium SaaS foundation for visionaries who refuse to compromise 
              on performance or design.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-3 rounded-xl glass hover:bg-white/10 transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-3 rounded-xl glass hover:bg-white/10 transition-colors">
                <Github className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-3 rounded-xl glass hover:bg-white/10 transition-colors">
                <Linkedin className="w-5 h-5" />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Ecosystem</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">Neural Core</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Velocity Engine</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Security Mesh</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Open Blueprint</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Enterprise</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="#" className="hover:text-foreground transition-colors">Concierge</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Integration</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Security Audit</Link></li>
              <li><Link href="#" className="hover:text-foreground transition-colors">Custom Build</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 LUXORA PREMIUM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-foreground transition-colors">PRIVACY CODE</Link>
            <Link href="#" className="hover:text-foreground transition-colors">TERMS OF MISSION</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
