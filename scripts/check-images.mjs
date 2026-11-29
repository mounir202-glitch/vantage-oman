import fs from "node:fs";
import path from "node:path";
import {
  IMAGE_EXTENSIONS,
  IMAGE_MAX_BYTES,
  IMAGE_SLOTS,
  VIDEO_MAX_BYTES,
  VIDEO_SLOTS,
  imagePath,
} from "../src/data/images.js";

const publicDir = path.resolve(process.cwd(), "public");
let present = 0;
let videosPresent = 0;
const issues = [];

for (const slot of VIDEO_SLOTS) {
  const mp4 = path.join(publicDir, imagePath(slot, ".mp4").replace(/^\//, ""));
  const webm = path.join(publicDir, imagePath(slot, ".webm").replace(/^\//, ""));

  if (!fs.existsSync(mp4)) {
    issues.push(
      `MANQUANT  ${slot.file}.mp4  (vidéo ${slot.ratio}, ${slot.duration}, moins de 8 Mo recommandé)`,
    );
    continue;
  }

  videosPresent += 1;
  const size = fs.statSync(mp4).size;
  const note =
    size > VIDEO_MAX_BYTES ? `  > 8 Mo (${(size / (1024 * 1024)).toFixed(1)} Mo)` : "";
  console.log(`PRÉSENT   ${slot.file}.mp4${note}`);
  if (note) issues.push(`VOLUME    ${slot.file}.mp4 dépasse 8 Mo`);
  const header = Buffer.alloc(12);
  const fd = fs.openSync(mp4, "r");
  fs.readSync(fd, header, 0, 12, 0);
  fs.closeSync(fd);
  if (header.toString("ascii", 4, 8) !== "ftyp") {
    issues.push(`FORMAT    ${slot.file}.mp4 n'est pas une vidéo MP4 valide (remplacez le fichier)`);
  }
  if (fs.existsSync(webm)) {
    console.log(`PRÉSENT   ${slot.file}.webm (variante optionnelle)`);
  }
}

for (const slot of IMAGE_SLOTS) {
  let found = null;
  for (const extension of IMAGE_EXTENSIONS) {
    const candidate = path.join(
      publicDir,
      imagePath(slot, extension).replace(/^\//, ""),
    );
    if (fs.existsSync(candidate)) {
      found = { extension, candidate };
      break;
    }
  }

  if (!found) {
    issues.push(`MANQUANT  ${slot.file}.webp  (ratio ${slot.ratio}, ${slot.width}px)`);
    continue;
  }

  present += 1;
  const size = fs.statSync(found.candidate).size;
  const note =
    size > IMAGE_MAX_BYTES ? `  > 500 Ko (${Math.round(size / 1024)} Ko)` : "";
  console.log(`PRÉSENT   ${slot.file}${found.extension}${note}`);
  if (note) issues.push(`VOLUME    ${slot.file}${found.extension} dépasse 500 Ko`);
}

console.log(
  `\n${present} / ${IMAGE_SLOTS.length} photos en place · ${videosPresent} / ${VIDEO_SLOTS.length} vidéo en place`,
);
if (issues.length) {
  console.log("\nÀ traiter :");
  for (const issue of issues) console.log(issue);
}
