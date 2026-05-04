import Link from "next/link";

import { siteContent } from "@/data/site-content";
import { createWhatsappLink } from "@/lib/whatsapp";
import { BorderBeam } from "@/components/ui/border-beam";
import { SectionHeading } from "@/components/landing/section-heading";

export function LocationSection() {
  const whatsappHref = createWhatsappLink(siteContent.finalCta.message);

  return (
    <section id="lokasi" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Location"
          title="Kalau lampu gerobaknya masih nyala, berarti kamu masih bisa mampir."
          description="Alamat, jam buka, dan akses cepat ke Maps ditata sebagai section yang tetap aman walau belum memakai embed peta penuh."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <article className="surface-card rounded-[2rem] p-6">
            <BorderBeam
              size={140}
              duration={8}
              colorFrom="#ffd166"
              colorTo="#ff6b1a"
              borderWidth={1.4}
            />
            <div className="relative">
              <p className="section-kicker">Alamat Gerobak</p>
              <h3 className="mt-4 text-1xl md:text-2xl font-semibold text-white">
                {siteContent.location.address}
              </h3>
              <div className="mt-8 space-y-4 text-sm leading-7 text-smoke">
                <p>
                  <span className="font-semibold text-white">Jam buka:</span>{" "}
                  {siteContent.location.hours}
                </p>
                <p>
                  <span className="font-semibold text-white">Parkir:</span>{" "}
                  {siteContent.location.parking}
                </p>
                <p>
                  <span className="font-semibold text-white">Catatan:</span> Cocok untuk
                  singgah sebentar atau nongkrong panjang sampai malam makin sepi.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={siteContent.location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/6 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[var(--brand-lamp)]/40 hover:bg-white/10"
                >
                  {siteContent.location.mapLabel}
                </Link>
                <Link
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[var(--brand-ember)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand-asphalt)]"
                >
                  Tanya Jalur
                </Link>
              </div>
            </div>
          </article>

          <article className="surface-card min-h-[26rem] rounded-[2rem] p-6">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,209,102,0.18),transparent_0_30%),linear-gradient(135deg,rgba(255,107,26,0.16),rgba(179,107,255,0.12)),linear-gradient(180deg,rgba(7,7,8,0.35),rgba(7,7,8,0.8))]" />
              <div className="absolute inset-x-8 top-8 rounded-full border border-white/10 bg-black/28 px-4 py-3 font-mono text-xs uppercase tracking-[0.28em] text-[var(--brand-lamp)] backdrop-blur">
                Map Placeholder • Safe External Link
              </div>
              <div className="relative z-10 flex h-full items-end p-8">
                <div className="max-w-md">
                  <p className="font-heading md:text-6xl sm:text-4xl text-2xl leading-none tracking-[0.08em] text-white">
                    {siteContent.location.city}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--brand-smoke)]">
                    Embed peta belum dipasang di v1 agar tetap ringan dan aman. Saat data final
                    sudah fix, area ini bisa diganti ke preview Maps atau snapshot lokasi nyata.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
