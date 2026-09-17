import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Award, Mail, ShoppingBag } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="How we operate">
            <p>
              {company.name} is an online catalog based at {company.address.street}, {company.address.city},{" "}
              {company.address.state} {company.address.zip}. We sell kitchen tools, workspace pieces, outdoor gear,
              and household essentials through this website.
            </p>
            <p className="mt-4">
              The assortment is kept intentionally smaller than a general marketplace so each product can be described
              clearly — materials, sizing, and what it is actually for. Questions about orders can be sent to{" "}
              <a href={`mailto:${company.email}`} className="text-primary underline-offset-4 hover:underline">
                {company.email}
              </a>
              .
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShoppingBag, title: "Focused catalog", desc: "Twelve departments covering kitchen, home, family, and everyday carry." },
            { icon: Award, title: "Selected for use", desc: "Listings emphasize materials, dimensions, and daily function over filler copy." },
            { icon: Check, title: "Straightforward policies", desc: "30-day returns on unused items and free standard shipping over $75." },
            { icon: Mail, title: "Email support", desc: `Write to ${company.email} — we typically reply within one business day.` },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What customers mention" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the Catalog</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
