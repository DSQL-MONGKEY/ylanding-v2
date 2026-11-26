import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceDir = path.join(process.cwd(), "assets", "hero");
const outputDir = path.join(process.cwd(), "public", "hero");

const assets = [
  { input: "sky.jpg", output: "sky.webp", width: 2400, quality: 86 },
  { input: "city.jpg", output: "city.webp", width: 1800, quality: 86 },
  { input: "woman.png", output: "woman.webp", width: 1000, quality: 90 },
  { input: "countdown-ribbon.png", output: "countdown-ribbon.webp", width: 2000, quality: 90 }
];

async function report(file) {
  const info = await stat(file);
  const meta = await sharp(file).metadata();
  console.log(`${path.basename(file)}: ${meta.width}x${meta.height}, ${Math.round(info.size / 1024)} KB`);
}

await mkdir(outputDir, { recursive: true });

for (const asset of assets) {
  const input = path.join(sourceDir, asset.input);
  const output = path.join(outputDir, asset.output);

  await sharp(input)
    .resize({ width: asset.width, withoutEnlargement: true })
    .webp({ quality: asset.quality, alphaQuality: 100, effort: 6 })
    .toFile(output);

  await report(output);
}
