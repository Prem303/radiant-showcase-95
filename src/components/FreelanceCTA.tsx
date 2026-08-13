import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle, Mail, CheckCircle2, Globe2, Smartphone, LayoutTemplate } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const FreelanceCTA = () => {
  const offers = [
    {
      icon: <Globe2 className="h-5 w-5" />,
      title: "Web apps & dashboards",
      text: "React.js product UI, admin panels, and responsive marketing/product interfaces.",
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: "React Native apps",
      text: "Cross-platform mobile features with TypeScript, clean navigation, and API-ready screens.",
    },
    {
      icon: <LayoutTemplate className="h-5 w-5" />,
      title: "UI systems & polish",
      text: "Reusable components, form flows, auth screens, and performance-minded frontends.",
    },
  ];

  const perks = [
    "Clear scope & timelines",
    "Weekly progress updates",
    "Remote-friendly (IST)",
    "Short or longer engagements",
  ];

  return (
    <section id="freelance" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-3xl aspect-square rounded-full bg-primary/10 blur-[120px]" />

      <div className="container mx-auto relative z-10 max-w-6xl">
        <Reveal variant="blur">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase px-3 py-1.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-400 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for freelance
            </div>
            <h2 className="section-heading text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Let&apos;s build your next product UI</span>
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed">
              Open for freelance and contract work — websites, web apps, and React Native mobile experiences
              for startups, founders, and product teams.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {offers.map((item, i) => (
            <Reveal key={item.title} variant="up" delay={i * 80}>
              <TiltCard maxTilt={6}>
                <div className="card-futuristic holo-edge rounded-2xl p-6 h-full group">
                  <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-sm text-foreground/65 leading-relaxed">{item.text}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" delay={120}>
          <div className="card-futuristic holo-edge rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col lg:flex-row gap-8 items-center justify-between">
            <div className="flex-1">
              <p className="font-display text-xl md:text-2xl font-bold mb-4">Ready when you are</p>
              <ul className="grid sm:grid-cols-2 gap-2.5 mb-2">
                {perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-sm text-foreground/75">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto justify-center">
              <a href="https://wa.me/917730027005?text=Hi%20Prem%2C%20I%27d%20like%20to%20discuss%20a%20freelance%20project." target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="w-full sm:w-auto rounded-full px-6 button-pop shadow-[0_0_28px_hsl(var(--primary)/0.35)] font-semibold">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp me
                </Button>
              </a>
              <a href="mailto:premkumarm8008@gmail.com?subject=Freelance%20project%20inquiry&body=Hi%20Prem%2C%0A%0AI%20have%20a%20freelance%20project%20in%20mind.%0A">
                <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-6 button-pop font-semibold border-border/80 bg-background/30 backdrop-blur">
                  <Mail className="mr-2 h-5 w-5" />
                  Email project brief
                </Button>
              </a>
              <a href="#contact">
                <Button size="lg" variant="ghost" className="w-full sm:w-auto rounded-full px-6 button-pop font-semibold text-primary hover:bg-primary/10">
                  Use contact form
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FreelanceCTA;
