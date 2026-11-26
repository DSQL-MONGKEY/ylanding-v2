import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const source = path.join(process.cwd(), "assets", "brand", "cover-visual.svg");
const output = path.join(process.cwd(), "public", "brand", "cover-visual.svg");

const palette = {
  "#FFF45C": "#FFF6D3",
  "#FFD900": "#FFCC03",
  "#FFD000": "#FFCC03",
  "#FFC400": "#E6B800",
  "#FFB800": "#E6B800",
  "#9BE6FF": "#F3F4F6",
  "#5ED8FF": "#F3F4F6",
  "#62D6FF": "#F3F4F6",
  "#00C0FF": "#1BABE2",
  "#00BEFF": "#1BABE2",
  "#12B4F0": "#1BABE2",
  "#20B4F4": "#1BABE2",
  "#00AEEF": "#1BABE2",
  "#10A8B8": "#1BABE2",
  "#0AA5E0": "#1BABE2",
  "#0A8FD6": "#0F2740",
  "#0086D0": "#0F2740",
  "#FF8A00": "#FFCC03",
  "#FFA400": "#FFCC03",
  "#FFA000": "#E6B800",
  "#F98600": "#E6B800",
  "#FFC000": "#E6B800"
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
