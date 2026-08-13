import { Code2, Smartphone, Sparkles, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const About = () => {
  const pillars = [
    {
      icon: <Code2 className="h-5 w-5" />,
      title: "Web craft",
      text: "React.js interfaces with Redux Toolkit, Material UI, and performance-first architecture.",
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: "Mobile native",
      text: "React Native CLI + TypeScript experiences that feel fast, accessible, and product-ready.",
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Product sense",
      text: "Translating complex healthcare, AI, and commerce flows into clear, usable UI.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Reliable delivery",
      text: "Auth workflows, REST integrations, and clean Git practices across Agile teams.",
    },
  ];

  const domains = ["Induscrafts", "Indusnetworx", "Healthcare EHR", "AI Platforms"];

  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute right-0 top-1/3 w-[40vw] max-w-lg aspect-square rounded-full bg-primary/10 blur-[100px]" />

      <div className="container mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
          <Reveal variant="left">
            <p className="section-kicker">About</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Engineered for the interface</span>
            </h2>
            <p className="text-lg text-foreground/75 leading-relaxed mb-6">
              I&apos;m Prem Kumar Mukiti — a Frontend & React Native developer with 2.2+ years shipping
              scalable web and mobile products. I care about clarity, speed, and interfaces that feel
              inevitable once you use them.
            </p>
            <p className="text-foreground/65 leading-relaxed mb-6">
              Right now I&apos;m building <span className="text-foreground font-medium">Induscrafts</span> (Buyer, Seller &amp; Admin modules)
              and <span className="text-foreground font-medium">Indusnetworx</span>, alongside earlier work on healthcare EHR,
              digital lockers, and AI content tools — always with reusable components, solid state management,
              and calm collaboration with backend, QA, and design.
            </p>
            <p className="text-foreground/75 leading-relaxed mb-8">
              I&apos;m actively taking <span className="text-primary font-semibold">freelance &amp; contract</span> projects —
              ideal for founders and teams who need a reliable React / React Native partner.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {domains.map((d) => (
                <span
                  key={d}
                  className="font-mono text-xs tracking-wide px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary chip-pop"
                >
                  {d}
                </span>
              ))}
            </div>

            <a
              href="#freelance"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              See freelance services →
            </a>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {pillars.map((item, i) => (
              <Reveal key={item.title} variant="up" delay={i * 90}>
                <TiltCard maxTilt={7}>
                  <div className="card-futuristic holo-edge rounded-2xl p-5 h-full group hover:border-primary/50 transition-colors duration-300">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                      {item.icon}
                    </div>
                    <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-sm text-foreground/65 leading-relaxed">{item.text}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
