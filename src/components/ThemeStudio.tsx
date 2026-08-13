import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Monitor, Palette, Check } from "lucide-react";
import { usePalette } from "@/components/PaletteProvider";
import { PALETTES } from "@/lib/themes";
import { cn } from "@/lib/utils";

type ThemeStudioProps = {
  className?: string;
};

const ThemeStudio = ({ className }: ThemeStudioProps) => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { palette, setPalette } = usePalette();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!mounted) return null;

  const modes = [
    { id: "light", label: "Light", icon: Sun },
    { id: "dark", label: "Dark", icon: Moon },
    { id: "system", label: "System", icon: Monitor },
  ] as const;

  return (
    <div className={cn("relative shrink-0", className)}>
      <Button
        variant="outline"
        size="icon"
        aria-label="Open theme studio"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="rounded-full theme-toggle-btn backdrop-blur-md bg-background/70 border-primary/30 h-10 w-10"
      >
        <Palette className="w-4 h-4" />
      </Button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[60] cursor-default bg-transparent"
            aria-label="Close theme studio"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-[calc(100%+10px)] z-[70] w-[min(92vw,300px)] card-futuristic holo-edge rounded-2xl p-4 shadow-2xl border border-border/80 bg-background/95 backdrop-blur-xl animate-[fadeScaleIn_0.25s_ease-out]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-display font-semibold text-sm">Theme Studio</p>
                <p className="text-[11px] text-muted-foreground font-mono">Mode + palette</p>
              </div>
              <span className="text-[10px] font-mono px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/25">
                {resolvedTheme}
              </span>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">Appearance</p>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {modes.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTheme(id)}
                  className={cn(
                    "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs transition-all duration-300",
                    theme === id
                      ? "border-primary/50 bg-primary/15 text-primary shadow-[0_0_20px_hsl(var(--primary)/0.2)]"
                      : "border-border/70 hover:border-primary/30 hover:bg-foreground/5"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mb-2">Palettes</p>
            <div className="theme-studio-scroll space-y-2 max-h-[240px] overflow-y-auto pr-1">
              {PALETTES.map((item) => {
                const active = palette === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPalette(item.id)}
                    className={cn(
                      "w-full text-left rounded-xl border p-3 transition-all duration-300 group",
                      active
                        ? "border-primary/50 bg-primary/10"
                        : "border-border/70 hover:border-primary/35 hover:bg-foreground/[0.03]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="text-[11px] text-muted-foreground">{item.tagline}</p>
                      </div>
                      {active && <Check className="w-4 h-4 text-primary shrink-0" />}
                    </div>
                    <div className="flex gap-1.5">
                      {item.swatches.map((color) => (
                        <span
                          key={color}
                          className="h-2.5 flex-1 rounded-full border border-foreground/10"
                          style={{ background: color }}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ThemeStudio;
