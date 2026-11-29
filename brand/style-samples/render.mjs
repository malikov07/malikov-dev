// node render.mjs [id]  → public/styles/<id>.webp (880×523) for every design style.
//
// Eight styles are drawn in styles.html. Two are shot from real pages:
//   liquid-glass  → the live it-network.uz homepage ("like this site")
//   3d-immersive  → the MELORA sample's 3D dishes; serve it first:
//                   cd brand/instagram/demos/restoran && python3 -m http.server 8767
// puppeteer-core comes from brand/instagram/feed (npm install there).
import puppeteer from "../instagram/feed/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js";
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = join(here, "../../public/styles");
const tmp = mkdtempSync(join(tmpdir(), "styles-"));
mkdirSync(outDir, { recursive: true });
const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1280×760 PNG → 880×523 WebP, small enough for ten of them on the homepage.
const toWebp = (png, id) => {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", png, "-vf", "scale=880:-1:flags=lanczos", "-c:v", "libwebp", "-quality", "82", join(outDir, `${id}.webp`)]);
  console.log("wrote", `public/styles/${id}.webp`);
};

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  headless: true,
  args: ["--hide-scrollbars", "--use-gl=angle", "--use-angle=gl-egl", "--ignore-gpu-blocklist"],
});

// ---- drawn samples
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 1 });
  await page.goto("file://" + join(here, "styles.html"), { waitUntil: "networkidle0", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  for (const el of await page.$$("[data-out]")) {
    const id = await el.evaluate((n) => n.dataset.out);
    if (only && id !== only) continue;
    const png = join(tmp, `${id}.png`);
    await el.screenshot({ path: png });
    toWebp(png, id);
  }
  await page.close();
}

// ---- real pages
const shoot = async (id, url, prep) => {
  if (only && id !== only) return;
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 760, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await prep(page);
  const png = join(tmp, `${id}.png`);
  await page.screenshot({ path: png });
  toWebp(png, id);
  await page.close();
};

await shoot("liquid-glass", "https://it-network.uz/uz", async () => {
  await sleep(6000); // intro and 3D hero settle
});

await shoot("3d-immersive", "http://127.0.0.1:8767/?lang=uz", async (page) => {
  await sleep(3500);
  // Into the pinned 3D section, far enough that a dish has assembled on the plate.
  await page.evaluate(() => {
    const d = document.querySelector("#dishes");
    scrollTo(0, d.getBoundingClientRect().top + scrollY + 260);
  });
  await sleep(6000); // the salad finishes landing on the plate
});

await browser.close();
