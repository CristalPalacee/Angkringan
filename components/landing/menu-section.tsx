import { siteContent } from "@/data/site-content";
import { Menu3DCard } from "@/components/landing/menu-3d-card";
import { SectionHeading } from "@/components/landing/section-heading";

export function MenuSection() {
  return (
    <section id="menu" className="relative py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          kicker={siteContent.menuSection.kicker}
          title={siteContent.menuSection.title}
          description={siteContent.menuSection.description}
        />

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-2 xl:grid-cols-4">
          {siteContent.menuItems.map((item) => (
            <Menu3DCard
              slug={item.slug}
              key={item.name}
              name={item.name}
              description={item.description}
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              imageReady={item.imageReady}
              price={item.price}
              badge={item.badge}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
