import fs from 'fs';
import path from 'path';

const STORES = [
  'countrykitchensa.com',
  'bakerybits.com',
  'tavolashop.com',
  'matfer.com',
  'partycity.com',
  'joann.com',
  'michaels.com',
  'cakesupplies.com',
  'cakeproducts.com',
  'sugarcraftworld.com',
  'thebakingnook.com',
  'cakedecoratingplus.com',
  'chocolate-craft.com',
  'satinnedesigns.com',
  'nothingbundtcakes.com',
  'milkbarstore.com',
  'magnoliabakery.com',
  'crumbs.com',
  'sugardesigns.com',
  'caketopper.com',
  'bakingdecorating.com',
  'cake-decorations.com',
  'deco-cake.com',
  'sweetdecor.com',
  'cakedeco.com',
  'decoqueen.com',
  'bakingprops.com',
  'pastrybag.com',
  'bakingthings.com',
  'cakes.com',
  'cake-supplies.com',
  'bakingcompany.com',
  'sweetbakery.com',
  'cakedecoratingworld.com',
  'bakingdecor.com',
  'sugarbelle.com',
  'caketoppers.com',
  'sweetcreations.com',
  'cakedecoratingonline.com',
  'bakingaccessories.com',
  'cakesuppliesonline.com',
  'cake-decorating-supplies.com',
  'globalsugarart.com',
  'bakeartstencils.com',
  'cheapcookiecutters.com',
  'shopbakers.com',
  'kitchenkapers.com',
  'candylandcrafts.com',
  'bakersauthority.com',
];

const CATEGORY_KEYWORDS = {
  'piping-tools': ['piping', 'frosting bag', 'pastry bag', 'decorating bag', 'piping tip', 'piping nozzle', 'coupler', 'flower nail', 'piping set', 'piping bag', 'pastry tip', 'decorating tip'],
  'cake-turntables': ['turntable', 'rotating cake', 'revolving', 'cake spinner', 'decorating wheel', 'decorating stand', 'cake stand rotating', 'rotating stand', 'cake stand', 'revolving stand'],
  'baking-molds': ['mold', 'mould', 'silicone', 'baking pan', 'cake pan', 'bundt', 'tart', 'muffin', 'cupcake', 'loaf pan', 'springform', 'baking dish', 'tin'],
  'cookie-cutters': ['cookie cutter', 'biscuit cutter', 'cookie stamp', 'plunger cutter', 'embosser', 'cookie mold'],
  'bread-scoring': ['lame', 'scoring', 'slasher', 'dough scorer', 'grignette', 'bread blade', 'bread knife', 'slashing tool', 'bread tool', 'artisan bread'],
  'icing-tools': ['icing', 'spatula', 'scraper', 'bench scraper', 'offset', 'smoother', 'icing comb', 'cake scraper', 'frosting tool', 'baking spatula'],
  'measuring-tools': ['measuring', 'scale', 'thermometer', 'timer', 'measuring cup', 'measuring spoon', 'digital scale', 'kitchen scale'],
  'cake-boxes': ['cake box', 'cake board', 'cake drum', 'cake dummy', 'cake support', 'dowel', 'cake tier', 'cardboard', 'cake round', 'cake pan board', 'presentation box'],
};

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

function categorizeProduct(product) {
  const searchText = `${product.title} ${product.product_type || ''} ${Array.isArray(product.tags) ? product.tags.join(' ') : product.tags || ''} ${product.vendor || ''}`.toLowerCase();
  const bodyText = stripHtml(product.body_html || '').toLowerCase().substring(0, 300);
  const fullText = `${searchText} ${bodyText}`;
  let bestCategory = null;
  let bestScore = 0;
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) { if (fullText.includes(kw)) { score += kw.length > 10 ? 3 : 2; } }
    if (score > bestScore) { bestScore = score; bestCategory = category; }
  }
  return bestScore >= 2 ? bestCategory : null;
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

