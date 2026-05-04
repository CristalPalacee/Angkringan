import { siteContent } from "@/data/site-content";
import { SectionHeading } from "@/components/landing/section-heading";

export function AtmosphereSection() {
  return (
    <section id="suasana" className="relative py-24">
      <div className="section-shell">
        <SectionHeading
          kicker="Atmosphere"
          title="Visualisasi"
          description=" Menggambarkan suasana malam di pinggir jalan."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="surface-card min-h-112 rounded-[2rem] p-6">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02))] p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,107,26,0.28),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(179,107,255,0.22),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.04),rgba(0,0,0,0.24))]" />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="py-4">
                  <p className="section-kicker">Night Mood Board</p>
                  <h3 className="mt-4 max-w-lg font-bold text-2xl leading-none tracking-[0.08em] text-white md:text-5xl">
                    ASPAL, ASAP, DAN LAMPU JALAN.
                  </h3>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {siteContent.atmosphere.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-[1.25rem] border border-white/10 bg-black/24 p-4 backdrop-blur"
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--brand-lamp)]">
                        {item.accent}
                      </p>
                      <h4 className="mt-3 text-lg font-semibold text-white">{item.title}</h4>
                      <p className="mt-2 text-sm leading-6 text-[var(--brand-smoke)]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="surface-card rounded-[2rem] p-6">
              <p className="section-kicker">Spot Notes</p>
              <p className="mt-4 text-2xl font-semibold text-white">
                Copy ini nanti mudah diganti menjadi foto gerobak, sate bakar, dan suasana kursi
                plastik malam hari.
              </p>
            </div>
            <div className="surface-card rounded-[2rem] p-6">
              <div className="grid gap-3">
                <div className="rounded-[1.25rem] border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/82">
                  Warm lamp reflections on wet asphalt.
                </div>
                <div className="rounded-[1.25rem] border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/82">
                  Sate smoke layers drifting through the traffic light.
                </div>
                <div className="rounded-[1.25rem] border border-white/10 bg-white/6 px-4 py-4 text-sm text-white/82">
                  Crowd energy made for mahasiswa, pekerja malam, dan komunitas.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
