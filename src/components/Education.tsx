import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const Education = () => {
  const education = [
    {
      degree: "B.Tech, Mechanical Engineering",
      institution: "Rise Krishna Sai Prakasam Group of Institutions",
      location: "Ongole, Andhra Pradesh",
      year: "2020 – 2023",
      grade: "CGPA 6.4",
      type: "Undergraduate",
    },
    {
      degree: "Diploma, Mechanical Engineering",
      institution: "PACE Institute of Technology",
      location: "Vallur, Andhra Pradesh",
      year: "2017 – 2020",
      grade: "CGPA 7.0",
      type: "Diploma",
    },
  ];

  return (
    <section id="education" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="section-kicker">Foundation</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold">
              <span className="gradient-text">Education</span>
            </h2>
          </div>
        </Reveal>

        <div className="max-w-4xl mx-auto grid gap-5">
          {education.map((edu, index) => (
            <Reveal key={index} variant={index % 2 === 0 ? "left" : "right"} delay={index * 100}>
              <TiltCard>
                <article className="card-futuristic holo-edge rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row sm:items-center gap-5 justify-between group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold mb-1">{edu.degree}</h3>
                      <p className="text-primary font-medium mb-2">{edu.institution}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {edu.year}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {edu.location}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex sm:flex-col gap-2 sm:items-end">
                    <Badge variant="outline" className="chip-pop w-fit">{edu.type}</Badge>
                    <Badge className="bg-primary/15 text-primary border-primary/25 chip-pop w-fit">{edu.grade}</Badge>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}

          <Reveal variant="up" delay={220}>
            <TiltCard>
              <article className="card-futuristic holo-edge rounded-2xl p-6 md:p-7 flex flex-col sm:flex-row sm:items-center gap-5 justify-between group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <Award className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold mb-1">Java Full Stack Development</h3>
                    <p className="text-primary font-medium mb-2">JSpiders</p>
                    <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      2024
                    </span>
                  </div>
                </div>
                <Badge variant="outline" className="chip-pop w-fit">Certification</Badge>
              </article>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Education;
