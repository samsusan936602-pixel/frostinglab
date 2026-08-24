import fs from 'fs';

console.log('=== COMPREHENSIVE AUDIT ===\n');

// 1. Products
const c = fs.readFileSync('lib/data/products.ts', 'utf8');
const m = c.match(/export const products.*?= (\[[\s\S]*?\]);/);
const p = JSON.parse(m[1]);
const cats = {};
p.forEach(x => { cats[x.category] = (cats[x.category] || 0) + 1; });
console.log('1. PRODUCTS');
console.log('   Total:', p.length);
Object.entries(cats).forEach(([k, v]) => console.log('   ' + k + ': ' + v));
const ll = p.find(x => x.price >= 3.99 && x.price <= 6.99);
console.log('   Loss leader:', ll ? ll.title + ' $' + ll.price : 'NONE');
console.log('   <2 images:', p.filter(x => x.images.length < 2).length);
console.log('   <3 variants:', p.filter(x => x.variants.length < 3).length);
console.log('   30-day text:', p.filter(x => /30[-\s]?day/i.test(x.description)).length);
console.log('   Short desc:', p.filter(x => x.description.length < 30).length);

// 2. Config categories match product categories
const sc = fs.readFileSync('config/site.ts', 'utf8');
const configCats = [...sc.matchAll(/slug:\s*"([a-z-]+)"/g)].map(s => s[1]);
const productCats = Object.keys(cats).sort();
console.log('\n2. CATEGORIES');
console.log('   Config:', configCats.join(', '));
console.log('   Products:', productCats.join(', '));
console.log('   Match:', JSON.stringify(configCats.sort()) === JSON.stringify(productCats));

// 3. Footer
const f = fs.readFileSync('components/layout/Footer.tsx', 'utf8');
console.log('\n3. FOOTER');
console.log('   Do Not Sell:', f.includes('Do Not Sell'));
console.log('   Prop 65:', f.includes('Prop 65'));
console.log('   Cookie Policy:', f.includes('Cookie Policy'));
console.log('   Accessibility:', f.includes('Accessibility'));
console.log('   No social:', !f.includes('Instagram') && !f.includes('Facebook') && !f.includes('TikTok') && !f.includes('Pinterest') && !f.includes('Twitter'));

// 4. Payment icons
const pi = fs.readFileSync('components/payment/PaymentIcons.tsx', 'utf8');
console.log('\n4. PAYMENT');
console.log('   SVG icons:', pi.includes('<svg'));
console.log('   No text labels:', !pi.includes('>Visa<') && !pi.includes('>PayPal<'));

// 5. Policy pages
const policies = ['shipping', 'returns', 'refund', 'privacy', 'terms', 'warranty', 'cookie', 'prop65', 'accessibility'];
console.log('\n5. POLICIES');
policies.forEach(pn => {
  const exists = fs.existsSync('app/policies/' + pn + '/page.tsx');
  console.log('   ' + pn + ':', exists ? 'OK' : 'MISSING');
});

// 6. Returns 7-day
const rp = fs.readFileSync('app/policies/returns/page.tsx', 'utf8');
console.log('\n6. RETURNS');
console.log('   7-day:', rp.includes('7-day') || rp.includes('7 days') || rp.includes('7 Day'));
console.log('   No 30-day:', !rp.includes('30-day') && !rp.includes('30 day'));

// 7. Terms JAMS
const tp = fs.readFileSync('app/policies/terms/page.tsx', 'utf8');
console.log('\n7. TERMS');
console.log('   JAMS:', tp.includes('JAMS'));
console.log('   Class action waiver:', tp.includes('Class Action Waiver') || tp.includes('class action'));
console.log('   Delaware:', tp.includes('Delaware'));

// 8. Privacy CCPA
const pp = fs.readFileSync('app/policies/privacy/page.tsx', 'utf8');
console.log('\n8. PRIVACY');
console.log('   CCPA:', pp.includes('CCPA') || pp.includes('California Consumer Privacy'));

// 9. Prop65
const p65 = fs.readFileSync('app/policies/prop65/page.tsx', 'utf8');
console.log('\n9. PROP 65');
console.log('   Exists:', p65.length > 100);
console.log('   Warning text:', p65.includes('WARNING') || p65.includes('Warning'));

// 10. sitemap & robots
console.log('\n10. SEO');
console.log('   sitemap.ts:', fs.existsSync('app/sitemap.ts'));
console.log('   robots.txt:', fs.existsSync('public/robots.txt'));

// 11. next.config
const nc = fs.readFileSync('next.config.ts', 'utf8');
console.log('\n11. NEXT CONFIG');
console.log('   remotePatterns:', nc.includes('remotePatterns'));
console.log('   cdn.shopify.com:', nc.includes('cdn.shopify.com'));

// 12. No demo/development text
let demoFound = false;
const checkFiles = ['app/checkout/page.tsx', 'app/auth/login/page.tsx', 'app/auth/register/page.tsx'];
for (const cf of checkFiles) {
  const content = fs.readFileSync(cf, 'utf8');
  if (content.includes('demo') || content.includes('development') || content.includes('preview') || content.includes('placeholder')) {
    // "placeholder" is OK in comments, not in visible text
    if (content.includes('demo') || content.includes('development') || content.includes('preview')) {
      console.log('   DEMO TEXT in', cf);
      demoFound = true;
    }
  }
}
console.log('\n12. NO DEMO TEXT:', !demoFound);

console.log('\n=== AUDIT COMPLETE ===');
