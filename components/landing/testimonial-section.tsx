import { siteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/landing/section-heading";
import { Marquee } from "@/components/ui/marquee";

function TestimonialCard({
  quote,
  name,
  role,
}: {
  quote: string;
  name: string;
  role?: string;
}) {
  return (
    <article className="surface-card h-full w-88 rounded-[1.5rem] p-5">
      <p className="text-sm leading-7 text-white/84">“{quote}”</p>
      <div className="mt-5">
        <p className="font-semibold text-white">{name}</p>
        {role ? <p className="text-sm text-smoke">{role}</p> : null}
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Testimonials Marquee"
          title="Review yang bergerak seperti obrolan malam yang tidak cepat selesai."
          description="Testimoni masih menggunakan data contoh dari PRD, tapi formatnya sudah siap dihubungkan ke review final nanti."
          align="center"
        />
      </div>

      <div className="mt-12 space-y-4">
        <Marquee pauseOnHover className="[--duration:28s]">
          {siteContent.testimonials.map((item) => (
            <TestimonialCard
              key={`${item.name}-${item.role ?? item.quote.slice(0, 24)}`}
              quote={item.quote}
              name={item.name}
              role={item.role}
            />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:32s]">
          {siteContent.testimonials.map((item) => (
            <TestimonialCard
              key={`${item.role ?? item.quote.slice(-24)}-${item.name}`}
              quote={item.quote}
              name={item.name}
              role={item.role}
            />
          ))}
        </Marquee>
      </div>
    </section>
  );
}
