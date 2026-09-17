import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "instant-film-camera",
    name: "Compact Instant Film Camera",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/instant-film-camera-1.jpg", "/products/instant-film-camera-2.jpg"],
    description:
      "Point-and-shoot instant camera that ejects a credit-card-size print in about 90 seconds. Automatic exposure, a built-in flash, and a 10-pack of color film in the box.",
    features: ["Automatic exposure and flash", "Credit-card-size instant prints", "10-pack color film included", "Selfie mirror on the lens"],
    specifications: { Film: "Mini instant film", Flash: "Automatic", Prints: "2.1×3.4 in", Color: "White / charcoal" },
    price: 89.99,
    salePrice: 74.99,
    rating: 4.7,
    reviews: 214,
    stock: 48,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "AMG-EL-001",
  },
  {
    id: "p2",
    slug: "usb-c-docking-station",
    name: "65% Mechanical Keyboard",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/usb-c-docking-station-1.jpg", "/products/usb-c-docking-station-2.jpg"],
    description:
      "Compact 65% layout with hot-swap sockets, gasket mount, and PBT keycaps. Wired USB-C, Windows and macOS layouts in the box, and a spare orange escape key for a quick visual cue on a crowded desk.",
    features: ["Hot-swap mechanical switches", "Gasket-mounted case", "Double-shot PBT keycaps", "USB-C detachable cable"],
    specifications: { Layout: "65%", Switches: "Tactile hot-swap", Connection: "USB-C wired", Color: "Charcoal / cream" },
    price: 79.99,
    rating: 4.6,
    reviews: 168,
    stock: 54,
    featured: true,
    sku: "AMG-EL-002",
  },
  {
    id: "p3",
    slug: "walnut-tablet-stand",
    name: "Indoor Extension Cord",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/walnut-tablet-stand-1.jpg", "/products/walnut-tablet-stand-2.jpg"],
    description:
      "Six-foot 16-gauge indoor cord with a polarized two-prong plug. Flexible PVC jacket for lamps, chargers, and small appliances that sit just out of reach of the outlet.",
    features: ["6 ft reach", "16-gauge copper conductors", "Polarized two-prong plug", "Flexible indoor PVC jacket"],
    specifications: { Length: "6 ft", Gauge: "16 AWG", Rating: "13A / 125V", Color: "White" },
    price: 12.99,
    rating: 4.4,
    reviews: 97,
    stock: 160,
    newArrival: true,
    sku: "AMG-EL-003",
  },
  {
    id: "p4",
    slug: "electric-kettle",
    name: "Pour-Over Coffee Set",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/electric-kettle-1.jpg", "/products/electric-kettle-2.jpg"],
    description:
      "Pour-over coffee set built around a cone dripper and glass carafe. Brew a single mug on the counter without a machine — use paper filters and grind beans fresh when you want to.",
    features: ["Cone dripper and glass carafe", "Fits #2 paper filters", "Sized for a single mug", "No machine required"],
    specifications: { Includes: "Dripper and carafe", Filters: "#2 cone", Brew: "Manual pour-over", Color: "White ceramic / clear glass" },
    price: 54.99,
    salePrice: 44.99,
    rating: 4.7,
    reviews: 267,
    stock: 62,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "AMG-HK-001",
  },
  {
    id: "p5",
    slug: "cast-iron-skillet",
    name: "5.5-Qt Enameled Dutch Oven",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/cast-iron-skillet-1.jpg", "/products/cast-iron-skillet-2.jpg"],
    description:
      "Enameled cast-iron pot with a tight-fitting lid and loop handles. The light interior makes it easier to watch a braise, and the enamel does not need seasoning. Oven-safe for bread, stews, and Sunday roasts.",
    features: ["5.5-quart capacity", "Chip-resistant enamel", "Self-basting lid spikes", "Oven-safe to 500°F"],
    specifications: { Capacity: "5.5 qt", Material: "Enameled cast iron", Weight: "10.4 lb", Color: "Flame orange" },
    price: 98.99,
    salePrice: 79.99,
    rating: 4.8,
    reviews: 412,
    stock: 38,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "AMG-HK-002",
  },
  {
    id: "p6",
    slug: "acacia-cutting-board",
    name: "Wooden Cutting Board",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/acacia-cutting-board-1.jpg", "/products/acacia-cutting-board-2.jpg"],
    description:
      "Wooden board for everyday prep or serving. A handle cutout makes it easy to hang or carry from counter to table. Food-safe oil finish; wipe clean after use.",
    features: ["Handle cutout for carrying or hanging", "Everyday prep and serving size", "Food-safe oil finish", "Wipe clean after use"],
    specifications: { Material: "Wood", Finish: "Food-safe oil", Use: "Prep and serving", Color: "Natural" },
    price: 32.99,
    rating: 4.6,
    reviews: 183,
    stock: 64,
    featured: true,
    sku: "AMG-HK-003",
  },
  {
    id: "p7",
    slug: "ceramic-soap-dispenser",
    name: "Refillable Pump Soap Dispenser",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/ceramic-soap-dispenser-1.jpg", "/products/ceramic-soap-dispenser-2.jpg"],
    description:
      "12-ounce pump bottle for hand soap or lotion. Wide mouth for refills, a locking pump that does not drip in a travel bag, and a matte finish that hides water spots on a busy sink.",
    features: ["12 oz refillable bottle", "Locking pump head", "Wide mouth for pouring", "Matte, fingerprint-resistant finish"],
    specifications: { Capacity: "12 oz", Material: "PET + pump", Pump: "Locking", Color: "Matte black / frosted" },
    price: 16.99,
    rating: 4.5,
    reviews: 141,
    stock: 110,
    featured: true,
    sku: "AMG-BA-001",
  },
  {
    id: "p8",
    slug: "pebble-bath-mat",
    name: "Cotton Bath Towel Set",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/pebble-bath-mat-1.jpg", "/products/pebble-bath-mat-2.jpg"],
    description:
      "Cotton terry bath towels with a grey dobby stripe. Soft pile, hemmed edges, and a hotel-weight feel for everyday use. Machine wash and tumble dry low.",
    features: ["Cotton terry pile", "Grey dobby stripe", "Hemmed edges", "Machine wash, tumble dry low"],
    specifications: { Material: "Cotton terry", Stripe: "Grey dobby", Care: "Machine wash", Color: "White / grey" },
    price: 39.99,
    salePrice: 29.99,
    rating: 4.5,
    reviews: 156,
    stock: 78,
    badge: "Sale",
    sku: "AMG-BA-002",
  },
  {
    id: "p9",
    slug: "desktop-world-globe",
    name: "Wooden Push-Pin World Map",
    category: "Educational Toys",
    categorySlug: "educational-toys",
    images: ["/products/desktop-world-globe-1.jpg", "/products/desktop-world-globe-2.jpg"],
    description:
      "Wall-size wooden world map with continent silhouettes and a starter pack of colored pins. Mark trips, pen pals, or classroom projects without a laminated poster curling at the corners.",
    features: ["Laser-cut wood continents", "50 colored map pins included", "Mounts with included hardware", "Classroom or home office scale"],
    specifications: { Size: "36×24 in", Material: "Birch plywood", Pins: "50", Color: "Walnut on maple" },
    price: 48.99,
    rating: 4.7,
    reviews: 129,
    stock: 41,
    featured: true,
    sku: "AMG-ET-001",
  },
  {
    id: "p10",
    slug: "kids-microscope-kit",
    name: "Kids Learning Tablet",
    category: "Educational Toys",
    categorySlug: "educational-toys",
    images: ["/products/kids-microscope-kit-1.jpg", "/products/kids-microscope-kit-2.jpg"],
    description:
      "Rugged 8-inch tablet in a shock-absorbing case for ages 6–12. Preloaded reading and math apps, a parent pin for time limits, and a front bumper that survives a drop from a kitchen table.",
    features: ["8-inch IPS display", "Protective bumper case", "Parent time controls", "Preloaded learning apps"],
    specifications: { Display: "8 in IPS", "Age Range": "6–12", Storage: "32 GB", Color: "Navy bumper" },
    price: 89.99,
    rating: 4.6,
    reviews: 188,
    stock: 44,
    newArrival: true,
    sku: "AMG-ET-002",
  },
  {
    id: "p11",
    slug: "dog-bed",
    name: "Airtight Pet Food Canisters",
    category: "Pet Supplies",
    categorySlug: "pet-supplies",
    images: ["/products/dog-bed-1.jpg", "/products/dog-bed-2.jpg"],
    description:
      "Two 4-cup plastic canisters with screw lids that seal kibble, treats, or wet-food leftovers. Stackable, dishwasher-safe, and opaque enough to keep pantry light off the food.",
    features: ["Set of two 4-cup canisters", "Screw-on airtight lids", "Dishwasher-safe plastic", "Stackable footprint"],
    specifications: { Capacity: "4 cups each", Pieces: "2", Material: "PP plastic", Color: "Green / red" },
    price: 18.99,
    salePrice: 14.99,
    rating: 4.5,
    reviews: 210,
    stock: 96,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "AMG-PT-001",
  },
  {
    id: "p12",
    slug: "ceramic-pet-bowls",
    name: "Square Pet Food Bowl",
    category: "Pet Supplies",
    categorySlug: "pet-supplies",
    images: ["/products/ceramic-pet-bowls-1.jpg", "/products/ceramic-pet-bowls-2.jpg"],
    description:
      "Wide square bowl with a rubberized outer rim that stays put on hardwood. The shallow profile is easier for flat-faced dogs and cats, and the inner well is dishwasher-safe.",
    features: ["Non-skid rubberized rim", "Shallow, wide opening", "Dishwasher-safe inner bowl", "1.5-cup serving size"],
    specifications: { Capacity: "1.5 cups", Material: "Melamine + TPE rim", Size: "7×7×2.5 in", Color: "Sky blue / white" },
    price: 14.99,
    rating: 4.6,
    reviews: 132,
    stock: 88,
    sku: "AMG-PT-002",
  },
  {
    id: "p13",
    slug: "vanity-makeup-organizer",
    name: "Everyday Makeup Set",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/vanity-makeup-organizer-1.jpg", "/products/vanity-makeup-organizer-2.jpg"],
    description:
      "Starter vanity kit with two blending brushes, a cream bronzer compact, mascara, and a satin lipstick. Rose-gold handles, a travel pouch, and shades chosen for everyday wear rather than a full glam kit.",
    features: ["Powder and crease brushes", "Cream bronzer compact", "Lengthening mascara", "Satin lipstick included"],
    specifications: { Pieces: "5", Finish: "Satin / cream", Handle: "Rose gold", "Cruelty Free": "Yes" },
    price: 36.99,
    rating: 4.6,
    reviews: 174,
    stock: 63,
    featured: true,
    sku: "AMG-BT-001",
  },
  {
    id: "p14",
    slug: "shea-body-butter-jar",
    name: "Restorative Hair Mask",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/shea-body-butter-jar-1.jpg", "/products/shea-body-butter-jar-2.jpg"],
    description:
      "5-ounce concentrated mask for dry or color-treated hair. Leave on for five minutes in the shower; the cream rinses clean without a heavy film. Tube format makes it easy to use the last of the product.",
    features: ["5 fl oz concentrated cream", "5-minute rinse-out treatment", "For dry and color-treated hair", "Recyclable tube and carton"],
    specifications: { Volume: "5 fl oz", "Hair Type": "Dry / color-treated", Use: "1–2 times weekly", Scent: "Light botanical" },
    price: 24.99,
    rating: 4.7,
    reviews: 201,
    stock: 92,
    newArrival: true,
    sku: "AMG-BT-002",
  },
  {
    id: "p15",
    slug: "yoga-mat",
    name: "Non-Slip Yoga Mat",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/yoga-mat-1.jpg", "/products/yoga-mat-2.jpg"],
    description:
      "Rollable exercise mat for yoga, stretching, and floor work. Closed-cell surface that stays grippy in a warm studio. Light enough to carry; thick enough for kneeling work on hardwood.",
    features: ["Rollable for storage and travel", "Closed-cell non-slip surface", "Studio and home floor work", "Aqua colorway"],
    specifications: { Use: "Yoga / stretching", Surface: "Closed-cell", Color: "Aqua", Form: "Rollable mat" },
    price: 34.99,
    rating: 4.7,
    reviews: 389,
    stock: 100,
    featured: true,
    bestseller: true,
    sku: "AMG-SP-001",
  },
  {
    id: "p16",
    slug: "hiking-daypack",
    name: "20L Hiking Daypack",
    category: "Sports & Outdoors",
    categorySlug: "sports-outdoors",
    images: ["/products/hiking-daypack-1.jpg", "/products/hiking-daypack-2.jpg"],
    description:
      "Twenty-liter pack with a padded sleeve, two stretch bottle pockets, and a rain cover stuffed in the base. Comfortable for a six-mile trail or a city day with a laptop sleeve inside.",
    features: ["20L main compartment", "Padded 15 in sleeve", "Included rain cover", "Sternum strap and hip belt"],
    specifications: { Volume: "20 L", Weight: "1.4 lb", Material: "Ripstop nylon", Color: "Heather gray" },
    price: 59.99,
    rating: 4.8,
    reviews: 256,
    stock: 44,
    featured: true,
    bestseller: true,
    sku: "AMG-SP-002",
  },
  {
    id: "p17",
    slug: "standing-desk-lamp",
    name: "LED Desk Lamp",
    category: "Office Supplies",
    categorySlug: "office-supplies",
    images: ["/products/standing-desk-lamp-1.jpg", "/products/standing-desk-lamp-2.jpg"],
    description:
      "Adjustable LED desk lamp for a laptop workspace. A weighted base keeps it stable, and the neck directs light onto the keyboard without crowding the desk.",
    features: ["Adjustable neck for task lighting", "Weighted base", "Sized for a laptop desk", "LED bulb included"],
    specifications: { Type: "LED desk lamp", Base: "Weighted", Use: "Task lighting", Color: "White / ivory" },
    price: 39.99,
    rating: 4.6,
    reviews: 178,
    stock: 85,
    featured: true,
    sku: "AMG-OF-001",
  },
  {
    id: "p18",
    slug: "walnut-desk-organizer",
    name: "A5 Grid Notebook",
    category: "Office Supplies",
    categorySlug: "office-supplies",
    images: ["/products/walnut-desk-organizer-1.jpg", "/products/walnut-desk-organizer-2.jpg"],
    description:
      "A5 notebook with 5mm grid pages, a lay-flat stitch binding, and 80 gsm paper that takes fountain pen without much bleed. 192 pages — enough for a quarter of lists, meeting notes, or a trip log.",
    features: ["A5 5mm grid", "Lay-flat stitch binding", "80 gsm fountain-pen friendly paper", "192 numbered pages"],
    specifications: { Size: "A5 (5.8×8.3 in)", Pages: "192", Paper: "80 gsm", Ruling: "5mm grid" },
    price: 14.99,
    rating: 4.5,
    reviews: 119,
    stock: 140,
    sku: "AMG-OF-002",
  },
  {
    id: "p19",
    slug: "leather-wallet",
    name: "Slim Leather Wallet",
    category: "Fashion Accessories",
    categorySlug: "fashion-accessories",
    images: ["/products/leather-wallet-1.jpg", "/products/leather-wallet-2.jpg"],
    description:
      "Folding leather wallet with card slots, a coin pocket, and a note section. Slim bifold profile that does not bulk out a front pocket. The hide will darken with use.",
    features: ["Leather bifold", "Card slots and note section", "Interior coin pocket", "Slim everyday profile"],
    specifications: { Material: "Leather", Style: "Bifold", Pockets: "Cards, notes, coin", Color: "Dark brown" },
    price: 29.99,
    rating: 4.5,
    reviews: 156,
    stock: 120,
    sku: "AMG-FA-001",
  },
  {
    id: "p20",
    slug: "canvas-tote-bag",
    name: "Structured Market Tote",
    category: "Fashion Accessories",
    categorySlug: "fashion-accessories",
    images: ["/products/canvas-tote-bag-1.jpg", "/products/canvas-tote-bag-2.jpg"],
    description:
      "Stiff kraft-canvas tote that stands open on a counter. Reinforced handles, a boxed gusset, and a wipe-clean interior for groceries, library books, or a folded jacket.",
    features: ["Stands open on a table", "Reinforced webbing handles", "Boxed gusset base", "Wipe-clean interior"],
    specifications: { Size: "15×14×6 in", Material: "Kraft canvas", Handles: "10 in drop", Color: "Natural kraft" },
    price: 22.99,
    salePrice: 17.99,
    rating: 4.6,
    reviews: 208,
    stock: 140,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "AMG-FA-002",
  },
  {
    id: "p21",
    slug: "silicone-feeding-set",
    name: "Cable-Knit Baby Blanket",
    category: "Baby Products",
    categorySlug: "baby-products",
    images: ["/products/silicone-feeding-set-1.jpg", "/products/silicone-feeding-set-2.jpg"],
    description:
      "Cotton cable-knit blanket sized for a crib or stroller. Tight knit that does not snag on tiny fingers, a bound edge, and a cream color that photographs well for a gift.",
    features: ["30×40 in crib size", "100% cotton cable knit", "Bound edge", "Machine wash cold, lay flat"],
    specifications: { Size: "30×40 in", Material: "Cotton knit", Weight: "14 oz", Color: "Ivory" },
    price: 34.99,
    rating: 4.8,
    reviews: 163,
    stock: 74,
    newArrival: true,
    sku: "AMG-BB-001",
  },
  {
    id: "p22",
    slug: "muslin-swaddle-set",
    name: "Sherpa Plush Throw",
    category: "Baby Products",
    categorySlug: "baby-products",
    images: ["/products/muslin-swaddle-set-1.jpg", "/products/muslin-swaddle-set-2.jpg"],
    description:
      "Soft sherpa throw for the nursery rocker or a toddler bed. One side is dense pile; the reverse is a smooth knit that does not cling. Sized to tuck, not to overwhelm a crib.",
    features: ["Sherpa pile face", "Smooth knit reverse", "Nursery / toddler size", "Machine washable"],
    specifications: { Size: "40×50 in", Material: "Polyester sherpa", Weight: "1.1 lb", Color: "Cream / blush" },
    price: 28.99,
    rating: 4.7,
    reviews: 221,
    stock: 88,
    featured: true,
    sku: "AMG-BB-002",
  },
  {
    id: "p23",
    slug: "landscape-jigsaw-puzzle",
    name: "Building Brick Bucket",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/landscape-jigsaw-puzzle-1.jpg", "/products/landscape-jigsaw-puzzle-2.jpg"],
    description:
      "Five-hundred mixed bricks in classic 2×4 and accessory shapes. Compatible with major brick systems, packed in a lidded bucket for cleanup, and aimed at ages 4+ with no tiny choking pieces in the mix.",
    features: ["500 mixed bricks", "Compatible with major brick systems", "Lidded storage bucket", "Ages 4+"],
    specifications: { Pieces: "500", "Age Range": "4+", Compatibility: "Standard brick stud", Color: "Assorted" },
    price: 29.99,
    rating: 4.6,
    reviews: 94,
    stock: 67,
    sku: "AMG-TG-001",
  },
  {
    id: "p24",
    slug: "wooden-chess-set",
    name: "Staunton Wooden Chess Set",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/wooden-chess-set-1.jpg", "/products/wooden-chess-set-2.jpg"],
    description:
      "Full-size Staunton pieces on a 15-inch inlaid board. Felted bases, extra queens, and a king height that reads clearly across a kitchen table — not a travel mini-set.",
    features: ["15-inch inlaid board", "Staunton weighted pieces", "Two extra queens", "Felted piece bases"],
    specifications: { Board: "15×15 in", "King Height": "3.75 in", Material: "Wood + felt", Color: "Walnut / maple" },
    price: 44.99,
    rating: 4.7,
    reviews: 147,
    stock: 39,
    featured: true,
    sku: "AMG-TG-002",
  },
  {
    id: "p25",
    slug: "glass-infuser-bottle",
    name: "Matte Insulated Bottle",
    category: "Health & Wellness",
    categorySlug: "health-wellness",
    images: ["/products/glass-infuser-bottle-1.jpg", "/products/glass-infuser-bottle-2.jpg"],
    description:
      "17-ounce double-wall stainless bottle with a matte powder coat. Keeps water cold through a workday and coffee hot through a commute. Narrow enough for a car cup holder; the lid is leak-tested.",
    features: ["Double-wall vacuum insulation", "17 oz capacity", "Leak-tested screw lid", "Cup-holder friendly diameter"],
    specifications: { Capacity: "17 oz", Material: "18/8 stainless", Insulation: "Vacuum, 12 hr cold / 6 hr hot", Color: "Forest green" },
    price: 24.99,
    rating: 4.6,
    reviews: 231,
    stock: 125,
    bestseller: true,
    sku: "AMG-HW-001",
  },
  {
    id: "p26",
    slug: "linen-sleep-mask",
    name: "Spa Body Lotion",
    category: "Health & Wellness",
    categorySlug: "health-wellness",
    images: ["/products/linen-sleep-mask-1.jpg", "/products/linen-sleep-mask-2.jpg"],
    description:
      "16-ounce unscented lotion with shea and glycerin for post-shower use. The pump meters a palm-size amount; the formula absorbs without a greasy film on clothes. Refillable bottle.",
    features: ["16 oz pump bottle", "Shea and glycerin formula", "Unscented", "Refillable wide mouth"],
    specifications: { Volume: "16 oz", "Skin Type": "Normal to dry", Scent: "Unscented", "Cruelty Free": "Yes" },
    price: 18.99,
    rating: 4.5,
    reviews: 118,
    stock: 96,
    newArrival: true,
    sku: "AMG-HW-002",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
