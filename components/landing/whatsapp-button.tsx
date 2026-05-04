"use client";

import { type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";
import { ShimmerButton } from "@/components/ui/shimmer-button";

type WhatsappButtonProps = ComponentPropsWithoutRef<"button"> & {
  href: string;
};

export function WhatsappButton({
  href,
  className,
  children,
  ...props
}: WhatsappButtonProps) {
  return (
    <ShimmerButton
      className={cn(
        "px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] sm:px-8 sm:tracking-[0.2em]",
        className
      )}
      background="linear-gradient(135deg, rgba(255,107,26,0.92), rgba(255,142,65,0.92))"
      shimmerColor="#fff0d9"
      onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
      type="button"
      {...props}
    >
      {children}
    </ShimmerButton>
  );
}
