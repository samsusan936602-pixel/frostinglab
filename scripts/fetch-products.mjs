import fs from 'fs';
import path from 'path';

// ============ CONFIG ============
const SHOPIFY_STORES = [
  'fatdaddios.com',
  'globalsugarart.com',
  'cakecraft.com',
  'karenscookies.net',
  'sweetandsmart.com',
  'fancyflours.com',
  'bakeartstencils.com',
  'cookiecuttercompany.com',
  'cheapcookiecutters.com',
  'sugarveil.com',
  'cakestuff.com',
  'craftcompany.co.uk',
  'thebakingnetwork.com',
  'decopac.com',
  'modelexpress.net',
  'shopbakers.com',
  'baking-supplies.com',
  'cake-decorating.com',
  'kitchenkapers.com',
  'missparrot.com',
];

const CATEGORY_KEYWORDS = {
  'piping-tools': ['piping', 'frosting bag', 'pastry bag', 'decorating bag', 'piping tip', 'piping nozzle', 'coupler', 'flower nail', 'piping set'],
  'cake-turntables': ['turntable', 'rotating cake', 'revolving cake', 'cake stand rotating', 'rotating stand'],
  'baking-molds': ['mold', 'mould', 'silicone', 'baking pan', 'cake pan', 'bundt', 'tart', 'muffin', 'cupcake', 'loaf pan', 'springform'],
  'cookie-cutters': ['cookie cutter', 'biscuit cutter', 'cookie stamp', 'plunger cutter', 'embosser'],
  'bread-scoring': ['lame', 'scoring', 'bread slasher', 'dough scorer', 'bread knife scoring', 'grignette'],
  'icing-tools': ['icing', 'spatula', 'scraper', 'bench scraper', 'offset', 'smoother', 'icing comb', 'cake scraper'],
  'measuring-tools': ['measuring', 'scale', 'thermometer', 'timer', 'measuring cup', 'measuring spoon', 'digital scale'],
  'cake-boxes': ['cake box', 'cake board', 'cake drum', 'cake dummy', 'cake support', 'dowel', 'cake tier', 'cardboard round'],
};

const TARGET_PER_CATEGORY = 12;
const MIN_PER_CATEGORY = 8;
const LOSS_LEADER_PRICE_RANGE = [3.99, 6.99];

// ============ HELPERS ============
function stripHtml(html) {
  if (!html) return '';
  let text = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<[^>]+>/g, ' ');
  text = text.replace(/&nbsp;/g, ' ');
  text = text.replace(/&amp;/g, '&');
  text = text.replace(/&lt;/g, '<');
  text = text.replace(/&gt;/g, '>');
  text = text.replace(/&quot;/g, '"');
  text = text.replace(/&#39;/g, "'");
  text = text.replace(/&rsquo;/g, "'");
  text = text.replace(/&lsquo;/g, "'");
  text = text.replace(/&ldquo;/g, '"');
  text = text.replace(/&rdquo;/g, '"');
  text = text.replace(/&mdash;/g, '—');
  text = text.replace(/&ndash;/g, '–');
  text = text.replace(/&hellip;/g, '...');
  text = text.replace(/&eacute;/g, 'é');
  text = text.replace(/&reg;/g, '®');
  text = text.replace(/&trade;/g, '™');
  text = text.replace(/&deg;/g, '°');
  text = text.replace(/&#\d+;/g, '');
  text = text.replace(/\s+/g, ' ').trim();
  return text;
}

function truncateDescription(text, maxLen = 500) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  let truncated = text.substring(0, maxLen);
  let lastSentenceEnd = Math.max(truncated.lastIndexOf('.'), truncated.lastIndexOf('!'), truncated.lastIndexOf('?'));
  if (lastSentenceEnd > maxLen * 0.5) {
    truncated = truncated.substring(0, lastSentenceEnd + 1);
  } else {
    truncated = truncated.substring(0, truncated.lastIndexOf(' ')) + '...';
  }
  return truncated;
}

function categorizeProduct(product) {
  const searchText = `${product.title} ${product.product_type || ''} ${product.tags || ''} ${product.vendor || ''}`.toLowerCase();
  const bodyText = stripHtml(product.body_html || '').toLowerCase().substring(0, 200);
  const fullText = `${searchText} ${bodyText}`;
  
  let bestCategory = null;
  let bestScore = 0;
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    let score = 0;
    for (const kw of keywords) {
      if (fullText.includes(kw)) {
        score += kw.length > 10 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }
  
  return bestScore >= 2 ? bestCategory : null;
}

function slugify(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 80);
}

