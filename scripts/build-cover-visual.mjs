import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const source = path.join(process.cwd(), "assets", "brand", "cover-visual.svg");
const output = path.join(process.cwd(), "public", "brand", "cover-visual.svg");

const palette = {
  "#FFF45C": "#FFF3BF",
  "#FFD900": "#FFCC03",
  "#FFD000": "#FFCC03",
  "#FFC400": "#E6B800",
  "#FFB800": "#E6B800",
  "#9BE6FF": "#DBE8F1",
  "#5ED8FF": "#DBE8F1",
  "#62D6FF": "#DBE8F1",
  "#00C0FF": "#00ABE4",
  "#00BEFF": "#00ABE4",
  "#12B4F0": "#00ABE4",
  "#20B4F4": "#00ABE4",
  "#00AEEF": "#00ABE4",
  "#10A8B8": "#3D8AC9",
  "#0AA5E0": "#3D8AC9",
  "#0A8FD6": "#0142B3",
  "#0086D0": "#0142B3"
};

let svg = await readFile(source, "utf8");
svg = svg.replace(/<metadata>[\s\S]*?<\/metadata>/g, "");
svg = svg.replace(/<title>[\s\S]*?<\/title>/g, "");
svg = svg.replace(/\sxmlns:c2pa="[^"]*"/g, "");
svg = svg.replace(/\srole="[^"]*"/g, "");
svg = svg.replace(/\saria-label="[^"]*"/g, "");
svg = svg.replace(/<!--[\s\S]*?-->/g, "");
svg = svg.replace(/\sclass="[^"]*"/g, "");
svg = svg.replace(/\n\s*\n/g, "\n");

for (const [from, to] of Object.entries(palette)) {
  svg = svg.replaceAll(from, to).replaceAll(from.toLowerCase(), to);
}

await writeFile(output, svg, "utf8");
const info = await stat(output);
console.log(`cover-visual.svg: ${Math.round(info.size / 1024)} KB`);
