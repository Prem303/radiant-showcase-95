import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Monitor, Smartphone, ShoppingBag, Store, Shield } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

type Project = {
  id: number;
  title: string;
  type: string;
  platform: "web" | "mobile" | "both";
  impact: string;
  description: string;
  technologies: string[];
  features: string[];
  modules?: { name: string; detail: string; icon: "buyer" | "seller" | "admin" }[];
  link: string;
  featured?: boolean;
  status?: "current" | "shipped";
  accent: string;
};

const Projects = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: "Induscrafts",
      type: "E-Commerce · Artisan Marketplace",
      platform: "web",
      impact: "Currently building — Buyer · Seller · Admin",
      description:
        "Multi-role crafts commerce platform with three core modules: Buyer storefront experiences, Seller/artisan operations, and Admin control — covering listings, cart, orders, ticketing, and marketplace governance.",
      technologies: ["React.js", "Material UI", "Redux Toolkit", "REST APIs", "React Hook Form"],
      features: ["Buyer module", "Seller module", "Admin module", "Listings & cart", "Orders & ticketing"],
      modules: [
        { name: "Buyer", detail: "Browse, cart, checkout & order tracking for customers", icon: "buyer" },
        { name: "Seller", detail: "Artisan listings, inventory, image uploads & order ops", icon: "seller" },
        { name: "Admin", detail: "Marketplace control, users, catalogs & governance", icon: "admin" },
      ],
      link: "#",
      featured: true,
      status: "current",
      accent: "from-amber-500/40 via-orange-400/20 to-transparent",
    },
    {
      id: 2,
      title: "Indusnetworx",
      type: "Network / Platform Product",
      platform: "web",
      impact: "Currently building alongside Induscrafts",
      description:
        "Active frontend development for Indusnetworx — building scalable React interfaces, role-based workflows, and API-integrated product modules in parallel with the Induscrafts commerce suite.",
      technologies: ["React.js", "Material UI", "Redux Toolkit", "REST APIs"],
      features: ["Role-based UI", "API integrations", "Reusable modules", "Responsive product flows"],
      link: "#",
      status: "current",
      accent: "from-cyan-500/40 via-sky-400/20 to-transparent",
    },
    {
      id: 3,
      title: "Indusayush",
      type: "Electronic Health Records",
      platform: "both",
      impact: "Web + Mobile clinical workflows",
      description:
        "Healthcare dashboards and patient modules for BMI, BP, blood sugar, body fat, and lab tracking — with reusable forms and Redux Toolkit state across interconnected views.",
      technologies: ["React.js", "React Native CLI", "TypeScript", "Redux Toolkit", "Material UI", "RN Paper"],
      features: ["Unified health dashboards", "Native mobile parity", "Secure auth flows", "WhatsApp document share"],
      link: "https://indusayush.in/",
      status: "shipped",
      accent: "from-teal-500/35 via-emerald-400/15 to-transparent",
    },
    {
      id: 4,
      title: "Ultraclips AI",
      type: "Text-to-Video Platform",
      platform: "web",
      impact: "AI content generation UI",
      description:
        "Responsive interfaces for AI-powered text-to-video workflows — previews, generation states, and reusable component systems for a consistent creator experience.",
      technologies: ["React.js", "Material UI", "REST APIs"],
      features: ["Video previews", "Generation workflows", "Reusable UI kit"],
      link: "https://www.ultraclips.ai/",
      status: "shipped",
      accent: "from-sky-500/40 via-blue-400/15 to-transparent",
    },
    {
      id: 5,
      title: "IndusDigiLocker",
      type: "Document Management",
      platform: "web",
      impact: "Secure document lifecycle",
      description:
        "Secure upload, viewing, and storage workflows with document APIs and a fully responsive retrieval experience.",
      technologies: ["React.js", "Redux Toolkit", "Material UI"],
      features: ["Secure uploads", "Document viewing", "User management"],
      link: "#",
      status: "shipped",
      accent: "from-emerald-500/35 via-teal-400/15 to-transparent",
    },
    {
      id: 6,
      title: "AI Interview Simulator",
      type: "Learning Platform",
      platform: "web",
      impact: "Branching mock interviews",
      description:
        "Interactive mock-interview flows with dynamic branching questions and assessment-oriented UI for candidate preparation.",
      technologies: ["React.js", "JavaScript", "Material UI"],
      features: ["Branching questions", "Assessments", "Responsive practice UI"],
      link: "#",
      status: "shipped",
      accent: "from-violet-500/30 via-fuchsia-400/10 to-transparent",
    },
  ];

  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);

  const moduleIcon = (type: "buyer" | "seller" | "admin") => {
    if (type === "buyer") return <ShoppingBag className="w-4 h-4" />;
    if (type === "seller") return <Store className="w-4 h-4" />;
    return <Shield className="w-4 h-4" />;
  };

  const PlatformIcon = ({ platform }: { platform: Project["platform"] }) => (
    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-primary/90">
      {platform !== "mobile" && <Monitor className="w-3.5 h-3.5" />}
      {platform !== "web" && <Smartphone className="w-3.5 h-3.5" />}
      {platform === "both" ? "Web · Mobile" : platform}
    </span>
  );

  return (
    <section id="work" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />
      <div className="absolute -left-20 top-20 w-72 h-72 rounded-full bg-primary/10 blur-[90px]" />

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="section-kicker">Selected work</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold">
              <span className="gradient-text">Products I ship</span>
            </h2>
            <p className="mt-4 text-foreground/70">
              Currently building Induscrafts & Indusnetworx — plus shipped work across healthcare, AI, and documents.
            </p>
          </div>
        </Reveal>

        {/* Featured — Induscrafts current */}
        <Reveal variant="up" className="mb-10">
          <TiltCard maxTilt={5} className="rounded-3xl">
            <article className="card-futuristic holo-edge rounded-3xl overflow-hidden grid lg:grid-cols-2">
              <div className={`project-preview bg-gradient-to-br ${featured.accent} relative min-h-[280px] lg:min-h-full`}>
                <div className="absolute inset-0 grid-overlay opacity-60" />
                <div className="relative z-10 p-8 h-full flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between gap-3 flex-wrap">
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-400/40 backdrop-blur">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1.5 inline-block" />
                      In progress
                    </Badge>
                    <PlatformIcon platform={featured.platform} />
                  </div>

                  {featured.modules && (
                    <div className="grid gap-3">
                      {featured.modules.map((mod) => (
                        <div
                          key={mod.name}
                          className="rounded-xl border border-foreground/10 bg-background/35 backdrop-blur-md p-3 flex items-start gap-3"
                        >
                          <div className="w-9 h-9 rounded-lg bg-primary/20 text-primary flex items-center justify-center shrink-0">
                            {moduleIcon(mod.icon)}
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{mod.name} module</p>
                            <p className="text-xs text-foreground/65 leading-relaxed mt-0.5">{mod.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-8 md:p-10 flex flex-col">
                <p className="font-mono text-xs text-primary tracking-widest uppercase mb-2">{featured.type}</p>
                <h3 className="font-display text-3xl md:text-4xl font-bold mb-2">{featured.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{featured.impact}</p>
                <p className="text-foreground/75 leading-relaxed mb-6">{featured.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {featured.features.map((f) => (
                    <Badge key={f} variant="secondary" className="chip-pop text-xs">{f}</Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 mb-8">
                  {featured.technologies.map((t) => (
                    <Badge key={t} variant="outline" className="text-xs border-primary/25 font-mono">{t}</Badge>
                  ))}
                </div>

                <div className="mt-auto">
                  <span className="inline-flex items-center gap-2 text-sm font-mono text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active development · 3 modules
                  </span>
                </div>
              </div>
            </article>
          </TiltCard>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          {rest.map((project, index) => (
            <Reveal key={project.id} variant="up" delay={index * 80} className="h-full">
              <TiltCard className="h-full" maxTilt={8}>
                <article className="card-futuristic holo-edge rounded-2xl overflow-hidden h-full flex flex-col group">
                  <div className={`project-preview relative h-40 bg-gradient-to-br ${project.accent}`}>
                    <div className="absolute inset-0 grid-overlay opacity-50" />
                    <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <PlatformIcon platform={project.platform} />
                        {project.status === "current" && (
                          <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-400/40 text-[10px]">
                            In progress
                          </Badge>
                        )}
                      </div>
                      {project.link !== "#" ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-full bg-background/40 backdrop-blur border border-border/50 hover:border-primary/50 transition-colors"
                          aria-label={`Open ${project.title}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : null}
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 h-16 rounded-xl border border-foreground/10 bg-background/20 backdrop-blur-sm overflow-hidden">
                      <div className="p-3 space-y-2">
                        <div className="h-1.5 w-1/2 rounded bg-primary/50" />
                        <div className="h-1.5 w-full rounded bg-foreground/15" />
                        <div className="h-1.5 w-4/5 rounded bg-foreground/10" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="font-mono text-[11px] tracking-wider uppercase text-primary mb-1">{project.type}</p>
                    <h3 className="font-display text-xl font-bold mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{project.impact}</p>
                    <p className="text-sm text-foreground/70 leading-relaxed mb-4 flex-1">{project.description}</p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.map((t) => (
                        <Badge key={t} variant="outline" className="text-[10px] border-primary/25 font-mono chip-pop">{t}</Badge>
                      ))}
                    </div>

                    {project.link !== "#" ? (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex">
                        <Button size="sm" variant="outline" className="rounded-full button-pop">
                          Live demo <ExternalLink className="ml-2 h-3.5 w-3.5" />
                        </Button>
                      </a>
                    ) : project.status === "current" ? (
                      <span className="text-xs font-mono text-emerald-400 inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Building now
                      </span>
                    ) : (
                      <span className="text-xs font-mono text-muted-foreground">Private / internal product</span>
                    )}
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
