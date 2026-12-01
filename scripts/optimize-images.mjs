import fs from "fs";
import path from "path";
import sharp from "sharp";

const PUBLIC_IMAGES = path.join(process.cwd(), "public", "images");
const FORCE = process.argv.includes("--force");

const FALLBACK_CULINARY_URL =
  "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80";
const FALLBACK_EVENT_URL =
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80";

/**
 * Canonical asset manifest for Cafè Grimaldi (Hero, Brand, Events, Menu & Wine).
 * Each entry specifies target path under public/images/, resize preset, quality, and KB budget.
 */
const ASSETS = [
  // ── HERO & EDITORIAL (max width 1440px, quality 80, < 160 KB) ──
  {
    out: "hero/hero-daylight.webp",
    url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=85",
    fallbackUrl: FALLBACK_EVENT_URL,
    maxWidth: 1440,
    quality: 80,
    maxKb: 160,
  },
  {
    out: "hero/hero-evening.webp",
    url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85",
    fallbackUrl: FALLBACK_EVENT_URL,
    maxWidth: 1440,
    quality: 80,
    maxKb: 160,
  },
  {
    out: "hero/pizzeria.webp",
    url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    maxWidth: 1440,
    quality: 80,
    maxKb: 160,
  },
  {
    out: "hero/cocktail.webp",
    url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    maxWidth: 1440,
    quality: 80,
    maxKb: 160,
  },
  {
    out: "hero/versilia-heritage.webp",
    url: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    maxWidth: 1440,
    quality: 80,
    maxKb: 160,
  },

  // ── BRAND LOGOS (preserve aspect ratio & transparency) ──
  {
    out: "brand/logo-oriz-black.webp",
    url: "https://www.cafegrimaldi.com/wp-content/uploads/2025/07/logo-oriz-black.webp",
    preserveAspect: true,
    maxWidth: 600,
    quality: 90,
    maxKb: 80,
  },
  {
    out: "brand/logo-vert-white.webp",
    url: "https://www.cafegrimaldi.com/wp-content/uploads/2025/07/logo-vert-white.webp",
    preserveAspect: true,
    maxWidth: 600,
    quality: 90,
    maxKb: 80,
  },
  {
    out: "brand/logo-wine-favicon.webp",
    url: "https://www.cafegrimaldi.com/wp-content/uploads/2025/07/logo-wine-cafegrimaldi-favicon.png",
    preserveAspect: true,
    maxWidth: 256,
    quality: 90,
    maxKb: 50,
  },

  // ── EVENTS (960x640 fit: cover, quality 80, < 75 KB) ──
  {
    out: "events/pizza-champagne-2026-winter.webp",
    url: "https://www.cafegrimaldi.com/wp-content/uploads/2026/06/pizzachampagne-popup.webp",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 960,
    height: 640,
    quality: 80,
    maxKb: 75,
  },
  {
    out: "events/aperitivo-vinile-versilia-2026.webp",
    url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 960,
    height: 640,
    quality: 80,
    maxKb: 75,
  },
  {
    out: "events/pizza-champagne-archive-summer.webp",
    url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 960,
    height: 640,
    quality: 80,
    maxKb: 75,
  },
  {
    out: "events/centenario-grimaldi-1925-2025.webp",
    url: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1200&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 960,
    height: 640,
    quality: 80,
    maxKb: 75,
  },

  // ── FALLBACK DISH (640x480 fit: cover, quality 78, < 45 KB) ──
  {
    out: "fallback-dish.webp",
    url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },

  // ── MENU & WINE (640x480 fit: cover, quality 78, < 45 KB) ──
  {
    out: "menu/avocado-toast.webp",
    url: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/burrata.webp",
    url: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/focaccia.webp",
    url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/tartare.webp",
    url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/salad.webp",
    url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/burger-sandwich.webp",
    url: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pasta.webp",
    url: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/seafood.webp",
    url: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/beef.webp",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/calamari.webp",
    url: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/dessert.webp",
    url: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-margherita.webp",
    url: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-gourmet.webp",
    url: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-gold.webp",
    url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-special.webp",
    url: "https://images.unsplash.com/photo-1595854341625-f33ee10dbf94?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-pepperoni.webp",
    url: "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/pizza-marinara.webp",
    url: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_CULINARY_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/spritz.webp",
    url: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/negroni.webp",
    url: "https://images.unsplash.com/photo-1551751299-1b51cab2694c?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/fresh-cocktail.webp",
    url: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/espresso-cocktail.webp",
    url: "https://images.unsplash.com/photo-1545438102-799c3991ffb2?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/sour-cocktail.webp",
    url: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/mocktail.webp",
    url: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/champagne.webp",
    url: "https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/white-wine.webp",
    url: "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/wine-sparkling.webp",
    url: "https://images.unsplash.com/photo-1547595628-c61a29f496f0?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/wine-rose.webp",
    url: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
  {
    out: "menu/wine-red.webp",
    url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
    fallbackUrl: FALLBACK_EVENT_URL,
    width: 640,
    height: 480,
    quality: 78,
    maxKb: 45,
  },
];

async function fetchWithRetry(url, retries = 2, timeoutMs = 15000) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "CafeGrimaldiImageOptimizer/1.0",
          Accept: "image/*,*/*;q=0.8",
        },
      });
      clearTimeout(timer);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const arrayBuf = await res.arrayBuffer();
      return Buffer.from(arrayBuf);
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
    }
  }
  throw lastErr;
}

