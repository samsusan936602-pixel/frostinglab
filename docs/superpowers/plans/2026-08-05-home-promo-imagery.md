# FrostingLab Home Promo Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage hero collage with a refined, locally served FrostingLab campaign image and replace the brand-story placeholder product image with a complementary non-catalog lifestyle image.

**Architecture:** Campaign artwork is stored in `public/images/home/` so Next.js serves it as local static media. `app/page.tsx` keeps its existing semantic content and responsive layout, changing only the hero background layer and the brand-story image source. A small Node assertion script prevents a future source edit from referencing a missing campaign asset.

**Tech Stack:** Next.js 16 App Router, TypeScript/TSX, Tailwind CSS v4, Node.js assertions.

---

### Task 1: Add a regression check for local campaign imagery

**Files:**
- Create: `scripts/test-home-promo-assets.mjs`
- Test: `scripts/test-home-promo-assets.mjs`

- [ ] **Step 1: Write the failing test**

```js
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const page = readFileSync(resolve(root, "app/page.tsx"), "utf8");
const assets = [
  "/images/home/frostinglab-hero-campaign.png",
  "/images/home/frostinglab-story-studio.png",
];

for (const asset of assets) {
  assert.match(page, new RegExp(asset.replace(/[.*+?^${}()|[\\]\\]/g, "\\\\$&")));
  assert.equal(existsSync(resolve(root, `public${asset}`)), true, `${asset} must exist`);
}

console.log("Home campaign imagery is wired to local assets.");
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node scripts/test-home-promo-assets.mjs`

Expected: an assertion failure because the page and files do not yet reference or contain the local campaign assets.

### Task 2: Persist the selected hero and create the complementary story artwork

**Files:**
- Create: `public/images/home/frostinglab-hero-campaign.png`
- Create: `public/images/home/frostinglab-story-studio.png`

- [ ] **Step 1: Copy the selected generated hero asset**

Run: `Copy-Item -LiteralPath 'C:\Users\app\.codex\generated_images\019fd17c-6e16-7161-9a9f-d2d009487726\exec-3500d5b9-3301-43ef-a230-5ab55f6bc68a.png' -Destination 'public/images/home/frostinglab-hero-campaign.png'`

- [ ] **Step 2: Generate a 4:3 non-catalog brand-story image**

Generate a warm, highly polished studio scene with a finished ivory cake and restrained generic decorating-tool props. Keep it unbranded, without packaging or text, so it functions only as lifestyle promotion and never replaces a real product image.

- [ ] **Step 3: Verify both images exist**

Run: `Get-Item public/images/home/frostinglab-hero-campaign.png, public/images/home/frostinglab-story-studio.png | Select-Object Name, Length`

Expected: both files are present and have non-zero size.

### Task 3: Wire the local campaign media into the homepage

**Files:**
- Modify: `app/page.tsx:16-29`
- Modify: `app/page.tsx:210-216`

- [ ] **Step 1: Replace the hero collage with a full-bleed campaign image layer**

Replace the current `featuredProducts.slice(0, 6).map(...)` background grid with a single decorative `img` using `/images/home/frostinglab-hero-campaign.png`, `alt=""`, `aria-hidden="true"`, and `object-cover`. Keep the existing responsive content container and its semantic headline/buttons unchanged.

- [ ] **Step 2: Replace the brand-story placeholder image**

Set the existing workshop image source to `/images/home/frostinglab-story-studio.png` and keep `alt="FrostingLab workshop"` so the story section is no longer paired with a catalog product photo.

- [ ] **Step 3: Re-run the local asset regression check**

Run: `node scripts/test-home-promo-assets.mjs`

Expected: `Home campaign imagery is wired to local assets.`

### Task 4: Validate the compiled homepage

**Files:**
- Test: `app/page.tsx`

- [ ] **Step 1: Run the required webpack build**

Run: `npx next build --webpack`

Expected: production build succeeds without TypeScript, missing-image, or App Router errors.

- [ ] **Step 2: Inspect the built route references**

Run: `node scripts/test-home-promo-assets.mjs`

Expected: the homepage continues to reference the two local campaign assets.

