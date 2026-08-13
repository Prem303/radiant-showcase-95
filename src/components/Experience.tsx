import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin, Zap } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const Experience = () => {
  const experiences = [
    {
      title: "Associate Software Engineer",
      company: "Orchasp Limited",
      duration: "April 2024 – Present",
      location: "Hyderabad, India",
      badge: "Current",
      metrics: ["Induscrafts", "Indusnetworx", "React"],
      highlights: [
        "Currently building Induscrafts — a multi-role artisan marketplace with Buyer, Seller, and Admin modules (listings, cart, orders, ticketing).",
        "Developing Indusnetworx frontend workflows in parallel — scalable React UI, role-based flows, and REST API integrations.",
        "Architected Indusayush EHR modules (BMI, BP, sugar, body fat, labs) with React.js + Redux Toolkit.",
        "Shipped React Native CLI + TypeScript features, bringing core web healthcare flows to mobile.",
        "Improved load performance via lazy loading, memoization, and code-splitting across product modules.",
      ],
    },
    {
      title: "Frontend Developer",
      company: "Orchasp Limited",
      duration: "Prior to April 2024",
      location: "Hyderabad, India",
      badge: "Previous",
      metrics: ["Material UI", "Forms", "API UI"],
      highlights: [
        "Shipped customer-facing React.js + Material UI + Axios features with stronger UI consistency.",
        "Implemented React Hook Form + Yup validation to reduce invalid submissions.",
        "Partnered cross-functionally on API integrations and timely UI enhancements.",
        "Built backend familiarity with Java & Spring Boot for tighter full-stack collaboration.",
      ],
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="section-kicker">Career</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold">
              <span className="gradient-text">Experience</span>
            </h2>
            <p className="mt-4 text-foreground/70">
              Shipping scalable React & React Native interfaces inside Agile product teams.
            </p>
          </div>
        </Reveal>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((experience, index) => (
              <Reveal key={index} variant="up" delay={index * 120}>
                <div className="sm:pl-16 relative">
                  <div className="hidden sm:flex absolute left-4 md:left-6 top-8 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-primary shadow-[0_0_16px_hsl(var(--primary))] ring-4 ring-background" />

                  <TiltCard>
                    <article className="card-futuristic holo-edge rounded-2xl p-6 md:p-8 overflow-hidden">
                      <div className="flex items-start justify-between flex-wrap gap-4 mb-5">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <h3 className="font-display text-2xl font-bold">{experience.title}</h3>
                            <Badge
                              className={
                                experience.badge === "Current"
                                  ? "bg-primary/20 text-primary border-primary/30"
                                  : "bg-muted text-muted-foreground"
                              }
                            >
                              {experience.badge}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-2 text-primary mb-2">
                            <Building2 className="h-4 w-4" />
                            <span className="font-semibold">{experience.company}</span>
                          </div>
                          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="h-3.5 w-3.5" />
                              {experience.duration}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <MapPin className="h-3.5 w-3.5" />
                              {experience.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {experience.metrics.map((m) => (
                          <span
                            key={m}
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20"
                          >
                            <Zap className="w-3 h-3" />
                            {m}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-3">
                        {experience.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex gap-3 text-foreground/80 leading-relaxed text-sm md:text-[15px] hover:text-foreground transition-colors"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </TiltCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