async function encodeToBudget(inputBuffer, spec) {
  let quality = spec.quality;
  let outputBuffer = null;

  while (quality >= 24) {
    let pipeline = sharp(inputBuffer).rotate();

    if (spec.preserveAspect) {
      pipeline = pipeline.resize({
        width: spec.maxWidth,
        withoutEnlargement: true,
      });
    } else if (spec.width && spec.height) {
      pipeline = pipeline.resize(spec.width, spec.height, {
        fit: "cover",
        position: "attention",
      });
    } else if (spec.maxWidth) {
      pipeline = pipeline.resize({
        width: spec.maxWidth,
        withoutEnlargement: true,
      });
    }

    outputBuffer = await pipeline
      .webp({
        quality,
        effort: 6,
        smartSubsample: true,
      })
      .toBuffer();

    const kb = outputBuffer.length / 1024;
    if (kb <= spec.maxKb || quality <= 28) {
      return { buffer: outputBuffer, quality, kb };
    }
    quality -= 6;
  }

  return {
    buffer: outputBuffer,
    quality,
    kb: outputBuffer.length / 1024,
  };
}

async function processAsset(spec) {
  const dest = path.join(PUBLIC_IMAGES, spec.out);
  fs.mkdirSync(path.dirname(dest), { recursive: true });

  if (!FORCE && fs.existsSync(dest)) {
    const meta = await sharp(dest).metadata();
    const stat = fs.statSync(dest);
    const kb = stat.size / 1024;
    if (meta.format === "webp" && kb > 0 && kb <= spec.maxKb) {
      return {
        file: `/images/${spec.out}`,
        dims: `${meta.width}x${meta.height}`,
        kb: Number(kb.toFixed(1)),
        budgetKb: spec.maxKb,
        status: "CACHED OK",
      };
    }
  }

  let rawBuffer;
  let usedFallback = false;
  try {
    rawBuffer = await fetchWithRetry(spec.url);
  } catch {
    if (!spec.fallbackUrl) {
      throw new Error(`Failed to fetch required asset: ${spec.url}`);
    }
    rawBuffer = await fetchWithRetry(spec.fallbackUrl);
    usedFallback = true;
  }

  const { buffer, quality, kb } = await encodeToBudget(rawBuffer, spec);
  fs.writeFileSync(dest, buffer);

  const meta = await sharp(dest).metadata();
  if (meta.format !== "webp") {
    throw new Error(`Invalid WebP generated for ${spec.out}`);
  }

  return {
    file: `/images/${spec.out}`,
    dims: `${meta.width}x${meta.height}`,
    kb: Number(kb.toFixed(1)),
    budgetKb: spec.maxKb,
    status: usedFallback ? `FALLBACK q=${quality}` : `OK q=${quality}`,
  };
}

async function main() {
  const rows = [];
  const concurrency = 6;

  for (let i = 0; i < ASSETS.length; i += concurrency) {
    const batch = ASSETS.slice(i, i + concurrency);
    const batchResults = await Promise.all(batch.map(processAsset));
    rows.push(...batchResults);
  }

  console.table(rows);

  const overBudget = rows.filter((r) => r.kb > r.budgetKb);
  if (overBudget.length > 0) {
    console.error("Assets exceeding KB budget:", overBudget);
    process.exit(1);
  }

  console.log(
    `WEBP PIPELINE OK: ${rows.length}/${ASSETS.length} local WebP images verified and within KB budgets.`
  );
}

main().catch((err) => {
  console.error("WEBP PIPELINE FAILED:", err);
  process.exit(1);
});
