import { HeroBanner } from "@/components/homepage/hero-banner";
import { FeaturesRow } from "@/components/homepage/features-row";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { HomeCatalogCarousel } from "@/components/homepage/home-catalog-carousel";
import { EditorialPromo } from "@/components/homepage/editorial-promo";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { CategoryShowcase } from "@/components/homepage/category-showcase";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <FeaturesRow />
      <CategoryCarousel />
      <FeaturedCollection />
      <HomeCatalogCarousel />
      <EditorialPromo />
      <NewArrivals />
      <CategoryShowcase />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
