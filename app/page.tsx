import { AtmosphereSection } from "@/components/landing/atmosphere-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { GallerySection } from "@/components/landing/gallery-section";
import { HeroSection } from "@/components/landing/hero-section";
import { LocationSection } from "@/components/landing/location-section";
import { MenuSection } from "@/components/landing/menu-section";
import { Navbar } from "@/components/landing/navbar";
import { PackageSection } from "@/components/landing/package-section";
import { TestimonialsSection } from "@/components/landing/testimonial-section";
import { WhyUsSection } from "@/components/landing/why-us-section";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
       <main className="relative overflow-hidden">
       <HeroSection />
        <MenuSection />
        <PackageSection />
        <WhyUsSection />
        <AtmosphereSection />
        <GallerySection />
        <TestimonialsSection />
        <LocationSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </>
  );
}
