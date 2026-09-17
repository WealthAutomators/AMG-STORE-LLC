import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/catalog-hero.jpg",
    headline: "The catalog for a well-run home.",
    description:
      "Kitchen tools, workspace pieces, and family essentials — selected for daily use, photographed as they are, priced without a maze of upsells.",
    ctaText: "Shop the Catalog",
    ctaLink: "/shop",
    secondaryCtaText: "New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping over $75",
    description: "Standard delivery in 3–5 business days across the contiguous U.S.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Demo checkout with encrypted-style payment fields for a realistic flow.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "30-Day Returns",
    description: "Unused items can be returned within 30 days of delivery.",
  },
  {
    id: "4",
    icon: "mail",
    title: "Email Support",
    description: "Questions about an order? Write to us and we typically reply in one business day.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "instant-film-camera",
  "electric-kettle",
  "cast-iron-skillet",
  "pebble-bath-mat",
  "dog-bed",
  "canvas-tote-bag",
] as const;

export const homepageBestsellerSlugs = [
  "cast-iron-skillet",
  "hiking-daypack",
  "dog-bed",
  "yoga-mat",
  "canvas-tote-bag",
  "electric-kettle",
  "glass-infuser-bottle",
  "instant-film-camera",
] as const;

export const homepageFeaturedSlugs = [
  "cast-iron-skillet",
  "acacia-cutting-board",
  "hiking-daypack",
  "desktop-world-globe",
  "vanity-makeup-organizer",
  "wooden-chess-set",
  "muslin-swaddle-set",
  "standing-desk-lamp",
  "ceramic-soap-dispenser",
  "instant-film-camera",
] as const;

export const homepageNewArrivalSlugs = [
  "usb-c-docking-station",
  "kids-microscope-kit",
  "shea-body-butter-jar",
  "silicone-feeding-set",
  "linen-sleep-mask",
] as const;

export const homepageCatalogCarouselSlugs = [
  "electric-kettle",
  "cast-iron-skillet",
  "acacia-cutting-board",
  "ceramic-soap-dispenser",
  "walnut-desk-organizer",
  "standing-desk-lamp",
  "glass-infuser-bottle",
  "canvas-tote-bag",
] as const;

export const homepageShowcaseSlugs = [
  "hiking-daypack",
  "yoga-mat",
  "leather-wallet",
  "glass-infuser-bottle",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "This week’s marked-down pieces",
  description:
    "A short list of catalog staples at a lower price — dutch oven, pour-over set, tote, towels, and more while supplies last.",
  buttonText: "Shop Sale",
  buttonLink: "/shop?sale=true",
  image: "/banners/featured.jpg",
};

export const secondaryEditorial = {
  eyebrow: "Home & Kitchen",
  title: "Cookware that earns its counter space.",
  description:
    "An enameled dutch oven, a wooden cutting board, and a pour-over coffee set — pieces you reach for on a weeknight, not props for a photoshoot.",
  buttonText: "Shop Home & Kitchen",
  buttonLink: "/categories/home-kitchen",
  image: "/banners/editorial.jpg",
};

export const aboutSection = {
  title: "A catalog, not a warehouse.",
  description:
    "AMG STORE LLC is based in Cedar Falls, Iowa. We keep the assortment tight on purpose: kitchen tools, workspace pieces, outdoor gear, and family essentials that hold up to real use. Browse, compare, and check out without a maze of upsells.",
  checklist: [
    "Curated mix across 12 departments",
    "Clear pricing, including seasonal markdowns",
    "Free standard shipping on orders over $75",
    "Email support at amgstorellc@gmail.com",
  ],
  buttonText: "Our Story",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "Featured from the catalog",
  description: "Editors’ picks across kitchen, trail, workspace, and home — the pieces we would reorder.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const catalogCarousel = {
  title: "The home edit",
  description: "Kitchen and desk pieces chosen because they get used — not because they fill a grid.",
  viewMoreLink: "/categories/home-kitchen",
};

export const categoryShowcase = {
  eyebrow: "Sports & Outdoors",
  title: "Packed for the weekend.",
  description: "A 20-liter daypack, a reliable mat, and everyday carry that does not look like gym merch.",
  buttonText: "Shop Outdoors",
  buttonLink: "/categories/sports-outdoors",
  image: "/banners/promo-1.jpg",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Kitchen", slug: "home-kitchen" },
  { label: "Outdoors", slug: "sports-outdoors" },
  { label: "Pets", slug: "pet-supplies" },
  { label: "Fashion", slug: "fashion-accessories" },
];

export const newsletter = {
  title: "New catalog drops, once a week.",
  description: "A short email when we add products or mark pieces down. No extra noise.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
