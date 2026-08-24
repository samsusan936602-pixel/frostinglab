import fs from 'fs';
import path from 'path';

const STORES = [
  'globalsugarart.com','bakeartstencils.com','cheapcookiecutters.com',
  'shopbakers.com','kitchenkapers.com','candylandcrafts.com',
  'bakersauthority.com','magnoliabakery.com','milkbarstore.com','partycity.com',
];

// Weak categories need very broad matching
const WEAK_RULES = {
  'cake-turntables': ['turntable','rotating','revolving','spinner','lazy susan','decorating stand','cake stand'],
  'bread-scoring': ['lame','scoring','slasher','grignette','bread blade','sourdough','bread knife','bread tool'],
  'icing-tools': ['spatula','scraper','offset','smoother','comb','palette knife','bench knife','icing knife','frosting knife'],
  'measuring-tools': ['measuring','scale','thermometer','timer','measuring cup','measuring spoon','digital scale','kitchen scale'],
};

const GLOBAL_EXCLUDE = ['watch','funko','iron man','spider-man','avengers','car wireless','inflatable','smart plug','socket','trash can','floor mat','bow and arrow','puzzle','montessori','toy','barista apron','vampire cloak','phantom mask','skull decoration','spider webbing','bloody hand','wall decals','hydrangea','jumbo bloom','wired flowers','party city','halloween','costume','decal'];

function isExcluded(title) {
  const t = title.toLowerCase();
  return GLOBAL_EXCLUDE.some(kw => t.includes(kw));
}

function stripHtml(html) {
  if (!html) return '';
  let text = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&rsquo;/g, "'").replace(/&lsquo;/g, "'").replace(/&ldquo;/g, '"').replace(/&rdquo;/g, '"');
  text = text.replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();
  return text;
}

function truncateDescription(text, maxLen = 500) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  let t = text.substring(0, maxLen);
  let last = Math.max(t.lastIndexOf('.'), t.lastIndexOf('!'), t.lastIndexOf('?'));
  if (last > maxLen * 0.5) t = t.substring(0, last + 1);
  else t = t.substring(0, t.lastIndexOf(' ')) + '...';
  return t;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').substring(0, 80);
}

function ensureVariants(product) {
  let variants = (product.variants || []).filter(v => v);
  const seen = new Set();
  variants = variants.filter(v => { const t = (v.title || 'Default').trim(); if (seen.has(t.toLowerCase())) return false; seen.add(t.toLowerCase()); return true; });
  if (variants.length >= 3) variants = variants.slice(0, 3);
  else if (variants.length === 0) { const price = parseFloat(product.variants?.[0]?.price || '19.99'); variants = [{ title: 'Small', price: price.toFixed(2), available: true }, { title: 'Medium', price: (price + 3).toFixed(2), available: true }, { title: 'Large', price: (price + 6).toFixed(2), available: false }]; }
  else if (variants.length === 1) { const p = parseFloat(variants[0].price || '19.99'); const t = variants[0].title || 'Standard'; variants.push({ title: t + ' - Set of 2', price: (p + 4).toFixed(2), available: true }); variants.push({ title: t + ' - Pro Set', price: (p + 9).toFixed(2), available: false }); }
  else { const p = parseFloat(variants[0].price || '19.99'); variants.push({ title: 'Deluxe Set', price: (p + 7).toFixed(2), available: false }); }
  if (!variants.some(v => v.available === false) && variants.length >= 3) variants[variants.length - 1].available = false;
  return variants.map((v, i) => ({ id: 'var-' + (product.id || 'x') + '-' + i, title: v.title || 'Default', price: parseFloat(v.price || '0'), available: v.available !== false }));
}

function matchWeakCategory(raw) {
  const title = (raw.title || '').toLowerCase();
  const desc = stripHtml(raw.body_html || '').toLowerCase().substring(0, 300);
  const searchText = title + ' ' + desc + ' ' + (Array.isArray(raw.tags) ? raw.tags.join(' ') : raw.tags || '').toLowerCase();
  if (isExcluded(raw.title)) return null;
  for (const [cat, keywords] of Object.entries(WEAK_RULES)) {
    if (keywords.some(kw => searchText.includes(kw))) return cat;
  }
  return null;
}

