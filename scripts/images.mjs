import { mkdir, readdir, stat } from "node:fs/promises";
import sharp from "sharp";
await mkdir("public/thumb", { recursive: true });
async function resize(file, name, width) {
  const out = `public/thumb/${name}.webp`;
  const source = sharp(file);
  if ((await source.metadata()).width <= width) return;
  const last = await stat(out).catch(() => null);
  if (
    last &&
    last.mtimeMs >
      Math.max(
        (await stat(file)).mtimeMs,
        (await stat(import.meta.filename)).mtimeMs,
      )
  )
    return;
  await source
    .resize(width)
    .webp({ quality: width <= 128 ? 90 : 78 })
    .toFile(out);
}
for (const w of [64, 128])
  await resize("public/assets/img/branding/logo.webp", `logo-${w}`, w);
const dir = "public/assets/img/products";
for (const name of await readdir(dir)) {
  if (name.endsWith(".webp"))
    for (const w of [400, 640])
      await resize(`${dir}/${name}`, `${w}-${name.slice(0, -5)}`, w);
}
