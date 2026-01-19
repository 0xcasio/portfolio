import { Linkedin, Twitter, Github, Mail } from "lucide-react";
import { Button } from "./ui/button";

interface HeroProps {
  onNavigate: () => void;
}

export function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="pt-8 pb-8 md:pt-32 md:pb-24">
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-6xl font-bold tracking-tight mb-4 md:mb-6 text-foreground">
          Welcome to my product garden!
        </h1>
        
        <div className="text-base md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed max-w-2xl space-y-3 md:space-y-4">
          <p>
            I'm Marcos, a product manager with vast experience in Web3 and fintech.
          </p>
          <p>
            Most recently, I was the Lead Product Manager at Stryke.xyz where I helped scale the platform to $100M+ in managed assets, built 0-to-1 derivative products, and led complex multi-chain infrastructure migrations. I also built tools to optimize governance processes and secured $2M in growth capital through strategic partnerships.
          </p>
          <p>
            Before Stryke, I was a Product Manager at Bold where I managed a portfolio of 5 products that reached $1M in profitability. Earlier in my career, I led the product team at Uva, a food delivery startup, where I launched their web platform and internal operations tools.
          </p>
          <p>
            Outside of work, I enjoy playing tennis and surfing.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 items-center mb-8 md:mb-12">
          <Button onClick={onNavigate} size="lg" className="rounded-full px-8 w-full md:w-auto">
            Enter Playground
          </Button>
        </div>

        <div className="flex gap-6 items-center text-muted-foreground justify-center md:justify-start">
          <a 
            href="https://github.com/0xcasio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            <Github className="w-6 h-6" />
          </a>
          <a 
            href="https://twitter.com/0xcasio" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            <Twitter className="w-6 h-6" />
          </a>
          <a 
            href="https://www.linkedin.com/in/marcoscc/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a 
            href="mailto:marcos.c.jobs@gmail.com"
            className="hover:text-foreground transition-colors"
          >
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}