"use client";

import { catalogCarousel, homepageCatalogCarouselSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { ProductCarousel } from "@/components/product/product-carousel";

export function HomeCatalogCarousel() {
  const products = getProductsBySlugs(homepageCatalogCarouselSlugs);

  return (
    <ProductCarousel
      title={catalogCarousel.title}
      items={products}
      viewMoreLink={catalogCarousel.viewMoreLink}
    />
  );
}