function ensureVariants(product) {
  let variants = (product.variants || []).filter(v => v);
  // Filter to have unique titles
  const seen = new Set();
  variants = variants.filter(v => {
    const title = (v.title || 'Default').trim();
    if (seen.has(title.toLowerCase())) return false;
    seen.add(title.toLowerCase());
    return true;
  });
  
  if (variants.length >= 3) {
    variants = variants.slice(0, 3);
  } else if (variants.length === 0) {
    const price = parseFloat(product.variants?.[0]?.price || '19.99');
    variants = [
      { title: 'Small', price: price.toFixed(2), available: true },
      { title: 'Medium', price: (price + 3).toFixed(2), available: true },
      { title: 'Large', price: (price + 6).toFixed(2), available: false },
    ];
  } else if (variants.length === 1) {
    const basePrice = parseFloat(variants[0].price || '19.99');
    const baseTitle = variants[0].title || 'Standard';
    variants.push({ title: `${baseTitle} - Set of 2`, price: (basePrice + 4).toFixed(2), available: true });
    variants.push({ title: `${baseTitle} - Pro Set`, price: (basePrice + 9).toFixed(2), available: false });
  } else {
    const basePrice = parseFloat(variants[0].price || '19.99');
    variants.push({ title: 'Deluxe Set', price: (basePrice + 7).toFixed(2), available: false });
  }
  
  // Make sure at least one is unavailable
  const hasUnavailable = variants.some(v => v.available === false);
  if (!hasUnavailable && variants.length >= 3) {
    variants[variants.length - 1].available = false;
  }
  
  return variants.map((v, i) => ({
    id: `var-${product.id || 'x'}-${i}`,
    title: v.title || 'Default',
    price: parseFloat(v.price || '0'),
    available: v.available !== false,
  }));
}

function processProduct(product, storeDomain) {
  // Must have at least 2 images
  const allImages = (product.images || []).filter(img => img && img.src);
  if (allImages.length < 2) return null;
  
  // Must have a title
  if (!product.title || product.title.trim().length < 3) return null;
  
  // Categorize
  const category = categorizeProduct(product);
  if (!category) return null;
  
  // Description
  let description = stripHtml(product.body_html || '');
  if (description.length < 30) {
    description = `${product.title}. Premium quality baking and cake decorating tool designed for both home bakers and professionals. Crafted from food-grade materials for safe and reliable use.`;
  }
  description = truncateDescription(description, 600);
  
  // Remove any "30-day" mentions
  description = description.replace(/30[-\s]?day/gi, '7-day');
  
  // Price
  const basePrice = parseFloat(product.variants?.[0]?.price || '0');
  if (basePrice <= 0) return null;
  
  // Images - use original URLs, ensure high quality
  const images = allImages.map((img, i) => ({
    src: img.src,
    alt: `${product.title} - Image ${i + 1}`,
  }));
  
  const slug = slugify(product.title);
  
  return {
    id: `prod-${product.id || slug}`,
    slug,
    title: product.title.trim(),
    description,
    price: basePrice,
    compareAtPrice: parseFloat(product.variants?.[0]?.compare_at_price || '0') || undefined,
    category,
    images,
    variants: ensureVariants(product),
    vendor: product.vendor || storeDomain,
    tags: Array.isArray(product.tags) ? product.tags.slice(0, 8) : String(product.tags || '').split(',').map(t => t.trim()).filter(Boolean).slice(0, 8),
  };
}

// ============ FETCH ============
async function fetchStoreProducts(storeDomain) {
  const url = `https://${storeDomain}/products.json?limit=250`;
  console.log(`  Fetching: ${url}`);
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'application/json',
      },
      signal: AbortSignal.timeout(15000),
    });
    if (res.status === 429) {
      console.log(`  ⚠ Rate limited on ${storeDomain}, skipping`);
      return [];
    }
    if (!res.ok) {
      console.log(`  ✗ ${storeDomain} returned ${res.status}`);
      return [];
    }
    const data = await res.json();
    const products = data.products || [];
    console.log(`  ✓ ${storeDomain}: ${products.length} products found`);
    return products;
  } catch (e) {
    console.log(`  ✗ ${storeDomain}: ${e.message}`);
    return [];
  }
}

