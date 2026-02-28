"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export function HeroOrb() {
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    let frame: number;
    const animate = () => {
      setPulse((Date.now() % 4000) / 4000);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const scale = 1 + Math.sin(pulse * Math.PI * 2) * 0.08;
  const innerScale = 1 + Math.sin(pulse * Math.PI * 2 + 1) * 0.05;

  return (
    <div className="relative flex items-center justify-center">
      {/* Outermost glow */}
      <div
        className="absolute h-72 w-72 rounded-full bg-primary/10 blur-2xl md:h-80 md:w-80"
        style={{ transform: `scale(${scale})` }}
      />
      {/* Mid ring */}
      <div
        className="absolute h-56 w-56 rounded-full bg-primary/15 blur-xl md:h-64 md:w-64"
        style={{ transform: `scale(${innerScale})` }}
      />
      {/* Inner ring */}
      <div className="absolute h-44 w-44 rounded-full bg-gradient-to-br from-primary/20 to-accent/15 blur-sm md:h-52 md:w-52" />

      {/* Core orb */}
      <div
        className={cn(
          "relative flex h-36 w-36 items-center justify-center rounded-full border border-primary/30",
          "bg-gradient-to-br from-primary/25 via-card to-accent/15 md:h-44 md:w-44"
        )}
      >
        {/* Animated bars */}
        <div className="flex items-end gap-1">
          {[0, 1, 2, 3, 4].map((i) => {
            const h = 10 + Math.sin(pulse * Math.PI * 2 + i * 0.8) * 14;
            return (
              <div
                key={i}
                className="w-1.5 rounded-full bg-primary transition-all duration-200 md:w-2"
                style={{ height: `${h}px` }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
