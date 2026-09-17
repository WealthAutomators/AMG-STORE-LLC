import { ProductReview, RatingBreakdown } from "@/types";

const FIRST_NAMES = [
  "Sarah", "James", "Emily", "Michael", "Jessica", "David", "Amanda", "Robert",
  "Jennifer", "Chris", "Lauren", "Daniel", "Rachel", "Mark", "Ashley", "Brian",
  "Nicole", "Kevin", "Stephanie", "Jason", "Michelle", "Ryan", "Laura", "Eric",
  "Heather", "Matt", "Kimberly", "Andrew", "Lisa", "Thomas",
];

const LAST_INITIALS = "ABCDEFGHJKLMNPRSTW";

const REVIEW_PHOTOS = Array.from({ length: 8 }, (_, i) => `/reviews/review-${i + 1}.jpg`);

const REVIEW_TITLES_5 = [
  "Absolutely love this",
  "Best purchase I've made",
  "Exceeded my expectations",
  "Worth every penny",
  "Perfect quality",
  "Will buy again",
  "Highly recommend",
  "Exactly what I needed",
  "Outstanding product",
  "My new favorite",
  "Couldn't be happier",
  "Fantastic find",
  "Great value for the price",
  "Surpassed expectations",
  "Works perfectly",
];

const REVIEW_TITLES_4 = [
  "Very good, minor issue",
  "Great overall",
  "Almost perfect",
  "Good quality, slow shipping",
  "Really nice, slightly smaller than expected",
  "Solid purchase",
  "Happy with it",
  "Good but not perfect",
];

const REVIEW_TITLES_3 = [
  "Decent but expected more",
  "It's okay",
  "Average quality",
  "Mixed feelings",
  "Not bad, not great",
];

const BODIES_5 = [
  "Ordered the {product} along with a couple of other catalog pieces. Everything arrived well-packaged and matched the listing photos. Already planning another order.",
  "Compared prices before buying the {product}. It works as described and shipping was faster than expected. Impressed with AMG STORE LLC.",
  "Bought the {product} as a gift and the recipient actually used it the same week. Packaging was neat and the piece feels solid.",
  "The {product} has become a daily item in our house. Materials feel honest for the price, and setup took minutes.",
  "Wasn't sure about ordering the {product} online, but it matched the photos and arrived in two days. Email support answered a sizing question before I bought.",
  "Third time ordering from AMG STORE LLC. The {product} is consistent with the last two orders — fair price, no surprises.",
  "The {product} looks better in person than in the photos. Thoughtful details, no cheap plastic smell, and it fits the space we measured.",
  "Exactly what I needed from the {product}. Easy to live with and the price is competitive. We have used it daily since it arrived.",
  "Read the spec sheet twice before buying the {product}. It does what the listing promises. Five stars.",
  "Fast delivery, sturdy packaging, and the {product} matches the description. AMG STORE LLC got the basics right.",
  "Replaced a worn-out version with this {product}. Better finish and it has held up through a month of regular use.",
  "Caught the {product} on sale and would still be fine at full price. It dropped into our routine without a learning curve.",
];

const BODIES_4 = [
  "Happy with the {product} overall. Quality is good and it works as expected. Took an extra day to ship but arrived undamaged.",
  "Good value on the {product}. Does the job. The insert card could be clearer, but we figured it out.",
  "Solid piece and fast delivery. Four stars because the {product} is a touch smaller than I pictured, but it functions well.",
  "Pleased with the {product}. Looks right and works. One small scuff on arrival that does not affect use.",
  "Reliable so far. Would recommend the {product}. Shipping ran a day past the estimate.",
  "Meets expectations. Decent materials and packaging. Wish the {product} came in one more color.",
];

const BODIES_3 = [
  "Fine for the price. The {product} does the job but did not stand out. Shipping was quick.",
  "Average. The {product} works, but I expected a bit more given the reviews. Support answered a question promptly.",
  "Decent enough. The {product} serves its purpose. I would consider it again if it went on sale.",
];

function fillProduct(template: string, productName: string): string {
  return template.replaceAll("{product}", productName);
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function seededRandom(seed: number): () => number {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

function formatDate(daysAgo: number): string {
  const date = new Date(Date.UTC(2026, 8, 16));
  date.setUTCDate(date.getUTCDate() - daysAgo);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function generateReviewsForProduct(productId: string, productName: string): ProductReview[] {
  const seed = hashString(productId);
  const rand = seededRandom(seed);
  const count = 12 + Math.floor(rand() * 9);

  const reviews: ProductReview[] = [];

  const ratingDistribution: number[] = [];
  for (let i = 0; i < count; i++) {
    const r = rand();
    if (r < 0.62) ratingDistribution.push(5);
    else if (r < 0.85) ratingDistribution.push(4);
    else if (r < 0.95) ratingDistribution.push(3);
    else if (r < 0.98) ratingDistribution.push(2);
    else ratingDistribution.push(1);
  }

  ratingDistribution.sort((a, b) => b - a);

  for (let i = 0; i < count; i++) {
    const rating = ratingDistribution[i];
    const firstName = pick(FIRST_NAMES, rand);
    const lastInitial = LAST_INITIALS[Math.floor(rand() * LAST_INITIALS.length)];

    let title: string;
    let body: string;

    if (rating >= 5) {
      title = pick(REVIEW_TITLES_5, rand);
      body = fillProduct(pick(BODIES_5, rand), productName);
    } else if (rating >= 4) {
      title = pick(REVIEW_TITLES_4, rand);
      body = fillProduct(pick(BODIES_4, rand), productName);
    } else {
      title = pick(REVIEW_TITLES_3, rand);
      body = fillProduct(pick(BODIES_3, rand), productName);
    }

    const daysAgo = Math.floor(rand() * 365) + 1;
    const hasImage = rating >= 4 && rand() > 0.75;

    reviews.push({
      id: `${productId}-review-${i}`,
      productId,
      name: `${firstName} ${lastInitial}.`,
      rating,
      title,
      body,
      date: formatDate(daysAgo),
      verified: rand() > 0.15,
      helpful: Math.floor(rand() * 48),
      image: hasImage ? REVIEW_PHOTOS[Math.floor(rand() * REVIEW_PHOTOS.length)] : undefined,
    });
  }

  return reviews.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getRatingBreakdown(reviews: ProductReview[]): RatingBreakdown {
  const breakdown: RatingBreakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const key = r.rating as keyof RatingBreakdown;
    if (key >= 1 && key <= 5) breakdown[key]++;
  });
  return breakdown;
}

export function getAverageRating(reviews: ProductReview[]): number {
  if (reviews.length === 0) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

export function getReviewCount(reviews: ProductReview[]): number {
  return reviews.length;
}
