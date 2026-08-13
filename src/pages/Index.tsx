import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import FreelanceCTA from "@/components/FreelanceCTA";
import Contact from "@/components/Contact";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <FreelanceCTA />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
