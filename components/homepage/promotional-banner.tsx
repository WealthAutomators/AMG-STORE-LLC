import Link from "next/link";
import Image from "next/image";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative min-h-[320px] overflow-hidden md:min-h-[380px]">
      <Image
        src={promotionalBanner.image}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative mx-auto flex min-h-[320px] max-w-[1400px] flex-col items-start justify-center px-4 py-16 sm:px-6 md:min-h-[380px] lg:px-8">
        <h2 className="max-w-xl font-serif text-3xl font-medium text-white md:text-5xl">
          {promotionalBanner.title}
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 md:text-base">
          {promotionalBanner.description}
        </p>
        <Button asChild size="lg" className="mt-8 bg-white text-primary hover:bg-white/90">
          <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
        </Button>
      </div>
    </section>
  );
}
