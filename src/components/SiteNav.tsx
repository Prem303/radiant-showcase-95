import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeStudio from "@/components/ThemeStudio";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#freelance", label: "Freelance" },
  { href: "#contact", label: "Contact" },
];

const SiteNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0.01 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-500",
        scrolled
          ? "py-3 bg-background/70 backdrop-blur-xl border-b border-border/60 shadow-[0_8px_30px_hsl(var(--foreground)/0.04)]"
          : "py-5 bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <a href="#top" className="font-display text-lg md:text-xl font-bold tracking-tight link-draw shrink-0">
          Prem<span className="text-primary">.</span>Kumar
        </a>

        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "px-2.5 xl:px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap",
                active === link.href
                  ? "text-primary bg-primary/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#freelance"
            className="ml-2 px-3.5 py-2 text-sm font-semibold rounded-full bg-primary text-primary-foreground button-pop shadow-[0_0_24px_hsl(var(--primary)/0.35)] whitespace-nowrap"
          >
            Hire freelance
          </a>
          <div className="ml-1 shrink-0">
            <ThemeStudio />
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeStudio />
          <button
            type="button"
            className="p-2 rounded-lg border border-border/70"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl px-4 py-4">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "px-3 py-2.5 rounded-lg text-sm font-medium",
                  active === link.href ? "text-primary bg-primary/10" : "text-foreground/80"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#freelance"
              onClick={() => setOpen(false)}
              className="mt-2 px-3 py-2.5 text-sm font-semibold rounded-full bg-primary text-primary-foreground text-center"
            >
              Hire freelance
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteNav;
