import Link from "next/link";

import { siteContent } from "@/data/site-content";
import { createWhatsappLink } from "@/lib/whatsapp";
import { WhatsappButton } from "@/components/landing/whatsapp-button";

export function FinalCtaSection() {
  const whatsappHref = createWhatsappLink(siteContent.finalCta.message);

  return (
    <section id="pesan" className="relative py-24">
      <div className="section-shell">
        <div className="surface-card rounded-[2rem] p-6 sm:p-8 md:p-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,107,26,0.16),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(179,107,255,0.14),transparent_32%)]" />
          <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="section-kicker">Final CTA</p>
              <h2 className="mt-4 font-bold md:text-5xl  text-[40px] leading-none md:tracking-wider tracking-widest text-white ">
                {siteContent.finalCta.title}
              </h2>
              <p className="mt-5 text-base leading-8 text-[var(--brand-smoke)] md:text-lg">
                {siteContent.finalCta.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <WhatsappButton href={whatsappHref}>
                {siteContent.finalCta.primaryLabel}
              </WhatsappButton>
              <Link
                href={siteContent.location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[var(--brand-lamp)]/40 hover:bg-white/10"
              >
                {siteContent.finalCta.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
