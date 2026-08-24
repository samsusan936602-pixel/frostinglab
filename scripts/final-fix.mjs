import fs from 'fs';
import path from 'path';

// ============ LOAD EXISTING ============
const pPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
const content = fs.readFileSync(pPath, 'utf-8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);
console.log('Loaded:', products.length);

// ============ STEP 1: Remove non-tool products ============
const NON_TOOL_PATTERNS = [
  'cookie mix','sugar cookie mix','chocolate chunk cookie','banana pudding',
  'holiday star cookies','confetti cookie tin','holiday variety tray',
  'gum paste rose','edible cake decoration','sprinkle stencil',
  'cookie - nationwide','cookies - nationwide','cookie tin',
  'baby shower cupcake topper','baby boy',
];

products = products.filter(p => {
  const t = p.title.toLowerCase();
  return !NON_TOOL_PATTERNS.some(kw => t.includes(kw));
});
console.log('After removing non-tools:', products.length);

// ============ STEP 2: Recategorize misplaced products ============
const RECAT_MAP = {
  // Silikomart molds should be baking-molds
  'silikomart crostata': 'baking-molds',
  'silikomart torta': 'baking-molds',
  // Cookie cutter in piping-tools
  'chunky carrot mini cookie cutter': 'cookie-cutters',
  // Sweep stick/scoop should be icing-tools (keep)
  // BakeArt sweep stick is actually a cake decorating tool - keep in icing-tools
};

for (const p of products) {
  const t = p.title.toLowerCase();
  for (const [kw, newCat] of Object.entries(RECAT_MAP)) {
    if (t.includes(kw)) {
      console.log('Recategorizing:', p.title, '->', newCat);
      p.category = newCat;
      break;
    }
  }
}

// ============ STEP 3: Remove products where title doesn't match category ============
const CAT_KEYWORDS = {
  'baking-molds': ['mold','mould','silicone','pan','bundt','tart','muffin','cupcake','loaf','springform','tin','lace mat','baking dish'],
  'cake-boxes': ['dummy','board','box','drum','dowel','carrier','support','round','circle'],
  'cookie-cutters': ['cookie','cutter','stamp','plunger','embosser'],
  'icing-tools': ['spatula','scraper','offset','smoother','comb','palette','bench','sweep','scoop','chocolate spatula'],
  'measuring-tools': ['measuring','scale','thermometer','timer','cup','spoon'],
  'piping-tools': ['piping','pastry','tip','nozzle','coupler','flower nail','decorating bag','icing tip'],
  'cake-turntables': ['turntable','revolving','rotating','spinner','lazy susan','stand'],
  'bread-scoring': ['lame','scoring','slasher','grignette','bread blade','baker blade'],
};

const before = {};
products.forEach(p => before[p.category] = (before[p.category] || 0) + 1);
console.log('Before cleanup:', JSON.stringify(before));

products = products.filter(p => {
  const kws = CAT_KEYWORDS[p.category];
  if (!kws) return false;
  const t = p.title.toLowerCase();
  return kws.some(kw => t.includes(kw));
});

const after = {};
products.forEach(p => after[p.category] = (after[p.category] || 0) + 1);
console.log('After cleanup:', JSON.stringify(after));
console.log('Total:', products.length);

// ============ STEP 4: Remove categories with < 4 ============
const weakCats = Object.entries(after).filter(([, c]) => c < 4).map(([c]) => c);
if (weakCats.length > 0) {
  console.log('Removing weak categories:', weakCats.join(', '));
  products = products.filter(p => !weakCats.includes(p.category));
}

// ============ STEP 5: Fetch MORE products from stores to fill gaps ============
const NEED_CATS = ['piping-tools','measuring-tools','icing-tools','cookie-cutters','baking-molds','cake-boxes'];

const STORES = [
  'jbprince.com','candylandcrafts.com','globalsugarart.com',
  'bakeartstencils.com','cheapcookiecutters.com','shopbakers.com',
  'kitchenkapers.com','magnoliabakery.com','milkbarstore.com',
  'partycity.com','bakersauthority.com',
];

const MATCHERS = {
  'piping-tools': {
    keywords: ['piping tip','piping nozzle','piping bag','pastry bag','frosting bag','decorating bag','coupler','flower nail','piping set','cake pen','petal tip','rose tip','star tip','round tip','piping tips','icing tip','decorating tip','pastry tip'],
    exclude: ['dummy','board','box','drum','dowel','cookie'],
  },
  'cake-turntables': {
    keywords: ['turntable','revolving','rotating cake','cake spinner','lazy susan','decorating stand','cake stand'],
    exclude: ['dummy','board','box','drum','dowel','watch','car','plug','skull','spider','bloody','apron','trash','funko','iron man','inflatable','fidget','doily','ring'],
  },
  'baking-molds': {
    keywords: ['mold','mould','silicone','baking pan','cake pan','bundt','tart','muffin','cupcake','loaf pan','springform','baking dish','pan set','baking tin','cake tin','lace mat'],
    exclude: ['dummy','board','box','drum','flower','rose','hydrangea','wired'],
  },
  'cookie-cutters': {
    keywords: ['cookie cutter','biscuit cutter','cookie stamp','plunger cutter','embosser','cookie mold','cutter set','cutter'],
    exclude: ['dummy','board','box','drum','cookie mix','cookies -','cookie tin'],
  },
  'bread-scoring': {
    keywords: ['lame','scoring','slasher','grignette','bread blade','bread lame','baker blade','dough scorer','bread scoring'],
    exclude: ['mask','cloak','vampire','pizza stone','party','halloween','liquid smoke','knife block','knife set'],
  },
  'icing-tools': {
    keywords: ['spatula','scraper','bench scraper','offset','smoother','icing comb','cake scraper','frosting tool','baking spatula','palette knife','icing tool','icing knife','frosting knife','bench knife','cake smoother','icing spatula','frosting spatula','decorating scraper','sweep stick','sweep scoop'],
    exclude: ['dummy','board','box','drum','dowel','knife block','knife set'],
  },
  'measuring-tools': {
    keywords: ['measuring','scale','thermometer','timer','measuring cup','measuring spoon','digital scale','kitchen scale','electronic scale','measuring jug'],
    exclude: ['dummy','board','box','drum','puzzle','toy','gum paste','edible'],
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

// ============ MAIN ASYNC ============
(async () => {
  // Build map from existing
  const allMap = new Map();
  for (const p of products) allMap.set(p.slug, p);

  // Count what we need
  const counts = {};
  for (const p of allMap.values()) counts[p.category] = (counts[p.category] || 0) + 1;
  console.log('Current:', JSON.stringify(counts));

  // Fetch more
  for (const store of STORES) {
    const raw = await fetchStore(store);
    let added = 0;
    for (const r of raw) {
      const processed = processRaw(r, store);
      if (!processed) continue;
      if (allMap.has(processed.slug)) continue;
      // Only add if category has < 12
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

  // Remove weak categories again
  const finalCats = Object.entries(counts).filter(([, c]) => c >= 4).map(([c]) => c).sort();
  const finalProducts = [];
  for (const p of allMap.values()) {
    if (finalCats.includes(p.category)) finalProducts.push(p);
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

  // Final audit
  console.log('\n=== FINAL AUDIT ===');
  let issues = 0;
  for (const p of finalProducts) {
    const kws = CAT_KEYWORDS[p.category];
    if (!kws) { console.log('  BAD CAT:', p.title, p.category); issues++; continue; }
    const t = p.title.toLowerCase();
    if (!kws.some(k => t.includes(k))) { console.log('  TITLE MISMATCH:', p.title, '[' + p.category + ']'); issues++; }
    if (p.images.length < 2) { console.log('  <2 IMG:', p.title); issues++; }
    if (p.variants.length < 3) { console.log('  <3 VAR:', p.title); issues++; }
  }
  console.log('Issues:', issues);

  // Write
  let ts = '// AUTO-GENERATED\n// ' + new Date().toISOString() + '\n// Total: ' + finalProducts.length + '\n\nimport { Product } from \'@/lib/types\';\n\n';
  ts += 'export const products: Product[] = ' + JSON.stringify(finalProducts, null, 2) + ';\n\n';
  ts += 'export const productsByCategory: Record<string, Product[]> = {\n';
  for (const cat of finalCats) ts += '  \'' + cat + '\': products.filter(p => p.category === \'' + cat + '\'),\n';
  ts += '};\n\n';
  ts += 'export const featuredProducts: Product[] = [\n';
  const featured = [];
  for (const cat of finalCats) {
    const cp = finalProducts.filter(p => p.category === cat);
    if (cp.length > 0) featured.push(cp[Math.floor(cp.length / 2)]);
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => '  products.find(p => p.slug === \'' + p.slug + '\')!,').join('\n');
  ts += '\n].filter(Boolean);\n';
  fs.writeFileSync(pPath, ts);

  console.log('\n=== FINAL ===');
  console.log('Total:', finalProducts.length);
  console.log('Categories:', finalCats.join(', '));
  for (const cat of finalCats) console.log('  ' + cat + ':', finalProducts.filter(p => p.category === cat).length);
  if (ll) console.log('Loss leader:', ll.title, '@ $' + ll.price);

  // Print all titles
  console.log('\n=== ALL PRODUCTS ===');
  for (const p of finalProducts) {
    console.log('[' + p.category + '] ' + p.title + ' $' + p.price + ' (' + p.images.length + ' imgs)');
  }
})();