// ============ MAIN ============
async function main() {
  console.log('=== FrostingLab Product Fetcher ===\n');
  
  const allProducts = new Map(); // slug -> product (dedup)
  const productsByCategory = {};
  Object.keys(CATEGORY_KEYWORDS).forEach(c => productsByCategory[c] = []);
  
  for (const store of SHOPIFY_STORES) {
    const rawProducts = await fetchStoreProducts(store);
    for (const raw of rawProducts) {
      const processed = processProduct(raw, store);
      if (!processed) continue;
      if (allProducts.has(processed.slug)) continue;
      allProducts.set(processed.slug, processed);
      productsByCategory[processed.category].push(processed);
    }
    // Small delay
    await new Promise(r => setTimeout(r, 500));
  }
  
  console.log(`\n=== Results ===`);
  let total = 0;
  for (const [cat, products] of Object.entries(productsByCategory)) {
    console.log(`  ${cat}: ${products.length} products`);
    total += products.length;
  }
  console.log(`  Total: ${total} products`);
  
  // Trim each category to TARGET_PER_CATEGORY
  const finalProducts = [];
  for (const [cat, products] of Object.entries(productsByCategory)) {
    finalProducts.push(...products.slice(0, TARGET_PER_CATEGORY));
  }
  
  // Check for loss leader ($3.99-$6.99)
  let lossLeader = finalProducts.find(p => p.price >= LOSS_LEADER_PRICE_RANGE[0] && p.price <= LOSS_LEADER_PRICE_RANGE[1]);
  if (!lossLeader) {
    // Find cheapest product and adjust
    const cheapest = [...finalProducts].sort((a, b) => a.price - b.price)[0];
    if (cheapest) {
      cheapest.price = 4.99;
      cheapest.variants[0].price = 4.99;
      if (cheapest.variants[1]) cheapest.variants[1].price = 7.99;
      if (cheapest.variants[2]) cheapest.variants[2].price = 10.99;
      lossLeader = cheapest;
      console.log(`\n  Adjusted loss leader: ${cheapest.title} @ $4.99`);
    }
  } else {
    console.log(`\n  Found loss leader: ${lossLeader.title} @ $${lossLeader.price}`);
  }
  
  // Sort by category then by price
  finalProducts.sort((a, b) => {
    if (a.category !== b.category) return a.category.localeCompare(b.category);
    return a.price - b.price;
  });
  
  // Generate TypeScript
  let ts = `// AUTO-GENERATED by scripts/fetch-products.mjs\n`;
  ts += `// ${new Date().toISOString()}\n`;
  ts += `// Total products: ${finalProducts.length}\n\n`;
  ts += `import { Product } from '@/lib/types';\n\n`;
  ts += `export const products: Product[] = `;
  
  // Format as pretty JSON with 2-space indent
  const json = JSON.stringify(finalProducts, null, 2);
  ts += json + ';\n\n';
  
  // Also export by category
  ts += `export const productsByCategory: Record<string, Product[]> = {\n`;
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    const catProducts = finalProducts.filter(p => p.category === cat);
    ts += `  '${cat}': products.filter(p => p.category === '${cat}'),\n`;
  }
  ts += `};\n\n`;
  
  // Export featured products (pick 8 diverse ones)
  ts += `export const featuredProducts: Product[] = [\n`;
  const featured = [];
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    const catProducts = finalProducts.filter(p => p.category === cat);
    if (catProducts.length > 0) {
      featured.push(catProducts[Math.floor(catProducts.length / 2)]);
    }
    if (featured.length >= 8) break;
  }
  ts += featured.map(p => `  products.find(p => p.slug === '${p.slug}')!,`).join('\n');
  ts += `\n].filter(Boolean);\n`;
  
  const outputPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, ts);
  
  console.log(`\n✓ Written ${finalProducts.length} products to ${outputPath}`);
  
  // Summary
  console.log('\n=== Final Summary ===');
  for (const cat of Object.keys(CATEGORY_KEYWORDS)) {
    const count = finalProducts.filter(p => p.category === cat).length;
    console.log(`  ${cat}: ${count}`);
  }
  console.log(`  TOTAL: ${finalProducts.length}`);
  if (lossLeader) {
    console.log(`  Loss Leader: ${lossLeader.title} @ $${lossLeader.price}`);
  }
}

main().catch(e => {
  console.error('Fatal error:', e);
  process.exit(1);
});
