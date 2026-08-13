import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle } from "lucide-react";
import Reveal from "@/components/Reveal";

const TimelineStepper = () => {
  const timeline = [
    {
      year: "2017 – 2020",
      title: "Diploma Completed",
      subtitle: "PACE Institute of Technology",
      description: "Completed Diploma in Mechanical Engineering (CGPA: 7.0), building a strong foundation in problem-solving and technical fundamentals.",
      status: "completed",
      type: "education"
    },
    {
      year: "2020 – 2023",
      title: "Bachelor's Degree",
      subtitle: "Rise Krishna Sai Prakasam Group of Institutions",
      description: "Graduated with B.Tech in Mechanical Engineering (CGPA: 6.4), then transitioned into software development.",
      status: "completed",
      type: "education"
    },
    {
      year: "2024",
      title: "Java Full Stack Certification",
      subtitle: "JSpiders",
      description: "Completed Java Full Stack Development certification, gaining Core Java and Spring Boot familiarity alongside frontend expertise.",
      status: "completed",
      type: "education"
    },
    {
      year: "Pre–Apr 2024",
      title: "Frontend Developer",
      subtitle: "Orchasp Limited, Hyderabad",
      description: "Built customer-facing React.js features with Material UI, Axios, React Hook Form, and Yup across product modules.",
      status: "completed",
      type: "career"
    },
    {
      year: "Apr 2024 – Present",
      title: "Associate Software Engineer",
      subtitle: "Orchasp Limited, Hyderabad",
      description: "Delivering scalable React.js and React Native applications across healthcare, AI, e-commerce, and document-management platforms.",
      status: "current",
      type: "career"
    },
    {
      year: "2024 – 2026",
      title: "Key Project Delivery",
      subtitle: "Indusayush, Induscrafts, IndusDigiLocker, Ultraclips AI & more",
      description: "Shipped EHR web/mobile apps, artisan e-commerce, digital document management, text-to-video AI, and interview simulator platforms.",
      status: "current",
      type: "projects"
    },
    {
      year: "Future",
      title: "Growth & Innovation",
      subtitle: "Frontend, Mobile & Full-Stack",
      description: "Continuing to deepen expertise in React Native, TypeScript, and full-stack collaboration while building high-performance product experiences.",
      status: "upcoming",
      type: "future"
    }
  ];

  const getTypeGradient = (type: string) => {
    switch (type) {
      case "education": return "from-blue-500 to-indigo-500";
      case "career": return "from-green-500 to-emerald-500";
      case "projects": return "from-purple-500 to-pink-500";
      case "future": return "from-orange-500 to-red-500";
      default: return "from-gray-500 to-gray-600";
    }
  };

  return (
    <section id="journey" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-primary/15 floating-animation"></div>
      <div className="absolute bottom-10 right-10 w-24 h-24 rounded-full bg-accent/10 floating-animation" style={{ animationDelay: '1.5s' }}></div>

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="section-kicker">Path</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold">
              <span className="gradient-text">Professional journey</span>
            </h2>
            <p className="mt-4 text-foreground/70">
              From engineering fundamentals to shipping production web & mobile products.
            </p>
          </div>
        </Reveal>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/30 timeline-line"></div>
            
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <Reveal key={index} variant="left" delay={index * 80}>
                  <div className="relative flex items-start gap-6 group">
                    <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${getTypeGradient(item.type)} group-hover:scale-110 group-hover:rotate-6 smooth-transition glow-effect`}>
                      {item.status === "completed" ? (
                        <CheckCircle className="h-8 w-8 text-white" />
                      ) : (
                        <Circle className={`h-8 w-8 text-white ${item.status === "current" ? "animate-pulse" : ""}`} />
                      )}
                    </div>
                    
                    <Card className="flex-1 card-shadow border-primary/20 hover:border-primary/40 smooth-transition scale-on-hover bg-card/50 backdrop-blur-sm overflow-hidden">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
                          <div>
                            <Badge variant="outline" className="mb-2 chip-pop">
                              {item.year}
                            </Badge>
                            <h3 className="text-xl font-semibold mb-1 group-hover:text-primary transition-colors duration-300">{item.title}</h3>
                            <p className="text-primary font-medium">{item.subtitle}</p>
                          </div>
                          
                          <Badge 
                            variant={item.status === "current" ? "default" : "secondary"}
                            className={`${item.status === "current" ? "bg-primary" : ""} chip-pop`}
                          >
                            {item.status}
                          </Badge>
                        </div>
                        
                        <p className="text-foreground/80 leading-relaxed">
                          {item.description}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineStepper;
