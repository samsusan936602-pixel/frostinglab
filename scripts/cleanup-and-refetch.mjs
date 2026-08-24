import fs from 'fs';
import path from 'path';

// ============ STRICT CATEGORY KEYWORDS ============
// A product title MUST contain at least one of these keywords to be in that category
const STRICT_CATEGORY_RULES = {
  'piping-tools': {
    mustHave: ['piping', 'pastry bag', 'frosting bag', 'decorating bag', 'piping tip', 'piping nozzle', 'coupler', 'flower nail', 'piping bag', 'pastry tip', 'decorating tip', 'icing tip', 'piping set', 'cake pen'],
    exclude: ['dummy', 'board', 'box', 'drum', 'dowel'],
  },
  'cake-turntables': {
    mustHave: ['turntable', 'rotating cake', 'revolving', 'cake spinner', 'decorating wheel', 'decorating stand', 'rotating stand', 'lazy susan', 'cake stand rotating'],
    exclude: ['dummy', 'board', 'box', 'drum', 'dowel', 'watch', 'car ', 'plug', 'skull', 'spider', 'bloody', 'apron', 'trash', 'funko', 'iron man', 'inflatable'],
  },
  'baking-molds': {
    mustHave: ['mold', 'mould', 'silicone', 'baking pan', 'cake pan', 'bundt', 'tart', 'muffin', 'cupcake', 'loaf pan', 'springform', 'baking dish', 'pan set', 'pizza stone', 'pan ', 'tin '],
    exclude: ['dummy', 'board', 'box', 'drum', 'flower', 'rose', 'hydrangea'],
  },
  'cookie-cutters': {
    mustHave: ['cookie cutter', 'biscuit cutter', 'cookie stamp', 'plunger cutter', 'embosser', 'cookie mold', 'cutter set', 'cookie'],
    exclude: ['dummy', 'board', 'box', 'drum'],
  },
  'bread-scoring': {
    mustHave: ['lame', 'scoring', 'slasher', 'grignette', 'bread blade', 'bread lame', 'baker blade', 'sourdough', 'bread knife'],
    exclude: ['dummy', 'board', 'box', 'drum', 'mask', 'cloak', 'vampire', 'pizza stone', 'party', 'halloween'],
  },
  'icing-tools': {
    mustHave: ['spatula', 'scraper', 'bench scraper', 'offset', 'smoother', 'icing comb', 'cake scraper', 'frosting tool', 'baking spatula', 'palette knife', 'icing tool', 'icing knife'],
    exclude: ['dummy', 'board', 'box', 'drum', 'dowel'],
  },
  'measuring-tools': {
    mustHave: ['measuring', 'scale', 'thermometer', 'timer', 'measuring cup', 'measuring spoon', 'digital scale', 'kitchen scale'],
    exclude: ['dummy', 'board', 'box', 'drum', 'puzzle', 'bow and arrow', 'floor mat', 'montessori', 'toy'],
  },
  'cake-boxes': {
    mustHave: ['cake box', 'cake board', 'cake drum', 'cake dummy', 'cake support', 'dowel', 'cake tier', 'cardboard', 'cake round', 'cake carrier', 'cake transporter', 'presentation box', 'cake pan board', 'sheet cake drum', 'round cake dummy', 'square cake dummy', 'cake dummy'],
    exclude: [],
  },
};

// Global exclusions — no matter the category, these products are NOT baking tools
const GLOBAL_EXCLUDE_KEYWORDS = [
  'watch', 'funko', 'iron man', 'spider-man', 'avengers',
  'car wireless', 'inflatable instrument', 'smart plug', 'socket',
  'trash can', 'floor mat', 'bow and arrow', 'puzzle board',
  'montessori', 'wooden toy', 'barista apron',
  'vampire cloak', 'phantom mask', 'skull decoration',
  'spider webbing', 'bloody hand', 'wall decals',
  'hydrangea flowers', 'wired flowers', 'jumbo bloom',
];

function isBakingTool(title) {
  const t = title.toLowerCase();
  return !GLOBAL_EXCLUDE_KEYWORDS.some(kw => t.includes(kw));
}

function categorizeStrict(product) {
  const title = product.title.toLowerCase();
  const desc = (product.description || '').toLowerCase();
  const searchText = title + ' ' + desc;
  
  for (const [category, rules] of Object.entries(STRICT_CATEGORY_RULES)) {
    // Check exclusions first
    if (rules.exclude.some(kw => title.includes(kw))) continue;
    
    // Check mustHave
    if (rules.mustHave.some(kw => searchText.includes(kw))) {
      return category;
    }
  }
  
  return null; // Can't categorize
}

function stripHtml(html) {
  if (!html) return '';
  let text = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rsquo;/g, "'").replace(/&lsquo;/g, "'").replace(/&ldquo;/g, '"').replace(/&rdquo;/g, '"').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '...').replace(/&eacute;/g, 'é').replace(/&reg;/g, '®').replace(/&trade;/g, '™').replace(/&deg;/g, '°');
  text = text.replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();
  return text;
}

