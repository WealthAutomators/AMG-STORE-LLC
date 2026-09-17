/**
 * Re-download specific product/category/banner images with verified Unsplash IDs.
 * No unrelated fallbacks.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, "..", "public");

const TARGETS = [
  { file: "banners/featured.jpg", photoId: "photo-1556911221-bff31c812bea", width: 1600 },
  { file: "banners/editorial.jpg", photoId: "photo-1556909114-f6e7ad7d3137", width: 1800 },
  { file: "categories/educational-toys.jpg", photoId: "photo-1587654780291-39c9404d746b", width: 800 },
  { file: "categories/beauty.jpg", photoId: "photo-1596462502278-27bfdc403348", width: 800 },
  { file: "categories/bathroom.jpg", photoId: "photo-1584622650111-993a426fbf0a", width: 800 },
  { file: "products/electric-kettle-1.jpg", photoId: "photo-1572715376701-98568319af04", width: 900 },
  { file: "products/electric-kettle-2.jpg", photoId: "photo-1564890379477-111038f32bbc", width: 900 },
  { file: "products/cast-iron-skillet-1.jpg", photoId: "photo-1544025162-d76690232da7", width: 900 },
  { file: "products/cast-iron-skillet-2.jpg", photoId: "photo-1604908176997-125f25cc6f3d", width: 900 },
  { file: "products/acacia-cutting-board-1.jpg", photoId: "photo-1567619293116-4d0439623e9b", width: 900 },
  { file: "products/usb-c-docking-station-1.jpg", photoId: "photo-1625948515291-69613efd103f", width: 900 },
  { file: "products/usb-c-docking-station-2.jpg", photoId: "photo-1593642533144-3d62aa4783ec", width: 900 },
  { file: "products/walnut-tablet-stand-1.jpg", photoId: "photo-1585790050230-5dd28404ccb9", width: 900 },
  { file: "products/desktop-world-globe-1.jpg", photoId: "photo-1535905557558-afc4877a26aa", width: 900 },
  { file: "products/desktop-world-globe-2.jpg", photoId: "photo-1451188503423-564d1bd8e5d6", width: 900 },
  { file: "products/kids-microscope-kit-1.jpg", photoId: "photo-1582719471384-894fbb16e074", width: 900 },
  { file: "products/kids-microscope-kit-2.jpg", photoId: "photo-1516542076529-1ea3854896f2", width: 900 },
  { file: "products/dog-bed-1.jpg", photoId: "photo-1543466835-00a7907e9de1", width: 900 },
  { file: "products/dog-bed-2.jpg", photoId: "photo-1587300003388-59208cc962cb", width: 900 },
  { file: "products/ceramic-pet-bowls-1.jpg", photoId: "photo-1589924691995-400dc9ecc119", width: 900 },
  { file: "products/ceramic-pet-bowls-2.jpg", photoId: "photo-1601758228041-f3b2795255f1", width: 900 },
  { file: "products/vanity-makeup-organizer-1.jpg", photoId: "photo-1522335785007-ded4e3e2f2d3", width: 900 },
  { file: "products/pebble-bath-mat-1.jpg", photoId: "photo-1631889992164-882aae16d807", width: 900 },
  { file: "products/pebble-bath-mat-2.jpg", photoId: "photo-1507652313519-d4e9174996ca", width: 900 },
  { file: "products/yoga-mat-1.jpg", photoId: "photo-1599901860904-17e6ed7083a0", width: 900 },
  { file: "products/yoga-mat-2.jpg", photoId: "photo-1544367567-0f2fcb009e0b", width: 900 },
  { file: "products/standing-desk-lamp-1.jpg", photoId: "photo-1543198126-a8ad8e47fb22", width: 900 },
  { file: "products/standing-desk-lamp-2.jpg", photoId: "photo-1513506003901-1e6a229e2d15", width: 900 },
  { file: "products/silicone-feeding-set-1.jpg", photoId: "photo-1515488042361-ee00e5178171", width: 900 },
  { file: "products/silicone-feeding-set-2.jpg", photoId: "photo-1555252337-59f4fe5e5c77", width: 900 },
  { file: "products/canvas-tote-bag-2.jpg", photoId: "photo-1544816155-12df9643f363", width: 900 },
  { file: "products/linen-sleep-mask-2.jpg", photoId: "photo-1541781774459-bb2af2f05b55", width: 900 },
  { file: "products/walnut-desk-organizer-2.jpg", photoId: "photo-1484480974693-6ca0a78fb36b", width: 900 },
  { file: "products/shea-body-butter-jar-2.jpg", photoId: "photo-1608248543803-ba4f8c70ae0b", width: 900 },
];

function unsplashUrl(photoId, width) {
  return `https://images.unsplash.com/${photoId}?fm=jpg&q=85&w=${width}&auto=format&fit=crop`;
}

async function download(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "AMGStoreLLC/1.0 (image-fix)" },
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 5000) throw new Error("File too small");
  return buf;
}

async function main() {
  let success = 0;
  let failed = 0;
  for (const target of TARGETS) {
    const dest = path.join(PUBLIC, target.file);
    try {
      const buf = await download(unsplashUrl(target.photoId, target.width));
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, buf);
      success++;
      console.log(`✓ ${target.file} ← ${target.photoId} (${buf.length})`);
    } catch (err) {
      failed++;
      console.error(`✗ ${target.file} (${target.photoId}): ${err.message}`);
    }
  }
  console.log(`\nDone: ${success} downloaded, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
