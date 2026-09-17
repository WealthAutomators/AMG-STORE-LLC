"use client";

import Image from "next/image";
import Link from "next/link";
import { categoryShowcase, homepageShowcaseSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";

export function CategoryShowcase() {
  const products = getProductsBySlugs(homepageShowcaseSlugs);

  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="relative min-h-[380px] overflow-hidden md:min-h-[520px]">
            <Image
              src={categoryShowcase.image}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative flex h-full min-h-[380px] flex-col justify-end p-8 text-white md:min-h-[520px] md:p-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">{categoryShowcase.eyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl font-medium md:text-4xl">{categoryShowcase.title}</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">{categoryShowcase.description}</p>
              <Button asChild size="lg" className="mt-6 w-fit bg-white text-primary hover:bg-white/90">
                <Link href={categoryShowcase.buttonLink}>{categoryShowcase.buttonText}</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
