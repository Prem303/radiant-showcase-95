import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const Skills = () => {
  const stacks = [
    {
      title: "Languages",
      items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
    },
    {
      title: "Web & Mobile",
      items: [
        "React.js",
        "React Native CLI",
        "Redux Toolkit",
        "RTK Query",
        "Context API",
        "Redux Persist",
        "React Navigation",
      ],
    },
    {
      title: "UI Systems",
      items: [
        "Material UI (MUI)",
        "React Native Paper",
        "Tailwind CSS",
        "Framer Motion",
        "Responsive Design",
        "React Hook Form",
        "Yup",
        "Zod",
      ],
    },
    {
      title: "APIs & Authentication",
      items: [
        "REST APIs",
        "Axios",
        "Fetch API",
        "JWT Authentication",
        "Role-Based Access Control (RBAC)",
        "Authorization",
        "API Integration",
        "Error Handling",
      ],
    },
    {
      title: "Performance",
      items: [
        "Lazy Loading",
        "Code Splitting",
        "Memoization",
        "Debouncing & Throttling",
        "Image Optimization",
        "Bundle Optimization",
        "Caching",
        "React Performance Optimization",
      ],
    },
    {
      title: "Testing & Debugging",
      items: [
        "Chrome DevTools",
        "React Developer Tools",
        "Postman",
        "API Debugging",
        "Console/Network Debugging",
      ],
    },
    {
      title: "Build & Development Tools",
      items: ["Vite", "npm", "Node.js", "Git", "GitHub", "VS Code", "ESLint", "Prettier"],
    },
    {
      title: "Deployment & Cloud",
      items: [
        "Vercel",
        "Netlify",
        "AWS S3",
        "Nginx",
        "Docker",
        "Environment Variables",
        "CI/CD basics",
      ],
    },
    {
      title: "Backend Knowledge",
      items: ["Core Java", "Spring Boot", "Django", "PostgreSQL", "SQL", "Microservices basics"],
    },
    {
      title: "Mobile Development",
      items: [
        "React Native CLI",
        "Android Studio",
        "Gradle",
        "APK/AAB Builds",
        "Expo / EAS basics",
        "Native Android configuration",
      ],
    },
  ];

  const spotlight = [
    "React.js",
    "React Native",
    "TypeScript",
    "Redux Toolkit",
    "RTK Query",
    "Material UI",
    "JWT / RBAC",
    "Vite",
  ];

  return (
    <section id="skills" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[60vw] h-40 bg-primary/10 blur-[80px]" />

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <p className="section-kicker">Toolkit</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold">
              <span className="gradient-text">Skills & craft</span>
            </h2>
            <p className="text-foreground/70 mt-4">
              Full stack of languages, frameworks, tooling, and delivery skills I use to ship web & mobile products.
            </p>
          </div>
        </Reveal>

        <Reveal variant="up" className="mb-10">
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {spotlight.map((skill, i) => (
              <span
                key={skill}
                className="skill-orb font-mono text-sm px-4 py-2 rounded-full border border-primary/35 bg-primary/10 text-primary"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 max-w-7xl mx-auto">
          {stacks.map((stack, index) => (
            <Reveal key={stack.title} variant="up" delay={index * 50} className="h-full">
              <TiltCard className="h-full" maxTilt={6}>
                <div className="card-futuristic holo-edge rounded-2xl p-6 h-full group">
                  <div className="flex items-center justify-between mb-5 gap-3">
                    <h3 className="font-display font-semibold text-lg leading-tight">{stack.title}</h3>
                    <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))] group-hover:scale-150 transition-transform shrink-0" />
                  </div>
                  <ul className="space-y-2.5">
                    {stack.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-foreground/75 hover:text-foreground transition-colors"
                      >
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-primary/80 shrink-0" />
                        <span className="font-mono text-[13px] leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
