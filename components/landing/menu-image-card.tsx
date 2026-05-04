import Image from "next/image";

import { cn } from "@/lib/utils";

type MenuImageCardProps = {
  title: string;
  imageSrc: string;
  imageAlt: string;
  imageReady?: boolean;
  badge?: string;
  variant?: "card" | "detail";
  className?: string;
};

export function MenuImageCard({
  title,
  imageSrc,
  imageAlt,
  imageReady = false,
  badge,
  variant = "card",
  className,
}: MenuImageCardProps) {
  const isDetail = variant === "detail";

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))]",
        isDetail ? "min-h-84 p-6 sm:min-h-96" : "aspect-4/3 p-4",
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,209,102,0.18),transparent_0_34%),radial-gradient(circle_at_bottom_right,rgba(179,107,255,0.16),transparent_0_28%),linear-gradient(180deg,rgba(255,107,26,0.12),rgba(7,7,8,0.24))]" />

      {imageReady ? (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes={isDetail ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.04),rgba(0,0,0,0.52))]" />
        </>
      ) : null}

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="rounded-full border border-white/10 bg-black/28 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--brand-lamp)] backdrop-blur">
            {imageReady ? "Menu Photo" : "Image Slot"}
          </div>
          {badge ? (
            <div className="rounded-full border border-white/10 bg-white/8 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-white/70 backdrop-blur">
              {badge}
            </div>
          ) : null}
        </div>

        {imageReady ? (
          <div className="rounded-[1.2rem] border border-white/10 bg-black/24 px-4 py-3 backdrop-blur">
            <p className="text-sm leading-6 text-white/84">{title}</p>
          </div>
        ) : (
          <div className="rounded-[1.2rem] border border-white/10 bg-black/28 p-4 backdrop-blur">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text--lamp">
              Siapkan file gambar
            </p>
            <p className="mt-3 text-sm leading-6 text-white/84">{title}</p>
            <p className="mt-3 break-all font-mono text-[11px] leading-5 text-white/58">
              {imageSrc}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
