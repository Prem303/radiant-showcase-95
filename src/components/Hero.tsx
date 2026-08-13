import { Button } from "@/components/ui/button";
import { ArrowRight, Download, ChevronDown } from "lucide-react";

const Hero = () => {
  const handleScrollDown = () => {
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="min-h-screen flex items-end md:items-center relative overflow-hidden pt-28 pb-24">
      <div className="absolute inset-0" aria-hidden>
        <div className="absolute inset-0 hero-bg" />
        <div className="absolute inset-0 hero-stage hero-stage-over-photo" />
        <div className="hero-aurora" />
        <div className="absolute -right-16 top-1/4 w-[55vw] max-w-3xl aspect-square rounded-full bg-primary/15 blur-[100px] floating-animation" />
        <div className="absolute -left-20 bottom-0 w-[40vw] max-w-xl aspect-square rounded-full bg-accent/10 blur-[90px] floating-animation" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="hero-cascade max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase px-3 py-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-400 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for freelance
          </div>

          <p className="font-mono text-xs md:text-sm tracking-[0.22em] uppercase text-primary mb-5">
            Web · Mobile · Product UI
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-extrabold leading-[0.95] tracking-tight text-left mb-6">
            Prem Kumar
            <span className="block mt-1 gradient-text">Mukiti</span>
          </h1>

          <p className="text-left text-lg md:text-xl text-foreground/75 max-w-xl leading-relaxed mb-8">
            Building fast, human-centered web apps and native-feel mobile experiences — now open for freelance and contract projects.
          </p>

          <div className="flex flex-wrap justify-start gap-3 mb-10">
            <a href="#freelance">
              <Button size="lg" className="rounded-full px-7 bg-primary text-primary-foreground button-pop shadow-[0_0_32px_hsl(var(--primary)/0.4)] font-semibold">
                Hire me freelance
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <a href="#work">
              <Button size="lg" variant="outline" className="rounded-full px-7 border-border/80 bg-background/30 backdrop-blur button-pop font-semibold">
                View my work
              </Button>
            </a>
            <a href="/Prem_Kumar_Mukiti_Resume.docx" download>
              <Button size="lg" variant="ghost" className="rounded-full px-5 button-pop font-semibold text-foreground/80">
                <Download className="mr-2 h-5 w-5" />
                Resume
              </Button>
            </a>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-mono">
            <span className="inline-flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Freelance · contract · remote
            </span>
            <span>2.2+ yrs shipping production UI</span>
            <span>Hyderabad, IN</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className="absolute left-1/2 bottom-8 -translate-x-1/2 z-30 rounded-full border border-border/60 bg-background/40 backdrop-blur p-3 animate-bounce-soft hover:scale-110 hover:border-primary/50 transition-all"
        aria-label="Scroll to work"
      >
        <ChevronDown className="w-6 h-6 text-primary" />
      </button>
    </section>
  );
};

export default Hero;
