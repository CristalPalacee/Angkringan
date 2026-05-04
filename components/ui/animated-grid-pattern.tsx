"use client";

import { useMemo, type ComponentPropsWithoutRef } from "react";
import { motion } from "motion/react";

import { cn } from "@/lib/utils";

export interface AnimatedGridPatternProps extends ComponentPropsWithoutRef<"svg"> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  strokeDasharray?: number;
  numSquares?: number;
  maxOpacity?: number;
  duration?: number;
}

export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = 0,
  numSquares = 24,
  className,
  maxOpacity = 0.32,
  duration = 4,
  ...props
}: AnimatedGridPatternProps) {
  const squares = useMemo(
    () =>
      Array.from({ length: numSquares }, (_, index) => ({
        id: index,
        x: ((index * 17) % 100) + 2,
        y: ((index * 13) % 100) + 2,
        delay: (index % 8) * 0.25,
      })),
    [numSquares]
  );

  return (
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full fill-white/12 stroke-white/12",
        className
      )}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      {...props}
    >
      <defs>
        <pattern
          id="neon-grid-pattern"
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" strokeDasharray={strokeDasharray} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#neon-grid-pattern)" />
      {squares.map((square) => (
        <motion.rect
          key={square.id}
          x={square.x}
          y={square.y}
          width="3.2"
          height="3.2"
          fill="currentColor"
          initial={{ opacity: 0.04 }}
          animate={{ opacity: [0.06, maxOpacity, 0.06] }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: square.delay,
          }}
        />
      ))}
    </svg>
  );
}
