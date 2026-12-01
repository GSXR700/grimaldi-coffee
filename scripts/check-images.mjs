import fs from "fs";
import path from "path";

const files = [
  path.join(process.cwd(), "src", "data", "brand.ts"),
  path.join(process.cwd(), "src", "data", "menu-data.ts"),
  path.join(process.cwd(), "src", "data", "wine-list-data.ts"),
  path.join(process.cwd(), "src", "data", "events-data.ts"),
];

const paths = new Set();
for (const f of files) {
  const raw = fs.readFileSync(f, "utf8");
  for (const m of raw.matchAll(/\/images\/[a-zA-Z0-9/_-]+\.webp/g)) {
    paths.add(m[0]);
  }
}

if (paths.size === 0) {
  console.error("No local /images/*.webp paths found in data files");
  process.exit(1);
}

const missing = [];
for (const p of paths) {
  const full = path.join(process.cwd(), "public", p);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    missing.push(p);
  }
}

if (missing.length > 0) {
  console.error("MISSING LOCAL WEBP IMAGES:", missing);
  process.exit(1);
}

console.log(
  `LOCAL WEBP IMAGE HEALTH CHECK OK: ${paths.size}/${paths.size} unique brand/hero/menu/wine/event WebP assets verified on disk.`
);
