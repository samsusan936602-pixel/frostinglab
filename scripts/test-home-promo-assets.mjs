import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const page = readFileSync(resolve(root, "app/page.tsx"), "utf8");
const aboutPage = readFileSync(resolve(root, "app/about/page.tsx"), "utf8");
const shopPage = readFileSync(resolve(root, "app/shop/page.tsx"), "utf8");
const categoryPage = readFileSync(resolve(root, "app/shop/[category]/page.tsx"), "utf8");
const assets = [
  "/images/home/frostinglab-hero-campaign.png",
  "/images/home/frostinglab-story-studio.png",
  "/images/home/frostinglab-guide-piping.png",
  "/images/home/frostinglab-guide-turntable.png",
  "/images/home/frostinglab-guide-molds.png",
];

for (const asset of assets) {
  assert.equal(page.includes(asset), true, `app/page.tsx must reference ${asset}`);
  assert.equal(existsSync(resolve(root, `public${asset}`)), true, `${asset} must exist`);
}

const aboutAsset = "/images/home/frostinglab-about-studio.png";
assert.equal(aboutPage.includes(aboutAsset), true, `app/about/page.tsx must reference ${aboutAsset}`);
assert.equal(existsSync(resolve(root, `public${aboutAsset}`)), true, `${aboutAsset} must exist`);

const shopHero = "/images/home/frostinglab-hero-campaign.png";
assert.equal(shopPage.includes(shopHero), true, "app/shop/page.tsx must use the campaign cover");
assert.equal(categoryPage.includes(shopHero), true, "category pages must use the campaign cover");

console.log("FrostingLab campaign imagery is wired to local assets.");
