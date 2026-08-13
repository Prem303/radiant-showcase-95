import { Linkedin, Mail, MessageCircle } from "lucide-react";

const SiteFooter = () => {
  return (
    <footer className="relative border-t border-border/60 py-12 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <p className="font-display text-xl font-bold tracking-tight">
            Prem Kumar Mukiti
          </p>
          <p className="text-sm text-muted-foreground mt-1 font-mono">
            Available for freelance · Web & Mobile · Hyderabad
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="mailto:premkumarm8008@gmail.com"
            className="p-2.5 rounded-full border border-border/70 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 button-pop"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="https://wa.me/917730027005"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-border/70 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 button-pop"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="https://linkedin.com/in/premkumar-mukiti"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full border border-border/70 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 button-pop"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

        <p className="text-xs text-muted-foreground font-mono">
          © {new Date().getFullYear()} · Built for the interface
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;
