import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR =
  process.env.PUBLIC_IMG_DIR || path.join(process.cwd(), "public", "images");

const RGBA_ASSETS = [
  {
    filename: "hero-platter.webp",
    maxDim: 1100,
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-12-2026-03_14_40-PM-1.png",
    ],
  },
  {
    filename: "floating-pistachios.webp",
    maxDim: 800,
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-5-2026-11_44_38-PM.png",
    ],
  },
  {
    filename: "pastry-crown.webp",
    maxDim: 840,
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/xdvgtfrbf.png",
    ],
  },
  {
    filename: "plated-masterpiece.webp",
    maxDim: 960,
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/sxdcsc-1200x1200.png",
      "https://doobak.ae/wp-content/uploads/2026/07/sxdcsc-768x768.png",
      "https://doobak.ae/wp-content/uploads/2026/07/sxdcsc.png",
    ],
  },
];

const EDITORIAL_ASSETS = [
  {
    filename: "menu-pistachio.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-09_01_37-PM-768x1024.png",
    ],
  },
  {
    filename: "menu-chocolate.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-09_13_27-PM-768x1024.png",
    ],
  },
  {
    filename: "menu-lotus.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-09_06_25-PM-768x1024.png",
    ],
  },
  {
    filename: "menu-havuc.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/%D9%87%D8%A7%D9%88%D9%88%D8%AC-%D8%AF%DB%8C%D9%84%DB%8C%D9%85%DB%8C-%D8%A8%D8%A7-%D8%AE%D8%A7%D9%85%D9%87-%D8%A8%D8%B3%D8%AA%D9%86%DB%8C.jpg",
    ],
  },
  {
    filename: "menu-cheese-kunafa.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-08_39_08-PM-768x1024.png",
    ],
  },
  {
    filename: "menu-pistachio-kunafa.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-08_40_45-PM-768x1024.png",
    ],
  },
  {
    filename: "box-mixed.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-09_11_04-PM-768x1024.png",
    ],
  },
  {
    filename: "box-premium.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-01_37_56-AM.png",
    ],
  },
  {
    filename: "box-luxury.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-8-2026-01_36_50-AM.png",
    ],
  },
  {
    filename: "cafe-ritual.webp",
    urls: [
      "https://doobak.ae/wp-content/uploads/2026/07/ChatGPT-Image-Jul-5-2026-11_26_35-PM.png",
    ],
  },
];

async function downloadWithRetries(urls) {
  let lastError = null;
  for (const url of urls) {
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      try {
        const res = await fetch(url, {
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} for ${url}`);
        }
        return Buffer.from(await res.arrayBuffer());
      } catch (err) {
        lastError = err;
      } finally {
        clearTimeout(timeout);
      }
    }
  }
  throw lastError || new Error("Failed to download asset");
}

async function processRgbaAsset(asset) {
  const dest = path.join(OUT_DIR, asset.filename);
  if (fs.existsSync(dest)) return;

  const raw = await downloadWithRetries(asset.urls);
  let img = sharp(raw).ensureAlpha();
  try {
    const trimmed = await img.trim().toBuffer();
    img = sharp(trimmed);
  } catch {
    img = sharp(raw).ensureAlpha();
  }

  await img
    .resize({
      width: asset.maxDim,
      height: asset.maxDim,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 90 })
    .toFile(dest);
  console.log(`Fetched RGBA ${asset.filename}`);
}

async function processEditorialAsset(asset) {
  const dest = path.join(OUT_DIR, asset.filename);
  if (fs.existsSync(dest)) return;

  const raw = await downloadWithRetries(asset.urls);
  await sharp(raw)
    .flatten({ background: { r: 244, g: 235, b: 221 } })
    .resize({
      width: 1200,
      height: 1200,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 86 })
    .toFile(dest);
  console.log(`Fetched WebP ${asset.filename}`);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  await Promise.all([
    ...RGBA_ASSETS.map(processRgbaAsset),
    ...EDITORIAL_ASSETS.map(processEditorialAsset),
  ]);
  console.log(`All 14 Doobak assets ready in ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
