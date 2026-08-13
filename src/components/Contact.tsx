import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, Linkedin, MapPin, Send, CheckCircle, MessageCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { useForm, ValidationError } from "@formspree/react";
import Reveal from "@/components/Reveal";
import TiltCard from "@/components/TiltCard";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Freelance project inquiry",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formspreeState, formspreeSubmit] = useForm("mgolawgv");

  useEffect(() => {
    if (formspreeState.succeeded) {
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "Freelance project inquiry", message: "" });
      fireConfetti();
      setTimeout(() => setSubmitted(false), 5000);
    }
  }, [formspreeState.succeeded]);

  const fireConfetti = () => {
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 28, spread: 360, ticks: 55, zIndex: 9999 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);
      const particleCount = 40 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.2 } });
    }, 250);
  };

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "premkumarm8008@gmail.com",
      href: "mailto:premkumarm8008@gmail.com",
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone",
      value: "+91 7730027005",
      href: "tel:+917730027005",
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      label: "WhatsApp",
      value: "Chat on WhatsApp",
      href: "https://wa.me/917730027005",
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      value: "premkumar-mukiti",
      href: "https://linkedin.com/in/premkumar-mukiti",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Hyderabad, India",
      href: "#",
    },
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Please enter a valid email";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length === 0) {
      setErrors({});
      formspreeSubmit(e);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden section-mesh">
      <div className="absolute inset-0 grid-overlay opacity-40 pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[45vw] max-w-xl aspect-square rounded-full bg-primary/10 blur-[100px]" />

      <div className="container mx-auto relative z-10">
        <Reveal variant="blur">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <p className="section-kicker">Freelance &amp; full-time</p>
            <h2 className="section-heading text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Start a project with me</span>
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Have a freelance brief, contract role, or product idea? Message me on WhatsApp or send details below — I usually reply within 24–48 hours.
            </p>
          </div>
        </Reveal>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-stretch">
          <Reveal variant="left" className="h-full">
            <TiltCard className="h-full" maxTilt={4}>
              <Card className="card-futuristic holo-edge h-full flex flex-col overflow-hidden border-0 shadow-none bg-transparent">
                <CardHeader className="border-b border-border/50 pb-4">
                  <CardTitle className="font-display text-2xl">Send a message</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 pt-6">
                  {submitted ? (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6">
                      <CheckCircle className="h-12 w-12 text-emerald-500 mb-4 animate-bounce-soft" />
                      <h4 className="text-lg font-medium">Message sent</h4>
                      <p className="text-sm text-foreground/70 mt-2">Thanks — I&apos;ll get back to you soon.</p>
                      <Button size="sm" className="mt-4 button-pop rounded-full" onClick={() => setSubmitted(false)}>
                        Send another
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5 h-full flex flex-col" aria-live="polite">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Full name</label>
                          <Input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name"
                            className={`h-11 rounded-xl bg-background/40 ${errors.name ? "border-destructive" : "border-border/70 focus:border-primary"}`}
                          />
                          {errors.name && <p className="text-destructive text-xs">{errors.name}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm font-medium">Email</label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="you@company.com"
                            className={`h-11 rounded-xl bg-background/40 ${errors.email ? "border-destructive" : "border-border/70 focus:border-primary"}`}
                          />
                          {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
                          <ValidationError prefix="Email" field="email" errors={formspreeState.errors} />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-medium">Subject</label>
                        <Input
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Project, role, or idea"
                          className={`h-11 rounded-xl bg-background/40 ${errors.subject ? "border-destructive" : "border-border/70 focus:border-primary"}`}
                        />
                        {errors.subject && <p className="text-destructive text-xs">{errors.subject}</p>}
                      </div>

                      <div className="space-y-2 flex-1">
                        <label className="text-sm font-medium">Message</label>
                        <Textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about the product or opportunity..."
                          className={`min-h-[140px] rounded-xl bg-background/40 resize-none ${errors.message ? "border-destructive" : "border-border/70 focus:border-primary"}`}
                        />
                        {errors.message && <p className="text-destructive text-xs">{errors.message}</p>}
                        <ValidationError prefix="Message" field="message" errors={formspreeState.errors} />
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        disabled={formspreeState.submitting}
                        className="w-full rounded-full button-pop font-semibold shadow-[0_0_28px_hsl(var(--primary)/0.35)]"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        {formspreeState.submitting ? "Sending..." : "Send message"}
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </TiltCard>
          </Reveal>

          <Reveal variant="right" delay={100} className="h-full">
            <div className="flex flex-col gap-4 h-full">
              {contactInfo.map((contact) => {
                const Tag = contact.href === "#" ? "div" : "a";
                return (
                  <Tag
                    key={contact.label}
                    {...(contact.href !== "#"
                      ? {
                          href: contact.href,
                          target: contact.href.startsWith("http") ? "_blank" : undefined,
                          rel: contact.href.startsWith("http") ? "noopener noreferrer" : undefined,
                        }
                      : {})}
                    className="group block"
                  >
                    <div className="card-futuristic holo-edge rounded-2xl p-4 flex items-center gap-4 hover:border-primary/45 transition-all duration-300 hover:-translate-y-0.5">
                      <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                        {contact.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">{contact.label}</p>
                        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{contact.value}</p>
                      </div>
                    </div>
                  </Tag>
                );
              })}

              <div className="mt-auto card-futuristic rounded-2xl p-5 border border-primary/25 bg-gradient-to-br from-primary/10 to-accent/5">
                <p className="font-display font-semibold mb-3">Currently available</p>
                <ul className="space-y-2 text-sm text-foreground/75">
                  <li className="flex gap-2"><span className="text-emerald-400">●</span> Freelance / contract projects</li>
                  <li className="flex gap-2"><span className="text-primary">▸</span> Web apps, dashboards &amp; React Native</li>
                  <li className="flex gap-2"><span className="text-primary">▸</span> Response window: 24–48 hours</li>
                  <li className="flex gap-2"><span className="text-primary">▸</span> Timezone: IST (UTC+5:30)</li>
                </ul>
                <a
                  href="https://wa.me/917730027005?text=Hi%20Prem%2C%20I%27d%20like%20to%20discuss%20a%20freelance%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
                >
                  <MessageCircle className="w-4 h-4" />
                  Quick chat on WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