function processProduct(product, storeDomain) {
  const allImages = (product.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!product.title || product.title.trim().length < 3) return null;
  const category = categorizeProduct(product);
  if (!category) return null;
  let description = stripHtml(product.body_html || '');
  if (description.length < 30) { description = `${product.title}. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.`; }
  description = truncateDescription(description, 600);
  description = description.replace(/30[-\s]?day/gi, '7-day');
  const basePrice = parseFloat(product.variants?.[0]?.price || '0');
  if (basePrice <= 0) return null;
  const images = allImages.map((img, i) => ({ src: img.src, alt: `${product.title} - Image ${i + 1}` }));
  const slug = slugify(product.title);
  return { id: `prod-${product.id || slug}`, slug, title: product.title.trim(), description, price: basePrice, compareAtPrice: parseFloat(product.variants?.[0]?.compare_at_price || '0') || undefined, category, images, variants: ensureVariants(product), vendor: product.vendor || storeDomain, tags: Array.isArray(product.tags) ? product.tags.slice(0, 8) : String(product.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8) };
}

async function fetchStoreProducts(storeDomain) {
  const url = `https://${storeDomain}/products.json?limit=250`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' }, signal: AbortSignal.timeout(12000) });
    if (res.status === 429) { console.log(`  RL ${storeDomain}`); return []; }
    if (!res.ok) { return []; }
    const data = await res.json();
    const products = data.products || [];
    console.log(`  ${storeDomain}: ${products.length} products`);
    return products;
  } catch (e) { return []; }
}

async function main() {
  console.log('=== Round 3 Fetcher ===');
  // Load existing
  const existingPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
  let existingProducts = [];
  try {
    const content = fs.readFileSync(existingPath, 'utf-8');
    const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
    if (match) existingProducts = JSON.parse(match[1]);
  } catch (e) {}
  console.log(`Existing: ${existingProducts.length}`);

  const allProducts = new Map();
  const productsByCategory = {};
  Object.keys(CATEGORY_KEYWORDS).forEach(c => productsByCategory[c] = []);

  // Add existing to map
  for (const p of existingProducts) {
    allProducts.set(p.slug, p);
  }

  for (const store of STORES) {
    const raw = await fetchStoreProducts(store);
    for (const p of raw) {
      const processed = processProduct(p, store);
      if (!processed) continue;
      if (allProducts.has(processed.slug)) continue;
      allProducts.set(processed.slug, processed);
    }
    await new Promise(r => setTimeout(r, 300));
  }

  // Count by category
  for (const p of allProducts.values()) {
    if (!productsByCategory[p.category]) productsByCategory[p.category] = [];
    productsByCategory[p.category].push(p);
  }

  console.log('\n=== All Results ===');
  let total = 0;
  for (const [cat, products] of Object.entries(productsByCategory)) {
    console.log(`  ${cat}: ${products.length}`);
    total += products.length;
  }
  console.log(`  Total unique: ${total}`);

  // Trim per category to 12
  const finalProducts = [];
  const catCounts = {};
  for (const p of allProducts.values()) {
    if (!catCounts[p.category]) catCounts[p.category] = 0;
    if (catCounts[p.category] < 12) {
      finalProducts.push(p);
      catCounts[p.category]++;
    }
  }

  // Loss leader
  let lossLeader = finalProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (!lossLeader) {
    const cheapest = [...finalProducts].sort((a, b) => a.price - b.price)[0];
    if (cheapest) {
      cheapest.price = 4.99;
      cheapest.variants[0].price = 4.99;
      if (cheapest.variants[1]) cheapest.variants[1].price = 7.99;
      if (cheapest.variants[2]) cheapest.variants[2].price = 10.99;
      console.log(`Adjusted loss leader: ${cheapest.title} @ $4.99`);
    }
  }

  finalProducts.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });

  let ts = `// AUTO-GENERATED\n// ${new Date().toISOString()}\n// Total: ${finalProducts.length}\n\n`;
  ts += `import { Product } from '@/lib/types';\n\n`;
  ts += `export const products: Product[] = ${JSON.stringify(finalProducts, null, 2)};\n\n`;
  ts += `export const productsByCategory: Record<string, Product[]> = {\n`;
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    ts += `  '${cat}': products.filter(p => p.category === '${cat}'),\n`;
  }
  ts += `};\n\n`;
  ts += `export const featuredProducts: Product[] = [\n`;
  const featured = [];
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    const catProducts = finalProducts.filter(p => p.category === cat);
    if (catProducts.length > 0) featured.push(catProducts[Math.floor(catProducts.length / 2)]);
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => `  products.find(p => p.slug === '${p.slug}')!,`).join('\n');
  ts += `\n].filter(Boolean);\n`;

  fs.writeFileSync(existingPath, ts);
  console.log(`\nWritten ${finalProducts.length} products`);
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    console.log(`  ${cat}: ${finalProducts.filter(p => p.category === cat).length}`);
  }
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