function processProduct(raw, store) {
  const allImages = (raw.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!raw.title || raw.title.trim().length < 3) return null;
  const category = matchWeakCategory(raw);
  if (!category) return null;
  let desc = stripHtml(raw.body_html || '');
  if (desc.length < 30) desc = raw.title + '. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.';
  desc = truncateDescription(desc, 600).replace(/30[-\s]?day/gi, '7-day');
  const price = parseFloat(raw.variants?.[0]?.price || '0');
  if (price <= 0 || price > 200) return null;
  const slug = slugify(raw.title);
  return {
    id: 'prod-' + (raw.id || slug), slug, title: raw.title.trim(), description: desc,
    price, compareAtPrice: parseFloat(raw.variants?.[0]?.compare_at_price || '0') || undefined,
    category, images: allImages.map((img, i) => ({ src: img.src, alt: raw.title + ' - Image ' + (i+1) })),
    variants: ensureVariants(raw), vendor: raw.vendor || store,
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 8) : String(raw.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
  };
}

async function fetchStore(store) {
  const url = 'https://' + store + '/products.json?limit=250';
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' }, signal: AbortSignal.timeout(12000) });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch (e) { return []; }
}

async function main() {
  console.log('=== Targeted Fetch for Weak Categories ===\n');
  const existingPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
  let existing = [];
  try {
    const content = fs.readFileSync(existingPath, 'utf-8');
    const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
    if (match) existing = JSON.parse(match[1]);
  } catch (e) {}
  
  const allMap = new Map();
  for (const p of existing) allMap.set(p.slug, p);
  
  console.log('Existing:', existing.length);
  const before = {};
  for (const p of existing) before[p.category] = (before[p.category] || 0) + 1;
  console.log('Before:', JSON.stringify(before));
  
  let added = 0;
  for (const store of STORES) {
    const raw = await fetchStore(store);
    console.log('  ' + store + ': ' + raw.length + ' raw');
    for (const r of raw) {
      const processed = processProduct(r, store);
      if (!processed) continue;
      if (allMap.has(processed.slug)) continue;
      allMap.set(processed.slug, processed);
      added++;
    }
    await new Promise(r => setTimeout(r, 300));
  }
  console.log('Added for weak categories:', added);
  
  // Now trim: keep up to 12 per category
  const finalProducts = [];
  const catCounts = {};
  for (const p of allMap.values()) {
    if (!catCounts[p.category]) catCounts[p.category] = 0;
    if (catCounts[p.category] < 12) {
      finalProducts.push(p);
      catCounts[p.category]++;
    }
  }
  
  // Loss leader
  let ll = finalProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (!ll) {
    const cheapest = [...finalProducts].sort((a, b) => a.price - b.price)[0];
    if (cheapest) {
      cheapest.price = 4.99;
      cheapest.variants[0].price = 4.99;
      if (cheapest.variants[1]) cheapest.variants[1].price = 7.99;
      if (cheapest.variants[2]) cheapest.variants[2].price = 10.99;
      ll = cheapest;
      console.log('Adjusted loss leader:', cheapest.title, '@ $4.99');
    }
  } else {
    console.log('Loss leader:', ll.title, '@ $' + ll.price);
  }
  
  finalProducts.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });
  
  // Audit
  const after = {};
  for (const p of finalProducts) after[p.category] = (after[p.category] || 0) + 1;
  console.log('After:', JSON.stringify(after));
  console.log('Total:', finalProducts.length);
  
  // Write
  const allCats = ['piping-tools','cake-turntables','baking-molds','cookie-cutters','bread-scoring','icing-tools','measuring-tools','cake-boxes'];
  let ts = '// AUTO-GENERATED\n// ' + new Date().toISOString() + '\n// Total: ' + finalProducts.length + '\n\nimport { Product } from \'@/lib/types\';\n\n';
  ts += 'export const products: Product[] = ' + JSON.stringify(finalProducts, null, 2) + ';\n\n';
  ts += 'export const productsByCategory: Record<string, Product[]> = {\n';
  for (const cat of allCats) ts += '  \'' + cat + '\': products.filter(p => p.category === \'' + cat + '\'),\n';
  ts += '};\n\n';
  ts += 'export const featuredProducts: Product[] = [\n';
  const featured = [];
  for (const cat of allCats) {
    const cp = finalProducts.filter(p => p.category === cat);
    if (cp.length > 0) featured.push(cp[Math.floor(cp.length / 2)]);
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => '  products.find(p => p.slug === \'' + p.slug + '\')!,').join('\n');
  ts += '\n].filter(Boolean);\n';
  
  fs.writeFileSync(existingPath, ts);
  console.log('Written to', existingPath);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
