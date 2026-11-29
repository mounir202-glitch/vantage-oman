import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const publicDir = path.resolve(process.cwd(), "public", "images");
const originalsDir = path.resolve(process.cwd(), "originaux");

await fs.mkdir(originalsDir, { recursive: true });
const entries = await fs.readdir(publicDir);
const pngFiles = entries.filter((name) => name.toLowerCase().endsWith(".png"));

if (!pngFiles.length) {
  console.log("Aucun PNG à optimiser dans public/images.");
} else {
  for (const name of pngFiles) {
    const source = path.join(publicDir, name);
    const target = path.join(publicDir, `${path.parse(name).name}.webp`);
    await sharp(source).webp({ quality: 80 }).toFile(target);
    await fs.rename(source, path.join(originalsDir, name));
    console.log(`${name} -> ${path.basename(target)} (qualité 80)`);
  }
}

if (!entries.includes("LISEZMOI.txt")) {
  console.log("Attention : LISEZMOI.txt est absent de public/images.");
}
