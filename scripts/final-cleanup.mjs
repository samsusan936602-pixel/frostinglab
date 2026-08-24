import fs from 'fs';
import path from 'path';

// Load current products
const existingPath = path.join(process.cwd(), 'lib', 'data', 'products.ts');
const content = fs.readFileSync(existingPath, 'utf-8');
const match = content.match(/export const products: Product\[\] = (\[[\s\S]*?\]);/);
let products = JSON.parse(match[1]);
console.log('Loaded:', products.length);

// Strict title-based filtering — title MUST contain category keyword
const TITLE_RULES = {
  'cake-turntables': ['turntable', 'rotating cake', 'revolving', 'cake spinner', 'lazy susan'],
  'bread-scoring': ['lame', 'scoring tool', 'bread slasher', 'grignette', 'bread lame', 'baker blade', 'dough scorer'],
  'icing-tools': ['spatula', 'scraper', 'offset', 'smoother', 'comb', 'palette knife', 'bench knife', 'icing knife', 'frosting knife', 'icing tool'],
  'measuring-tools': ['measuring', 'scale', 'thermometer', 'timer', 'digital scale', 'kitchen scale'],
  'piping-tools': ['piping', 'pastry bag', 'frosting bag', 'decorating bag', 'piping tip', 'piping nozzle', 'coupler', 'flower nail', 'piping bag', 'pastry tip', 'decorating tip', 'icing tip', 'piping set', 'cake pen'],
  'baking-molds': ['mold', 'mould', 'silicone', 'baking pan', 'cake pan', 'bundt', 'tart', 'muffin', 'cupcake', 'loaf', 'springform', 'baking dish', 'pan set', 'tin', 'pizza stone'],
  'cookie-cutters': ['cookie cutter', 'biscuit cutter', 'cookie stamp', 'plunger cutter', 'embosser', 'cookie mold', 'cutter set', 'cookie'],
  'cake-boxes': ['cake box', 'cake board', 'cake drum', 'cake dummy', 'cake support', 'dowel', 'cake tier', 'cardboard', 'cake round', 'cake carrier', 'sheet cake drum', 'cake pan board'],
};

const GLOBAL_BAD = ['watch','funko','iron man','spider-man','avengers','car wireless','inflatable','smart plug','socket','trash can','floor mat','bow and arrow','puzzle','montessori','toy','barista apron','vampire cloak','phantom mask','skull decoration','spider webbing','bloody hand','wall decals','hydrangea','jumbo bloom','wired flowers','party city','halloween','costume','decal','fidget','liquid smoke','knife block','doily','doilies','ribbon','paper lace'];

function titleMatches(title, category) {
  const t = title.toLowerCase();
  if (GLOBAL_BAD.some(kw => t.includes(kw))) return false;
  const rules = TITLE_RULES[category];
  if (!rules) return false;
  return rules.some(kw => t.includes(kw));
}

// Remove products where title doesn't match category
const before = {};
products.forEach(p => before[p.category] = (before[p.category] || 0) + 1);
console.log('Before:', JSON.stringify(before));

products = products.filter(p => titleMatches(p.title, p.category));

const after = {};
products.forEach(p => after[p.category] = (after[p.category] || 0) + 1);
console.log('After:', JSON.stringify(after));
console.log('Total:', products.length);

// Categories with < 4 products should be removed
const catsToRemove = [];
for (const [cat, count] of Object.entries(after)) {
  if (count < 4) {
    catsToRemove.push(cat);
    console.log(`Removing category: ${cat} (only ${count} products)`);
  }
}

if (catsToRemove.length > 0) {
  products = products.filter(p => !catsToRemove.includes(p.category));
  console.log('After removing weak categories:', products.length);
}

// Sort
products.sort((a, b) => { if (a.category !== b.category) return a.category.localeCompare(b.category); return a.price - b.price; });

// Loss leader check
let ll = products.find(p => p.price >= 3.99 && p.price <= 6.99);
if (!ll) {
  const cheapest = [...products].sort((a, b) => a.price - b.price)[0];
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

// Final categories
const finalCats = [...new Set(products.map(p => p.category))].sort();
console.log('Final categories:', finalCats);

// Write
let ts = '// AUTO-GENERATED\n// ' + new Date().toISOString() + '\n// Total: ' + products.length + '\n\nimport { Product } from \'@/lib/types\';\n\n';
ts += 'export const products: Product[] = ' + JSON.stringify(products, null, 2) + ';\n\n';
ts += 'export const productsByCategory: Record<string, Product[]> = {\n';
for (const cat of finalCats) ts += '  \'' + cat + '\': products.filter(p => p.category === \'' + cat + '\'),\n';
ts += '};\n\n';
ts += 'export const featuredProducts: Product[] = [\n';
const featured = [];
for (const cat of finalCats) {
  const cp = products.filter(p => p.category === cat);
  if (cp.length > 0) featured.push(cp[Math.floor(cp.length / 2)]);
  if (featured.length >= 8) break;
}
ts += featured.map(p => '  products.find(p => p.slug === \'' + p.slug + '\')!,').join('\n');
ts += '\n].filter(Boolean);\n';

fs.writeFileSync(existingPath, ts);
console.log('Written:', products.length, 'products');
console.log('Categories:', finalCats.join(', '));
for (const cat of finalCats) console.log('  ' + cat + ':', products.filter(p => p.category === cat).length);
