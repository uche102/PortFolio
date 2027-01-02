#!/usr/bin/env node
/**
 * Capture genuine screenshots of the live project deployments and wire them
 * into src/data/projects.ts automatically.
 *
 * Setup (on a machine with internet access):
 *   npm install --save-dev playwright
 *   npx playwright install chromium
 *   npm run screenshots
 *
 * Screenshots are saved to public/images/screenshots/<slug>.png. Any project
 * without a captured file continues to display its labelled schematic.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "images", "screenshots");
const dataFile = path.join(root, "src", "data", "projects.ts");

const targets = [
  { slug: "powercircle", url: "https://powercircle.vercel.app/" },
  { slug: "computemesh", url: "https://frontend-five-lake-66.vercel.app" },
  { slug: "nexusfi", url: "https://nexus-fi-navy.vercel.app" },
  { slug: "insurance-evaluator", url: "https://frontend-9ajd.vercel.app" },
  { slug: "stellar-sentinel", url: "https://stellar-sentinel.vercel.app" },
  { slug: "pactfi", url: "https://pactfi-three.vercel.app" },
  // LockedIn has no live deployment yet — add its URL once Vercel deploy is wired.
];

let chromium;
try {
  ({ chromium } = await import("playwright"));
} catch {
  console.error(
    "Playwright is not installed. Run:\n" +
      "  npm install --save-dev playwright\n" +
      "  npx playwright install chromium\n" +
      "  npm run screenshots",
  );
  process.exit(1);
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  reducedMotion: "reduce",
});
const page = await context.newPage();
const captured = new Set();

for (const target of targets) {
  const filePath = path.join(outDir, `${target.slug}.png`);
  try {
    await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: filePath, fullPage: false });
    captured.add(target.slug);
    console.log(`✓ ${target.slug} → public/images/screenshots/${target.slug}.png`);
  } catch (error) {
    console.warn(`✗ ${target.slug} (${target.url}): ${error.message}`);
  }
}

await browser.close();

if (captured.size === 0) {
  console.log("No screenshots captured; project data left untouched.");
  process.exit(0);
}

const source = await readFile(dataFile, "utf8");
const lines = source.split("\n");
const output = [];
let currentSlug = null;

for (let i = 0; i < lines.length; i += 1) {
  const line = lines[i];
  const match = line.match(/^\s*slug:\s*"([^"]+)",/);
  if (match) currentSlug = match[1];

  if (currentSlug && captured.has(currentSlug) && /^\s*createdAt:/.test(line)) {
    const alreadySet = lines
      .slice(Math.max(0, i - 80), i)
      .some((prev) => /^\s*screenshot:/.test(prev));
    if (!alreadySet) {
      const indent = line.match(/^(\s*)/)?.[1] ?? "    ";
      output.push(`${indent}screenshot: "/images/screenshots/${currentSlug}.png",`);
    }
  }

  output.push(line);
}

await writeFile(dataFile, output.join("\n"), "utf8");
console.log(
  `\nUpdated src/data/projects.ts with ${captured.size} screenshot reference(s). ` +
    "Review the diff, then run `npm run build` and redeploy.",
);