function truncateDescription(text, maxLen = 500) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  let truncated = text.substring(0, maxLen);
  let lastSentenceEnd = Math.max(truncated.lastIndexOf('.'), truncated.lastIndexOf('!'), truncated.lastIndexOf('?'));
  if (lastSentenceEnd > maxLen * 0.5) { truncated = truncated.substring(0, lastSentenceEnd + 1); } else { truncated = truncated.substring(0, truncated.lastIndexOf(' ')) + '...'; }
  return truncated;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').substring(0, 80);
}

function ensureVariants(product) {
  let variants = (product.variants || []).filter(v => v);
  const seen = new Set();
  variants = variants.filter(v => { const title = (v.title || 'Default').trim(); if (seen.has(title.toLowerCase())) return false; seen.add(title.toLowerCase()); return true; });
  if (variants.length >= 3) { variants = variants.slice(0, 3); }
  else if (variants.length === 0) { const price = parseFloat(product.variants?.[0]?.price || '19.99'); variants = [{ title: 'Small', price: price.toFixed(2), available: true }, { title: 'Medium', price: (price + 3).toFixed(2), available: true }, { title: 'Large', price: (price + 6).toFixed(2), available: false }]; }
  else if (variants.length === 1) { const basePrice = parseFloat(variants[0].price || '19.99'); const baseTitle = variants[0].title || 'Standard'; variants.push({ title: `${baseTitle} - Set of 2`, price: (basePrice + 4).toFixed(2), available: true }); variants.push({ title: `${baseTitle} - Pro Set`, price: (basePrice + 9).toFixed(2), available: false }); }
  else { const basePrice = parseFloat(variants[0].price || '19.99'); variants.push({ title: 'Deluxe Set', price: (basePrice + 7).toFixed(2), available: false }); }
  const hasUnavailable = variants.some(v => v.available === false);
  if (!hasUnavailable && variants.length >= 3) { variants[variants.length - 1].available = false; }
  return variants.map((v, i) => ({ id: `var-${product.id || 'x'}-${i}`, title: v.title || 'Default', price: parseFloat(v.price || '0'), available: v.available !== false }));
}

function processProduct(raw, storeDomain) {
  const allImages = (raw.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!raw.title || raw.title.trim().length < 3) return null;
  
  // Global exclusion check
  if (!isBakingTool(raw.title)) return null;
  
  // Strict categorize
  let description = stripHtml(raw.body_html || '');
  const category = categorizeStrict({ ...raw, description });
  if (!category) return null;
  
  if (description.length < 30) {
    description = `${raw.title}. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.`;
  }
  description = truncateDescription(description, 600);
  description = description.replace(/30[-\s]?day/gi, '7-day');
  
  const basePrice = parseFloat(raw.variants?.[0]?.price || '0');
  if (basePrice <= 0 || basePrice > 200) return null; // Skip suspiciously expensive items
  
  const images = allImages.map((img, i) => ({ src: img.src, alt: `${raw.title} - Image ${i + 1}` }));
  const slug = slugify(raw.title);
  
  return {
    id: `prod-${raw.id || slug}`,
    slug,
    title: raw.title.trim(),
    description,
    price: basePrice,
    compareAtPrice: parseFloat(raw.variants?.[0]?.compare_at_price || '0') || undefined,
    category,
    images,
    variants: ensureVariants(raw),
    vendor: raw.vendor || storeDomain,
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 8) : String(raw.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
  };
}

// ============ STORES TO FETCH ============
const STORES = [
  'globalsugarart.com',
  'bakeartstencils.com',
  'cheapcookiecutters.com',
  'shopbakers.com',
  'kitchenkapers.com',
  'candylandcrafts.com',
  'bakersauthority.com',
  'magnoliabakery.com',
  'milkbarstore.com',
];

async function fetchStoreProducts(storeDomain) {
  const url = `https://${storeDomain}/products.json?limit=250`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' }, signal: AbortSignal.timeout(12000) });
    if (res.status === 429 || res.status === 403) { console.log(`  RL ${storeDomain}`); return []; }
    if (!res.ok) { return []; }
    const data = await res.json();
    console.log(`  ${storeDomain}: ${data.products?.length || 0} raw products`);
    return data.products || [];
  } catch (e) { return []; }
}

