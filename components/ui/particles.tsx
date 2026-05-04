"use client";

import { useMemo, type ComponentPropsWithoutRef } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

interface ParticlesProps extends ComponentPropsWithoutRef<"div"> {
  quantity?: number;
  size?: number;
  color?: string;
  vx?: number;
  vy?: number;
}

export function Particles({
  className,
  quantity = 60,
  size = 0.8,
  color = "#ffffff",
  vx = 10,
  vy = 14,
  ...props
}: ParticlesProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: quantity }, (_, index) => ({
        id: index,
        left: ((index * 11) % 100) + "%",
        top: ((index * 7) % 100) + "%",
        scale: 0.6 + ((index % 5) * 0.18),
        duration: 8 + (index % 6),
        delay: (index % 7) * 0.5,
      })),
    [quantity]
  );

  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      {...props}
    >
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: particle.left,
            top: particle.top,
            width: `${size * particle.scale}px`,
            height: `${size * particle.scale}px`,
            backgroundColor: color,
            boxShadow: `0 0 18px ${color}`,
          }}
          animate={{
            x: [0, vx * particle.scale, 0],
            y: [0, vy * particle.scale, 0],
            opacity: [0.18, 0.55, 0.18],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
