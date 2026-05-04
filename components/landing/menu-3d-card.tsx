"use client";

import Link from "next/link";
import { useState, type PointerEvent } from "react";

import { MenuImageCard } from "@/components/landing/menu-image-card";
import { BorderBeam } from "@/components/ui/border-beam";

type Menu3DCardProps = {
  slug: string;
  name: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imageReady?: boolean;
  price: string;
  badge: string;
};






export function Menu3DCard({
  slug,
  name,
  description,
  imageAlt,
  imageSrc,
  imageReady,
  price,
  badge,
}: Menu3DCardProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse") {
      return;
    }

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setRotate({ x: rotateX, y: rotateY });
  }

  function resetCard() {
    setRotate({ x: 0, y: 0 });
  }

  return (
    <Link
      href={`/menu/${slug}`}
      className="group relative block h-full perspective-distant"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetCard}
      onPointerUp={resetCard}
    >
      <article
        className="surface-card h-full min-h-72 rounded-(--radius-card) p-5 transition-transform duration-200 ease-out md:min-h-80 md:p-6 md:hover:-translate-y-1"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        <BorderBeam
          size={120}
          duration={7}
          colorFrom="#ff8f4d"
          colorTo="#b36bff"
          borderWidth={1.2}
        />
        <div className="absolute -right-12 top-0 h-28 w-28 rounded-full bg-(--brand-ember)/20 blur-3xl" />
        <div className="absolute -bottom-10 left-0 h-24 w-24 rounded-full bg-(--brand-neon)/16 blur-3xl" />

        <div className="relative z-10" style={{ transform: "translateZ(38px)" }}>
          <MenuImageCard
            title={name}
            imageSrc={imageSrc}
            imageAlt={imageAlt}
            imageReady={imageReady}
            badge={badge}
            variant="card"
          />
        </div>

        <h3
          className="relative z-10 mt-5 text-balance font-heading text-3xl leading-none tracking-[0.06em] text-white sm:text-4xl sm:tracking-[0.08em]"
          style={{ transform: "translateZ(65px)" }}
        >
          {name}
        </h3>

        <p
          className="relative z-10 mt-4 text-sm leading-7 text-smoke"
          style={{ transform: "translateZ(45px)" }}
        >
          {description}
        </p>

        <div
          className="relative z-10 mt-7 flex items-end justify-between gap-4"
          style={{ transform: "translateZ(70px)" }}
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/46">Mulai</p>
            <p className="font-heading text-3xl leading-none tracking-[0.06em] text-lamp sm:text-2xl sm:tracking-[0.08em]">
              {price}
            </p>
          </div>
          <span className="rounded-full border border-white/10 bg-white/8  p-3 py-1 text-[11px] font-medium text-white/76 sm:text-xs">
            Lihat Detail 
          </span>
        </div>
      </article>
    </Link>
  );
}
