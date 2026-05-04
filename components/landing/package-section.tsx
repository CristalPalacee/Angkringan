import { siteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/landing/section-heading";

export function PackageSection() {
  return (
    <section id="paket" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Paket Nongkrong"
          title="Pilihan hemat buat datang sendiri atau bawa satu circle."
          description="Setiap paket disusun untuk ritme malam yang berbeda: singgah sebentar, begadang, atau kumpul rame-rame."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {siteContent.packages.map((pkg) => (
            <article key={pkg.name} className="surface-card rounded-[var(--radius-card)] p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="section-kicker text-[var(--brand-ember)]">{pkg.badge}</p>
                  <h3 className="mt-3 font-heading text-4xl tracking-[0.08em] text-white">
                    {pkg.name}
                  </h3>
                </div>
                <span className="rounded-full border border-[var(--brand-lamp)]/22 bg-[var(--brand-lamp)]/10 p-2 py-2 font-mono text-xs uppercase tracking-[0.25em] text-[var(--brand-lamp)]">
                  {pkg.price}
                </span>
              </div>

              <p className="mt-4 text-sm leading-7 text-[var(--brand-smoke)]">{pkg.description}</p>

              <ul className="mt-6 space-y-3">
                {pkg.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-white/8 bg-black/18 px-4 py-3 text-sm text-white/84"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
