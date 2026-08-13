import { type CSSProperties, type ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "up" | "down" | "left" | "right" | "scale" | "blur";
  delay?: number;
  duration?: number;
};

const Reveal = ({
  children,
  className,
  variant = "up",
  delay = 0,
  duration = 700,
}: RevealProps) => {
  const [ref, inView] = useInView<HTMLDivElement>();

  const style = {
    "--reveal-delay": `${delay}ms`,
    "--reveal-duration": `${duration}ms`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        "reveal",
        `reveal-${variant}`,
        inView && "reveal-visible",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Reveal;
