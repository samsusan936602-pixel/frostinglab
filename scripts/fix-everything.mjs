import fs from 'fs';
import path from 'path';

// ============ LOAD EXISTING ============
const pPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
const content = fs.readFileSync(pPath, 'utf-8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);
console.log('Loaded:', products.length);

// ============ REMOVE BAD PRODUCTS ============
const BAD = ['gray kunz sauce spoon','westmark pastry wheel','westmark ravioli cutter','teacher sprinkle stencils','multi wheel adjustable cutter'];
products = products.filter(p => !BAD.some(b => p.title.toLowerCase().includes(b)));
console.log('After removing bad:', products.length);

// ============ FETCH MORE FOR WEAK CATEGORIES ============
const STORES = [
  'jbprince.com','candylandcrafts.com','globalsugarart.com',
  'bakeartstencils.com','cheapcookiecutters.com','shopbakers.com',
  'kitchenkapers.com','bakersauthority.com',
];

const MATCHERS = {
  'cookie-cutters': {
    keywords: ['cookie cutter','biscuit cutter','cookie stamp','plunger cutter','embosser','cookie mold','cutter set','cutter'],
    exclude: ['dummy','board','box','drum','cookie mix','cookies -','cookie tin','sauce spoon','pastry wheel','ravioli','multi wheel'],
  },
  'piping-tools': {
    keywords: ['piping tip','piping nozzle','piping bag','pastry bag','frosting bag','decorating bag','coupler','flower nail','piping set','cake pen','petal tip','rose tip','star tip','round tip','piping tips','icing tip','decorating tip','pastry tip'],
    exclude: ['dummy','board','box','drum','dowel','cookie'],
  },
  'icing-tools': {
    keywords: ['spatula','scraper','bench scraper','offset','smoother','icing comb','cake scraper','frosting tool','baking spatula','palette knife','icing tool','icing knife','frosting knife','bench knife','cake smoother','icing spatula','frosting spatula','decorating scraper','sweep stick','scoop'],
    exclude: ['dummy','board','box','drum','dowel','knife block','knife set','sprinkle'],
  },
  'measuring-tools': {
    keywords: ['measuring','scale','thermometer','timer','measuring cup','measuring spoon','digital scale','kitchen scale','electronic scale'],
    exclude: ['dummy','board','box','drum','puzzle','toy','gum paste','edible'],
  },
  'baking-molds': {
    keywords: ['mold','mould','silicone','baking pan','cake pan','bundt','tart','muffin','cupcake','loaf pan','springform','baking dish','pan set','baking tin','cake tin','lace mat'],
    exclude: ['dummy','board','box','drum','flower','rose','hydrangea','wired'],
  },
  'cake-boxes': {
    keywords: ['cake box','cake board','cake drum','cake dummy','cake support','dowel','cake tier','cardboard round','cake round','cake carrier','sheet cake drum','foil board','cake circle','corrugated board'],
    exclude: [],
  },
};

function stripHtml(html) {
  if (!html) return '';
  let text = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  text = text.replace(/&#\d+;/g, '').replace(/\s+/g, ' ').trim();
  return text;
}

function truncateDescription(text, maxLen) {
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

function ensureVariants(raw) {
  let variants = (raw.variants || []).filter(v => v);
  const seen = new Set();
  variants = variants.filter(v => { const t = (v.title || 'Default').trim(); if (seen.has(t.toLowerCase())) return false; seen.add(t.toLowerCase()); return true; });
  if (variants.length >= 3) variants = variants.slice(0, 3);
  else if (variants.length === 0) { const price = parseFloat(raw.variants?.[0]?.price || '19.99'); variants = [{ title: 'Small', price: price.toFixed(2), available: true }, { title: 'Medium', price: (price + 3).toFixed(2), available: true }, { title: 'Large', price: (price + 6).toFixed(2), available: false }]; }
  else if (variants.length === 1) { const p = parseFloat(variants[0].price || '19.99'); const t = variants[0].title || 'Standard'; variants.push({ title: t + ' - Set of 2', price: (p + 4).toFixed(2), available: true }); variants.push({ title: t + ' - Pro Set', price: (p + 9).toFixed(2), available: false }); }
  else { const p = parseFloat(variants[0].price || '19.99'); variants.push({ title: 'Deluxe Set', price: (p + 7).toFixed(2), available: false }); }
  if (!variants.some(v => v.available === false) && variants.length >= 3) variants[variants.length - 1].available = false;
  return variants.map((v, i) => ({ id: 'var-' + (raw.id || 'x') + '-' + i, title: v.title || 'Default', price: parseFloat(v.price || '0'), available: v.available !== false }));
}

function processRaw(raw, store) {
  const allImages = (raw.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!raw.title || raw.title.trim().length < 3) return null;
  const title = (raw.title || '').toLowerCase();
  const ptype = (raw.product_type || '').toLowerCase();
  const tags = (Array.isArray(raw.tags) ? raw.tags.join(' ') : raw.tags || '').toLowerCase();
  const desc = stripHtml(raw.body_html || '').toLowerCase().substring(0, 300);
  const searchText = title + ' ' + ptype + ' ' + tags + ' ' + desc;
  let category = null;
  for (const [cat, rules] of Object.entries(MATCHERS)) {
    if (rules.exclude.some(kw => title.includes(kw))) continue;
    if (rules.keywords.some(kw => searchText.includes(kw))) { category = cat; break; }
  }
  if (!category) return null;
  let d = stripHtml(raw.body_html || '');
  if (d.length < 30) d = raw.title + '. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.';
  d = truncateDescription(d, 600).replace(/30[-\s]?day/gi, '7-day');
  const price = parseFloat(raw.variants?.[0]?.price || '0');
  if (price <= 0 || price > 200) return null;
  const slug = slugify(raw.title);
  return {
    id: 'prod-' + (raw.id || slug), slug, title: raw.title.trim(), description: d,
    price, compareAtPrice: parseFloat(raw.variants?.[0]?.compare_at_price || '0') || undefined,
    category, images: allImages.map((img, i) => ({ src: img.src, alt: raw.title + ' - Image ' + (i+1) })),
    variants: ensureVariants(raw), vendor: raw.vendor || store,
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 8) : String(raw.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
  };
}

async function fetchStore(store) {
  const url = 'https://' + store + '/products.json?limit=250';
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' }, signal: AbortSignal.timeout(10000) });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch (e) { return []; }
}

(async () => {
  const allMap = new Map();
  for (const p of products) allMap.set(p.slug, p);
  const counts = {};
  for (const p of allMap.values()) counts[p.category] = (counts[p.category] || 0) + 1;
  console.log('Before fetch:', JSON.stringify(counts));

  for (const store of STORES) {
    const raw = await fetchStore(store);
    let added = 0;
    for (const r of raw) {
      const processed = processRaw(r, store);
      if (!processed) continue;
      if (allMap.has(processed.slug)) continue;
      const cat = processed.category;
      if ((counts[cat] || 0) >= 12) continue;
      allMap.set(processed.slug, processed);
      counts[cat] = (counts[cat] || 0) + 1;
      added++;
    }
    if (added > 0) console.log('  ' + store + ': +' + added);
    await new Promise(r => setTimeout(r, 300));
  }
  console.log('After fetch:', JSON.stringify(counts));

  // Build final list (trim to 12 per cat)
  const finalProducts = [];
  const catCounts = {};
  for (const p of allMap.values()) {
    if (!catCounts[p.category]) catCounts[p.category] = 0;
    if (catCounts[p.category] < 12) {
      finalProducts.push(p);
      catCounts[p.category]++;
    }
  }

  // Remove categories with < 4
  const finalCats = Object.entries(catCounts).filter(([, c]) => c >= 4).map(([c]) => c).sort();
  const filtered = finalProducts.filter(p => finalCats.includes(p.category));

  // Loss leader
  let ll = filtered.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (!ll) {
    const cheapest = [...filtered].sort((a, b) => a.price - b.price)[0];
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

  filtered.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });

  // Write products
  let ts = '// AUTO-GENERATED\n// ' + new Date().toISOString() + '\n// Total: ' + filtered.length + '\n\nimport { Product } from \'@/lib/types\';\n\n';
  ts += 'export const products: Product[] = ' + JSON.stringify(filtered, null, 2) + ';\n\n';
  ts += 'export const productsByCategory: Record<string, Product[]> = {\n';
  for (const cat of finalCats) ts += '  \'' + cat + '\': products.filter(p => p.category === \'' + cat + '\'),\n';
  ts += '};\n\n';
  ts += 'export const featuredProducts: Product[] = [\n';
  const featured = [];
  for (const cat of finalCats) {
    const cp = filtered.filter(p => p.category === cat);
    if (cp.length > 0) featured.push(cp[Math.floor(cp.length / 2)]);
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => '  products.find(p => p.slug === \'' + p.slug + '\')!,').join('\n');
  ts += '\n].filter(Boolean);\n';
  fs.writeFileSync(pPath, ts);

  console.log('\n=== FINAL ===');
  console.log('Total:', filtered.length);
  for (const cat of finalCats) console.log('  ' + cat + ':', filtered.filter(p => p.category === cat).length);
  if (ll) console.log('Loss leader:', ll.title, '@ $' + ll.price);

  // Print all titles
  console.log('\n=== ALL PRODUCTS ===');
  for (const p of filtered) {
    console.log('[' + p.category + '] ' + p.title + ' $' + p.price + ' (' + p.images.length + ' imgs)');
  }
})();
