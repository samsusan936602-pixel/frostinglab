import fs from 'fs';
import path from 'path';

const pPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
const content = fs.readFileSync(pPath, 'utf-8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);
console.log('Loaded:', products.length);

const allMap = new Map();
for (const p of products) allMap.set(p.slug, p);
const counts = {};
for (const p of allMap.values()) counts[p.category] = (counts[p.category] || 0) + 1;
console.log('Before:', JSON.stringify(counts));

// New stores we haven't fully explored
const NEW_STORES = [
  'countrykitchensa.com','sugarcraftworld.com','thebakingnook.com',
  'cakedecoratingplus.com','cakesupplies.com','cakeproducts.com',
  'satinnedesigns.com','sugardesigns.com','bakingdecorating.com',
  'cake-decorations.com','decoqueen.com','cakesuppliesonline.com',
  'cake-decorating-supplies.com','sweetcreations.com','bakingaccessories.com',
  'caketoppers.com','sweetdecor.com','cakedecoratingonline.com',
  'cakedecoratingworld.com','sugarbelle.com','bakingdecor.com',
  'caketopper.com','cakedeco.com','deco-cake.com',
  'bakerybits.com','thebakingwarehouse.com','copperkitch.com',
  'cakeart.com','sugarcraft.com','cakedecoratingstore.com',
  'bakingtoolsdirect.com','cakedecoratingdepot.com',
  'cakestuff4u.com','sweet Celebrations.com','candylandcrafts.com',
  'sugarshack.com','bakedeco.com','pastrychef.com',
  'webstaurantstore.com','restaurantequipment.net',
  'partycity.com','milkbarstore.com','magnoliabakery.com',
  'joann.com','michaels.com',
];

const NEED = {
  'piping-tools': {
    keywords: ['piping tip','piping nozzle','piping bag','pastry bag','frosting bag','decorating bag','coupler','flower nail','piping set','piping tips','icing tip','decorating tip','pastry tip','cake pen','petal tip','rose tip','star tip','round tip','piping'],
    exclude: ['dummy','board','box','drum','dowel','cookie','stencil'],
    need: 12 - (counts['piping-tools'] || 0),
  },
  'icing-tools': {
    keywords: ['spatula','scraper','bench scraper','offset','smoother','icing comb','cake scraper','palette knife','icing knife','frosting knife','bench knife','cake smoother','icing spatula','frosting spatula','decorating scraper','icing tool','frosting tool'],
    exclude: ['dummy','board','box','drum','dowel','knife block','knife set','sprinkle','scoop','high temp','chocolate spatula'],
    need: 12 - (counts['icing-tools'] || 0),
  },
  'measuring-tools': {
    keywords: ['measuring','scale','thermometer','timer','measuring cup','measuring spoon','digital scale','kitchen scale','electronic scale','measuring jug','measuring spoons','measuring cups'],
    exclude: ['dummy','board','box','drum','puzzle','toy','gum paste','edible','silicone mold','silikomart','fry thermometer','lollipop','laser thermometer','ir laser','wireless app'],
    need: 12 - (counts['measuring-tools'] || 0),
  },
  'baking-molds': {
    keywords: ['mold','mould','silicone','baking pan','cake pan','bundt','tart','muffin','cupcake','loaf pan','springform','baking dish','pan set','baking tin','cake tin','lace mat','baking mold'],
    exclude: ['dummy','board','box','drum','flower','rose','hydrangea','wired','eclair','cacao','rabbit','twist','tarte','crostata','torta','bigne','cylinders','heart mold','ti amo'],
    need: 12 - (counts['baking-molds'] || 0),
  },
  'cookie-cutters': {
    keywords: ['cookie cutter','biscuit cutter','cookie stamp','plunger cutter','embosser','cookie mold','cutter set','cutter','cookie cut'],
    exclude: ['dummy','board','box','drum','eclair','cacao','rabbit','twist','tarte','ti amo','heart mold','cabossa','sauce spoon','pastry wheel','ravioli','multi wheel'],
    need: 12 - (counts['cookie-cutters'] || 0),
  },
  'cake-boxes': {
    keywords: ['cake box','cake board','cake drum','cake dummy','cake support','dowel','cake tier','cardboard round','cake round','cake carrier','sheet cake drum','foil board','cake circle','corrugated board'],
    exclude: [],
    need: 12 - (counts['cake-boxes'] || 0),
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

function processRaw(raw, store, cat, keywords, exclude) {
  const allImages = (raw.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  if (!raw.title || raw.title.trim().length < 3) return null;
  const title = (raw.title || '').toLowerCase();
  if (exclude.some(kw => title.includes(kw))) return null;
  if (!keywords.some(kw => title.includes(kw))) return null;
  let desc = stripHtml(raw.body_html || '');
  if (desc.length < 30) desc = raw.title + '. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.';
  desc = truncateDescription(desc, 600).replace(/30[-\s]?day/gi, '7-day');
  const price = parseFloat(raw.variants?.[0]?.price || '0');
  if (price <= 0 || price > 200) return null;
  const slug = slugify(raw.title);
  return {
    id: 'prod-' + (raw.id || slug), slug, title: raw.title.trim(), description: desc,
    price, compareAtPrice: parseFloat(raw.variants?.[0]?.compare_at_price || '0') || undefined,
    category: cat, images: allImages.map((img, i) => ({ src: img.src, alt: raw.title + ' - Image ' + (i+1) })),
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
  let totalNeeded = 0;
  for (const [cat, info] of Object.entries(NEED)) {
    if (info.need > 0) { console.log('Need ' + info.need + ' more for ' + cat); totalNeeded += info.need; }
  }
  console.log('Total needed:', totalNeeded, '\n');

  // Fetch in parallel batches of 5
  for (let i = 0; i < NEW_STORES.length; i += 5) {
    if (totalNeeded <= 0) break;
    const batch = NEW_STORES.slice(i, i + 5);
    const results = await Promise.all(batch.map(async (store) => {
      const raw = await fetchStore(store);
      let added = 0;
      for (const r of raw) {
        for (const [cat, info] of Object.entries(NEED)) {
          if (info.need <= 0) continue;
          const p = processRaw(r, store, cat, info.keywords, info.exclude);
          if (!p) continue;
          if (allMap.has(p.slug)) continue;
          allMap.set(p.slug, p);
          counts[cat] = (counts[cat] || 0) + 1;
          info.need--;
          totalNeeded--;
          added++;
          break;
        }
      }
      if (added > 0) console.log('  ' + store + ': +' + added);
      return added;
    }));
  }

  console.log('\nAfter:', JSON.stringify(counts));

  // Build final
  const finalCats = Object.entries(counts).filter(([, c]) => c >= 4).map(([c]) => c).sort();
  const finalProducts = [];
  const catCounts = {};
  for (const p of allMap.values()) {
    if (!finalCats.includes(p.category)) continue;
    if (!catCounts[p.category]) catCounts[p.category] = 0;
    if (catCounts[p.category] < 12) { finalProducts.push(p); catCounts[p.category]++; }
  }

  // Loss leader
  let ll = finalProducts.find(p => p.price >= 3.99 && p.price <= 6.99);
  if (!ll) {
    const cheapest = [...finalProducts].sort((a, b) => a.price - b.price)[0];
    if (cheapest) {
      cheapest.price = 4.99; cheapest.variants[0].price = 4.99;
      if (cheapest.variants[1]) cheapest.variants[1].price = 7.99;
      if (cheapest.variants[2]) cheapest.variants[2].price = 10.99;
      ll = cheapest; console.log('Adjusted loss leader:', cheapest.title, '@ $4.99');
    }
  } else { console.log('Loss leader:', ll.title, '@ $' + ll.price); }

  finalProducts.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });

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
  for (const cat of finalCats) console.log('  ' + cat + ':', finalProducts.filter(p => p.category === cat).length);
  if (ll) console.log('Loss leader:', ll.title, '@ $' + ll.price);
  console.log('\n=== ALL PRODUCTS ===');
  for (const p of finalProducts) console.log('[' + p.category + '] ' + p.title + ' $' + p.price + ' (' + p.images.length + ' imgs)');
})();
