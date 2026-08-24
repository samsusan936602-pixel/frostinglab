import fs from 'fs';
import path from 'path';

// ============ DATA: Existing products ============
const existingPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
const content = fs.readFileSync(existingPath, 'utf-8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
let existing = JSON.parse(match[1]);
console.log('Existing:', existing.length);

const allMap = new Map();
for (const p of existing) allMap.set(p.slug, p);

// ============ NEW STORES to try ============
const NEW_STORES = [
  'countrykitchensa.com',
  'sugarcraftworld.com',
  'thebakingnook.com',
  'cakedecoratingplus.com',
  'cakesupplies.com',
  'cakeproducts.com',
  'satinnedesigns.com',
  'sugardesigns.com',
  'bakingdecorating.com',
  'cake-decorations.com',
  'decoqueen.com',
  'cakesuppliesonline.com',
  'cake-decorating-supplies.com',
  'sweetcreations.com',
  'bakingaccessories.com',
  'caketoppers.com',
  'sweetdecor.com',
  'cakedecoratingonline.com',
  'cakedecoratingworld.com',
  'sugarbelle.com',
  'bakingdecor.com',
  'caketopper.com',
  'cakedeco.com',
  'deco-cake.com',
  'bakerybits.com',
  'thebakingwarehouse.com',
  'copperkitch.com',
  'jbprince.com',
  'cakeart.com',
  'sugarcraft.com',
  'cakedecoratingstore.com',
  'bakingtoolsdirect.com',
  'cakedecoratingdepot.com',
  'candylandcrafts.com',
  'bakersauthority.com',
  'globalsugarart.com',
  'shopbakers.com',
  'kitchenkapers.com',
  'magnoliabakery.com',
  'milkbarstore.com',
  'partycity.com',
  'cheapcookiecutters.com',
  'bakeartstencils.com',
];

// ============ MATCHERS — need products for: cake-turntables, bread-scoring, icing-tools, more piping/measuring ============
const MATCHERS = {
  'cake-turntables': {
    keywords: ['turntable', 'revolving', 'rotating cake', 'cake spinner', 'lazy susan', 'decorating stand', 'cake stand'],
    exclude: ['watch','car','plug','skull','spider','bloody','apron','trash','funko','iron man','inflatable','fidget','doily','doilies','ring','dummy','board','box','drum','dowel'],
  },
  'bread-scoring': {
    keywords: ['lame', 'scoring', 'slasher', 'grignette', 'bread blade', 'bread lame', 'baker blade', 'dough scorer', 'bread scoring', 'scoring lame', 'bread tool', 'bakers blade', 'bread knife scoring'],
    exclude: ['mask','cloak','vampire','pizza stone','party','halloween','liquid smoke','knife block','knife set','dummy','board','box','drum'],
  },
  'icing-tools': {
    keywords: ['spatula', 'scraper', 'bench scraper', 'offset', 'smoother', 'icing comb', 'cake scraper', 'frosting tool', 'baking spatula', 'palette knife', 'icing tool', 'icing knife', 'frosting knife', 'bench knife', 'cake smoother', 'icing spatula', 'frosting spatula', 'decorating scraper', 'cake comb'],
    exclude: ['dummy','board','box','drum','dowel','knife block','knife set'],
  },
  'measuring-tools': {
    keywords: ['measuring', 'scale', 'thermometer', 'timer', 'measuring cup', 'measuring spoon', 'digital scale', 'kitchen scale', 'electronic scale', 'measuring jug', 'measuring spoons', 'measuring cups'],
    exclude: ['dummy','board','box','drum','puzzle','bow and arrow','floor mat','montessori','toy'],
  },
  'piping-tools': {
    keywords: ['piping', 'pastry bag', 'frosting bag', 'decorating bag', 'piping tip', 'piping nozzle', 'coupler', 'flower nail', 'piping bag', 'pastry tip', 'decorating tip', 'icing tip', 'piping set', 'cake pen', 'petal tip', 'rose tip', 'star tip', 'round tip', 'piping tips'],
    exclude: ['dummy','board','box','drum','dowel'],
  },
  'baking-molds': {
    keywords: ['mold', 'mould', 'silicone', 'baking pan', 'cake pan', 'bundt', 'tart', 'muffin', 'cupcake', 'loaf pan', 'springform', 'baking dish', 'pan set', 'pizza stone', 'baking tin', 'cake tin', 'lace mat'],
    exclude: ['dummy','board','box','drum','flower','rose','hydrangea','wired'],
  },
  'cookie-cutters': {
    keywords: ['cookie cutter', 'biscuit cutter', 'cookie stamp', 'plunger cutter', 'embosser', 'cookie mold', 'cutter set', 'cookie cut', 'cutter'],
    exclude: ['dummy','board','box','drum'],
  },
  'cake-boxes': {
    keywords: ['cake box', 'cake board', 'cake drum', 'cake dummy', 'cake support', 'dowel', 'cake tier', 'cardboard round', 'cake round', 'cake carrier', 'sheet cake drum', 'cake pan board', 'foil board', 'cake circle', 'corrugated board', 'round cake dummy', 'square cake dummy'],
    exclude: [],
  },
};

const GLOBAL_EXCLUDE = [
  'watch','funko','iron man','spider-man','avengers','car wireless','inflatable instrument',
  'smart plug','socket','trash can','floor mat','bow and arrow','puzzle board',
  'montessori','wooden toy','barista apron','vampire cloak','phantom mask',
  'skull decoration','spider webbing','bloody hand','wall decals',
  'hydrangea flowers','wired flowers','jumbo bloom','party city','halloween','costume',
  'decal','fidget ring','liquid smoke','knife block set','doily','doilies',
  'paper lace','ribbon','sticker','gift wrap','gift bag','wrapping paper',
  'balloon','banner','garland','streamer','party favor','party supply',
  'apron','oven mitt','pot holder','tea towel','kitchen towel',
];

function isExcluded(title) {
  const t = (title || '').toLowerCase();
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
  variants = variants.filter(v => {
    const t = (v.title || 'Default').trim();
    if (seen.has(t.toLowerCase())) return false;
    seen.add(t.toLowerCase());
    return true;
  });
  if (variants.length >= 3) variants = variants.slice(0, 3);
  else if (variants.length === 0) {
    const price = parseFloat(raw.variants && raw.variants[0] ? raw.variants[0].price : '19.99');
    variants = [
      { title: 'Small', price: price.toFixed(2), available: true },
      { title: 'Medium', price: (price + 3).toFixed(2), available: true },
      { title: 'Large', price: (price + 6).toFixed(2), available: false },
    ];
  } else if (variants.length === 1) {
    const p = parseFloat(variants[0].price || '19.99');
    const t = variants[0].title || 'Standard';
    variants.push({ title: t + ' - Set of 2', price: (p + 4).toFixed(2), available: true });
    variants.push({ title: t + ' - Pro Set', price: (p + 9).toFixed(2), available: false });
  } else {
    const p = parseFloat(variants[0].price || '19.99');
    variants.push({ title: 'Deluxe Set', price: (p + 7).toFixed(2), available: false });
  }
  if (!variants.some(v => v.available === false) && variants.length >= 3) {
    variants[variants.length - 1].available = false;
  }
  return variants.map((v, i) => ({
    id: 'var-' + (raw.id || 'x') + '-' + i,
    title: v.title || 'Default',
    price: parseFloat(v.price || '0'),
    available: v.available !== false,
  }));
}

function categorize(raw) {
  if (isExcluded(raw.title)) return null;
  const title = (raw.title || '').toLowerCase();
  const ptype = (raw.product_type || '').toLowerCase();
  const tags = (Array.isArray(raw.tags) ? raw.tags.join(' ') : raw.tags || '').toLowerCase();
  const desc = stripHtml(raw.body_html || '').toLowerCase().substring(0, 300);
  const searchText = title + ' ' + ptype + ' ' + tags + ' ' + desc;

  for (const [cat, rules] of Object.entries(MATCHERS)) {
    if (rules.exclude.some(kw => title.includes(kw))) continue;
    if (rules.keywords.some(kw => searchText.includes(kw))) return cat;
  }
  return null;
}

function processProduct(raw, store) {
  const allImages = (raw.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!raw.title || raw.title.trim().length < 3) return null;
  const category = categorize(raw);
  if (!category) return null;
  let desc = stripHtml(raw.body_html || '');
  if (desc.length < 30) {
    desc = raw.title + '. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.';
  }
  desc = truncateDescription(desc, 600).replace(/30[-\s]?day/gi, '7-day');
  const price = parseFloat(raw.variants && raw.variants[0] ? raw.variants[0].price : '0');
  if (price <= 0 || price > 200) return null;
  const slug = slugify(raw.title);
  return {
    id: 'prod-' + (raw.id || slug),
    slug,
    title: raw.title.trim(),
    description: desc,
    price,
    compareAtPrice: parseFloat(raw.variants && raw.variants[0] ? raw.variants[0].compare_at_price : '0') || undefined,
    category,
    images: allImages.map((img, i) => ({ src: img.src, alt: raw.title + ' - Image ' + (i + 1) })),
    variants: ensureVariants(raw),
    vendor: raw.vendor || store,
    tags: Array.isArray(raw.tags) ? raw.tags.slice(0, 8) : String(raw.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
  };
}

async function fetchStore(store) {
  const url = 'https://' + store + '/products.json?limit=250';
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36', 'Accept': 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.products || [];
  } catch (e) { return []; }
}

async function main() {
  console.log('=== FETCH RELEVANT ===\n');

  // Count before
  const before = {};
  for (const p of allMap.values()) before[p.category] = (before[p.category] || 0) + 1;
  console.log('Before:', JSON.stringify(before));

  let totalAdded = 0;
  // Fetch in parallel batches of 5
  for (let i = 0; i < NEW_STORES.length; i += 5) {
    const batch = NEW_STORES.slice(i, i + 5);
    const results = await Promise.all(batch.map(async (store) => {
      const raw = await fetchStore(store);
      let added = 0;
      for (const r of raw) {
        const processed = processProduct(r, store);
        if (!processed) continue;
        if (allMap.has(processed.slug)) continue;
        allMap.set(processed.slug, processed);
        added++;
      }
      if (added > 0) console.log('  ' + store + ': +' + added);
      return added;
    }));
    totalAdded += results.reduce((a, b) => a + b, 0);
  }
  console.log('Total added:', totalAdded);

  // Count after
  const after = {};
  for (const p of allMap.values()) after[p.category] = (after[p.category] || 0) + 1;
  console.log('After:', JSON.stringify(after));

  // Remove categories with < 4
  const weak = Object.entries(after).filter(([, c]) => c < 4).map(([c]) => c);
  if (weak.length > 0) {
    console.log('Removing weak categories:', weak.join(', '));
    for (const p of [...allMap.values()]) {
      if (weak.includes(p.category)) allMap.delete(p.slug);
    }
  }

  // Trim to 12 per category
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

  finalProducts.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.price - b.price;
  });

  const finalCats = [...new Set(finalProducts.map(p => p.category))].sort();

  // Write
  let ts = '// AUTO-GENERATED\n// ' + new Date().toISOString() + '\n// Total: ' + finalProducts.length + '\n\nimport { Product } from \'@/lib/types\';\n\n';
  ts += 'export const products: Product[] = ' + JSON.stringify(finalProducts, null, 2) + ';\n\n';
  ts += 'export const productsByCategory: Record<string, Product[]> = {\n';
  for (const cat of finalCats) {
    ts += '  \'' + cat + '\': products.filter(p => p.category === \'' + cat + '\'),\n';
  }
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
  fs.writeFileSync(existingPath, ts);

  console.log('\n=== FINAL ===');
  console.log('Total:', finalProducts.length);
  for (const cat of finalCats) {
    console.log('  ' + cat + ':', finalProducts.filter(p => p.category === cat).length);
  }
  if (ll) console.log('Loss leader:', ll.title, '@ $' + ll.price);

  // Print all product titles for manual review
  console.log('\n=== ALL PRODUCTS ===');
  for (const p of finalProducts) {
    console.log('[' + p.category + '] ' + p.title + ' $' + p.price + ' (' + p.images.length + ' imgs)');
  }
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