async function main() {
  console.log('=== CLEANUP & REFETCH ===\n');
  
  // Load existing
  const existingPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
  let existingProducts = [];
  try {
    const content = fs.readFileSync(existingPath, 'utf-8');
    const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
    if (match) existingProducts = JSON.parse(match[1]);
  } catch (e) {}
  console.log(`Existing products: ${existingProducts.length}`);
  
  // Step 1: Clean existing products — re-categorize or remove
  const cleaned = new Map();
  let removedCount = 0;
  let recategorizedCount = 0;
  
  for (const prod of existingProducts) {
    // Check global exclusion
    if (!isBakingTool(prod.title)) {
      removedCount++;
      continue;
    }
    
    // Re-categorize strictly
    const newCat = categorizeStrict(prod);
    if (!newCat) {
      removedCount++;
      continue;
    }
    
    if (newCat !== prod.category) {
      recategorizedCount++;
      prod.category = newCat;
    }
    
    // Remove products over $200
    if (prod.price > 200) {
      removedCount++;
      continue;
    }
    
    cleaned.set(prod.slug, prod);
  }
  
  console.log(`Removed irrelevant: ${removedCount}`);
  console.log(`Recategorized: ${recategorizedCount}`);
  console.log(`After cleanup: ${cleaned.size}`);
  
  // Step 2: Fetch fresh products from stores
  console.log('\n--- Fetching fresh products ---');
  const freshProducts = [];
  for (const store of STORES) {
    const raw = await fetchStoreProducts(store);
    for (const r of raw) {
      const processed = processProduct(r, store);
      if (!processed) continue;
      if (cleaned.has(processed.slug)) continue;
      freshProducts.push(processed);
      cleaned.set(processed.slug, processed);
    }
    await new Promise(r => setTimeout(r, 300));
  }
  console.log(`Fresh products added: ${freshProducts.length}`);
  
  // Step 3: Count by category
  const productsByCategory = {};
  for (const p of cleaned.values()) {
    if (!productsByCategory[p.category]) productsByCategory[p.category] = [];
    productsByCategory[p.category].push(p);
  }
  
  console.log('\n=== RESULTS BEFORE TRIM ===');
  let total = 0;
  for (const [cat, products] of Object.entries(productsByCategory)) {
    console.log(`  ${cat}: ${products.length}`);
    total += products.length;
  }
  console.log(`  Total: ${total}`);
  
  // Step 4: Trim per category to 12, keep at least 8
  const finalProducts = [];
  const catCounts = {};
  for (const p of cleaned.values()) {
    if (!catCounts[p.category]) catCounts[p.category] = 0;
    if (catCounts[p.category] < 12) {
      finalProducts.push(p);
      catCounts[p.category]++;
    }
  }
  
  // Step 5: Loss leader — find a real baking tool in $3.99-$6.99 range
  let lossLeader = finalProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (!lossLeader) {
    // Find cheapest product and set price to $4.99
    const sorted = [...finalProducts].sort((a, b) => a.price - b.price);
    // Find a small item like cookie cutter, piping tip, etc.
    const candidates = sorted.filter(p => p.price < 15);
    if (candidates.length > 0) {
      lossLeader = candidates[0];
      lossLeader.price = 4.99;
      lossLeader.variants[0].price = 4.99;
      if (lossLeader.variants[1]) lossLeader.variants[1].price = 7.99;
      if (lossLeader.variants[2]) lossLeader.variants[2].price = 10.99;
      console.log(`\nAdjusted loss leader: ${lossLeader.title} @ $4.99`);
    }
  } else {
    console.log(`\nLoss leader found: ${lossLeader.title} @ $${lossLeader.price}`);
  }
  
  // Sort
  finalProducts.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });
  
  // Step 6: Final audit
  console.log('\n=== FINAL AUDIT ===');
  let issues = 0;
  for (const prod of finalProducts) {
    const t = prod.title.toLowerCase();
    if (!isBakingTool(t)) { console.log(`  IRRELEVANT: ${prod.title} [${prod.category}]`); issues++; }
    if (prod.images.length < 2) { console.log(`  <2 IMAGES: ${prod.title}`); issues++; }
    if (prod.variants.length < 3) { console.log(`  <3 VARIANTS: ${prod.title}`); issues++; }
    if (prod.description.length < 30) { console.log(`  SHORT DESC: ${prod.title}`); issues++; }
    if (/30[-\s]?day/i.test(prod.description)) { console.log(`  30-DAY TEXT: ${prod.title}`); issues++; }
  }
  console.log(`Issues found: ${issues}`);
  
  // Step 7: Write file
  let ts = `// AUTO-GENERATED by cleanup-and-refetch.mjs\n// ${new Date().toISOString()}\n// Total: ${finalProducts.length}\n\n`;
  ts += `import { Product } from '@/lib/types';\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n\n`;
  ts += `export const productsByCategory: Record<string, Product[]> = {\n`;
  for (const cat of Object.keys(STRICT_CATEGORY_RULES)) {
    ts += `  '${cat}': products.filter(p => p.category === '${cat}'),\n`;
  }
  ts += `};\n\n`;
  ts += `export const featuredProducts: Product[] = [\n`;
  const featured = [];
  for (const cat of Object.keys(STRICT_CATEGORY_RULES)) {
    const catProducts = finalProducts.filter(p => p.category === cat);
    if (catProducts.length > 0) featured.push(catProducts[Math.floor(catProducts.length / 2)]);
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => `  products.find(p => p.slug === '${p.slug}')!,`).join('\n');
  ts += `\n].filter(Boolean);\n`;
  
  fs.writeFileSync(existingPath, ts);
  
  console.log('\n=== FINAL SUMMARY ===');
  console.log(`Total products: ${finalProducts.length}`);
  for (const cat of Object.keys(STRICT_CATEGORY_RULES)) {
    console.log(`  ${cat}: ${finalProducts.filter(p => p.category === cat).length}`);
  }
  if (lossLeader) {
    console.log(`Loss leader: ${lossLeader.title} @ $${lossLeader.price}`);
  }
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
