import { useRef, type MouseEvent, type ReactNode, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees */
  maxTilt?: number;
  /** Perspective in px */
  perspective?: number;
  /** Scale on hover */
  scale?: number;
  disabled?: boolean;
};

const TiltCard = ({
  children,
  className,
  maxTilt = 8,
  perspective = 1000,
  scale = 1.02,
  disabled = false,
}: TiltCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef<number>(0);

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
    el.style.setProperty("--tilt-scale", "1");
    el.style.setProperty("--glow-x", "50%");
    el.style.setProperty("--glow-y", "50%");
  };

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    const el = ref.current;
    if (!el) return;

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltX = (0.5 - y) * maxTilt * 2;
      const tiltY = (x - 0.5) * maxTilt * 2;

      el.style.setProperty("--tilt-x", `${tiltX}deg`);
      el.style.setProperty("--tilt-y", `${tiltY}deg`);
      el.style.setProperty("--tilt-scale", String(scale));
      el.style.setProperty("--glow-x", `${x * 100}%`);
      el.style.setProperty("--glow-y", `${y * 100}%`);
    });
  };

  const style = {
    "--tilt-x": "0deg",
    "--tilt-y": "0deg",
    "--tilt-scale": "1",
    "--glow-x": "50%",
    "--glow-y": "50%",
    "--tilt-perspective": `${perspective}px`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={cn("tilt-card rounded-2xl", className)}
    >
      <div className="tilt-card-inner">
        {children}
        <div className="tilt-card-shine" aria-hidden />
      </div>
    </div>
  );
};

export default TiltCard;
