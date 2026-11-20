import { copyFile, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const source = path.join(process.cwd(), "assets", "brand", "yellow-fiber-logo.png");
const outputDir = path.join(process.cwd(), "public", "brand");
const iconTarget = path.join(process.cwd(), "app", "icon.png");
const pngTarget = path.join(outputDir, "yellow-fiber-logo.png");
const wordmarkPngTarget = path.join(outputDir, "yellow-fiber-wordmark.png");
const wordmarkOgTarget = path.join(outputDir, "yellow-fiber-wordmark-og.png");

const SOURCE_WIDTH = 1988;
const SOURCE_HEIGHT = 419;
const TARGET_WIDTH = 1600;

function isTaglinePixel(red, green, blue, alpha) {
  if (alpha === 0) return true;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  return max - min < 24;
}

async function writeReport(label, file) {
  const info = await stat(file);
  const meta = await sharp(file).metadata();
  console.log(`${label}: ${meta.width}x${meta.height}, ${Math.round(info.size / 1024)} KB`);
}

async function buildFullLogo() {
  const output = path.join(outputDir, "yellow-fiber-logo.webp");
  await sharp(source)
    .resize({ width: TARGET_WIDTH, withoutEnlargement: true })
    .webp({ quality: 92, alphaQuality: 100, effort: 6 })
    .toFile(output);
  return output;
}

async function buildWordmark() {
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = Buffer.from(data);

  for (let index = 0; index < pixels.length; index += 4) {
    const alpha = pixels[index + 3];
    if (isTaglinePixel(pixels[index], pixels[index + 1], pixels[index + 2], alpha)) {
      pixels[index + 3] = 0;
    }
  }

  const output = path.join(outputDir, "yellow-fiber-wordmark.webp");
  const wordmark = sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
    .trim({ threshold: 1 })
    .resize({ width: TARGET_WIDTH, withoutEnlargement: true });

  await wordmark.clone().webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile(output);
  await wordmark.clone().png().toFile(wordmarkPngTarget);
  await wordmark.clone().resize({ width: 560 }).png().toFile(wordmarkOgTarget);

  return output;
}

async function buildIcon() {
  const { data, info } = await sharp(source).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const pixels = Buffer.from(data);

  for (let index = 0; index < pixels.length; index += 4) {
    const alpha = pixels[index + 3];
    if (isTaglinePixel(pixels[index], pixels[index + 1], pixels[index + 2], alpha)) {
      pixels[index + 3] = 0;
    }
  }

  const wordmark = await sharp(pixels, {
    raw: { width: info.width, height: info.height, channels: 4 }
  })
    .trim({ threshold: 1 })
    .png()
    .toBuffer({ resolveWithObject: true });

  const canvas = 512;
  const targetWidth = 430;
  const targetHeight = Math.round((wordmark.info.height / wordmark.info.width) * targetWidth);
  const left = Math.round((canvas - targetWidth) / 2);
  const top = Math.round((canvas - targetHeight) / 2);

  const background = Buffer.from(
    `<svg width="${canvas}" height="${canvas}" viewBox="0 0 ${canvas} ${canvas}" xmlns="http://www.w3.org/2000/svg">
      <rect width="${canvas}" height="${canvas}" rx="112" fill="#1F3D63"/>
      <rect x="1" y="1" width="510" height="510" rx="111" fill="none" stroke="rgba(219,232,241,0.22)"/>
    </svg>`
  );

  await sharp(background)
    .composite([
      {
        input: await sharp(wordmark.data)
          .resize({ width: targetWidth, height: targetHeight, fit: "contain" })
          .png()
          .toBuffer(),
        left,
        top
      }
    ])
    .png()
    .toFile(iconTarget);

  return iconTarget;
}

await mkdir(outputDir, { recursive: true });

const meta = await sharp(source).metadata();
if (meta.width !== SOURCE_WIDTH || meta.height !== SOURCE_HEIGHT) {
  throw new Error(`Unexpected logo dimensions: ${meta.width}x${meta.height}`);
}
if (!meta.hasAlpha) {
  throw new Error("Logo source must have an alpha channel");
}

const fullLogo = await buildFullLogo();
const wordmark = await buildWordmark();
const icon = await buildIcon();
await copyFile(source, pngTarget);

await writeReport("Full logo", fullLogo);
await writeReport("Wordmark", wordmark);
await writeReport("Wordmark PNG", wordmarkPngTarget);
await writeReport("Wordmark OG", wordmarkOgTarget);
await writeReport("Icon", icon);
await writeReport("PNG fallback", pngTarget);
