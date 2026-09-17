"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { secondaryEditorial } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function EditorialPromo() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-6 md:py-10">
      <Container>
        <motion.div
          className="relative min-h-[420px] overflow-hidden md:min-h-[520px]"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={secondaryEditorial.image}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1400px) 100vw, 1400px"
          />
          <div className="absolute inset-0 bg-black/30" />
          <div className="relative flex min-h-[420px] items-end p-8 md:min-h-[520px] md:p-14 lg:p-16">
            <div className="max-w-lg text-white">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/75">{secondaryEditorial.eyebrow}</p>
              <h2 className="mt-3 font-serif text-3xl font-medium leading-tight md:text-5xl">
                {secondaryEditorial.title}
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
                {secondaryEditorial.description}
              </p>
              <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90">
                <Link href={secondaryEditorial.buttonLink}>{secondaryEditorial.buttonText}</Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
