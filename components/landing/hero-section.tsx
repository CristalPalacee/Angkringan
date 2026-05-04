import Link from "next/link";

import { siteContent } from "@/data/site-content";
import { createWhatsappLink } from "@/lib/whatsapp";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { Particles } from "@/components/ui/particles";
import { WhatsappButton } from "@/components/landing/whatsapp-button";

export function HeroSection() {
  const whatsappHref = createWhatsappLink(siteContent.hero.primaryMessage);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-0 pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      <AnimatedGridPattern
        className="absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,white,transparent_80%)]"
        numSquares={60}
        maxOpacity={0.3}
        duration={5}
      />
      <Particles
        className="absolute inset-0 opacity-60"
        quantity={90}
        color="#ffd166"
        size={0.8}
      />
      <div className="absolute left-0 top-20 h-64 w-64 rounded-full bg-(--brand-ember)/24 blur-[120px]" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-(--brand-neon)/22 blur-[140px]" />

      <div className="section-shell relative z-10 grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="max-w-3xl">
          <div className="inline-flex max-w-full rounded-full border border-white/10 bg-white/5 px-3 py-2 text-center text-[10px] leading-4 font-medium tracking-[0.18em] uppercase text-[var(--brand-smoke)] backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.28em]">
            {siteContent.hero.badge}
          </div>

          <p className="mt-6 text-4xl md:text-6xl uppercase font-extrabold tracking-[0.28em] text-lamp sm:text-xs sm:tracking-widest">
            {siteContent.hero.headline}
          </p>

          <h1 className="headline-glow mt-4 md:text-2xl text-2xl  font-bold md:text-[clamp(3rem,16vw,6.75rem)]  text-white sm:mt-6 ">
            {siteContent.hero.title}
            <span className="mt-2 block bg-linear-to-r from-ember via-lamp to-neon bg-clip-text text-transparent">
              {siteContent.hero.highlightedTitle}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--brand-smoke)] sm:mt-6 sm:text-base sm:leading-8">
            {siteContent.hero.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <WhatsappButton href={whatsappHref} className="w-full sm:w-auto">
              {siteContent.hero.primaryCta}
            </WhatsappButton>
            <Link
              href="#menu"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[var(--brand-lamp)]/40 hover:bg-white/10 sm:w-auto sm:px-8 sm:tracking-[0.2em]"
            >
              {siteContent.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <div className="surface-card rounded-[1.75rem] p-4 sm:rounded-[2rem] sm:p-6">
          <div className="rounded-[1.25rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] p-4 sm:rounded-[1.5rem] sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="section-kicker">Night Market Signal</p>
                <h2 className="mt-3 font-heading text-3xl tracking-[0.1em] text-white sm:text-4xl sm:tracking-[0.12em]">
                  OPEN LATE
                </h2>
              </div>
              <div className="w-fit rounded-full border border-[var(--brand-lamp)]/30 bg-[var(--brand-lamp)]/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--brand-lamp)] sm:text-xs sm:tracking-[0.26em]">
                {siteContent.brand.city}
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
              {siteContent.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1rem] border border-white/10 bg-black/20 p-4 sm:rounded-[1.25rem]"
                >
                  <p className="font-heading text-3xl tracking-[0.08em] text-white sm:text-4xl sm:tracking-[0.1em]">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--brand-smoke)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-[1.25rem] border border-[var(--brand-ember)]/20 bg-[linear-gradient(135deg,rgba(255,107,26,0.2),rgba(179,107,255,0.08))] p-4 sm:mt-6 sm:rounded-[1.5rem] sm:p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--brand-lamp)] sm:text-xs sm:tracking-[0.3em]">
                Neon Gerobak Midnight
              </p>
              <p className="mt-3 text-sm leading-6 text-white/78 sm:leading-7">
                Visual gelap, glow hangat, dan ritme malam yang dibuat untuk menjual suasana
                angkringan, bukan sekadar daftar makanan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
