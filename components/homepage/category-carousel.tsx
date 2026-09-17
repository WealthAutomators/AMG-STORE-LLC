"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const homepageCategorySlugs = [
  "home-kitchen",
  "sports-outdoors",
  "office-supplies",
  "bathroom",
  "pet-supplies",
  "baby-products",
  "fashion-accessories",
  "toys-games",
];

export function CategoryCarousel() {
  const homepageCategories = categories.filter((c) => homepageCategorySlugs.includes(c.slug));
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-20">
      <Container>
        <SectionHeading
          title="Shop by department"
          subtitle="Eight rooms of the catalog — kitchen first, then the rest of the house."
        />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {homepageCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.04 }}
            >
              <Link
                href={`/categories/${category.slug}`}
                className="group relative block overflow-hidden bg-muted"
              >
                <div className="relative aspect-[4/5] md:aspect-[3/4]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                    <span className="font-serif text-lg text-white md:text-xl">{category.name}</span>
                    <span className="mt-1 block text-[11px] uppercase tracking-[0.16em] text-white/75">
                      Shop
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
