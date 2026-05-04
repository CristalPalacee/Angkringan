import { siteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/landing/section-heading";

export function WhyUsSection() {
  return (
    <section className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Why Us"
          title="Alasan orang mampir, duduk lama, lalu balik lagi besok malam."
          description="Yang dijual bukan cuma nasi kucing atau sate. Ada ritme malam, visual yang sengaja dibikin beda, dan harga yang tetap aman."
        />

        <div className="mt-14 container mx-auto max-w-5xl grid gap-6 lg:grid-cols-2">
          {siteContent.reasons.map((reason) => (
            <article key={reason.title} className="surface-card rounded-(--radius-card) p-6">
              <p className="font-heading md:text-5xl sm:text-3xl text-2xl tracking-widest text-lamp">
                {reason.stat}
              </p>
              <h3 className="mt-6 text-2xl font-semibold text-white">{reason.title}</h3>
              <p className="mt-3 text-sm leading-7 text-smoke">
                {reason.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
