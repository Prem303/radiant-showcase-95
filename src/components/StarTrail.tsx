import { useEffect, useRef } from "react";

const STAR_COLORS = [
  "from-cyan-400 to-teal-300",
  "from-sky-400 to-cyan-200",
  "from-orange-400 to-amber-300",
  "from-teal-300 to-emerald-200",
  "from-blue-400 to-cyan-300"
];

function randomBetween(a: number, b: number) {
  return Math.random() * (b - a) + a;
}

const StarTrail = () => {
  const lastSpawn = useRef(0);
  const activeCount = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const handleMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn.current < 45 || activeCount.current > 18) return;
      lastSpawn.current = now;
      activeCount.current += 1;

      const star = document.createElement("div");
      const color = STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)];
      const size = randomBetween(6, 14);
      star.className = `
        pointer-events-none
        fixed
        z-[9999]
        rounded-full
        bg-gradient-to-br
        ${color}
        opacity-80
        animate-star-fade
        shadow-lg
      `;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${e.clientX - size / 2}px`;
      star.style.top = `${e.clientY - size / 2}px`;
      star.style.transition = "opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)";
      star.style.transform = `scale(${randomBetween(0.7, 1.2)}) rotate(${randomBetween(0, 360)}deg)`;

      document.body.appendChild(star);

      requestAnimationFrame(() => {
        star.style.opacity = "0";
        star.style.transform += ` translate(${randomBetween(-12, 12)}px, ${randomBetween(-28, -10)}px) scale(0.4)`;
      });

      setTimeout(() => {
        star.remove();
        activeCount.current = Math.max(0, activeCount.current - 1);
      }, 750);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return null;
};

export default StarTrail;
