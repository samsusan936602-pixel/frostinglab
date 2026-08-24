# FrostingLab — 网站交接文档

## 一、项目概览

| 项目 | 内容 |
|---|---|
| 品牌名 | FrostingLab |
| 品类 | Baking & Cake Decorating Tools（烘焙装饰工具） |
| 域名 | 待绑定（frostinglab.com） |
| 技术栈 | Next.js 16.3.0 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand |
| 部署 | 静态导出 / Vercel / 自有服务器 |
| 语言 | 纯英文 |
| 构建命令 | `npx next build --webpack`（当前环境Turbopack不可用） |
| 启动命令 | `npx next dev --webpack -p 3003` |

---

## 二、设计系统

### 配色
| 角色 | 名称 | 色值 | CSS变量 |
|---|---|---|---|
| 主色 | Raspberry Berry | `#C2185B` | `--color-berry` |
| 主色暗 | Berry Dark | `#9A1247` | `--color-berry-dark` |
| 主色亮 | Berry Light | `#E91E63` | `--color-berry-light` |
| 辅色 | Warm Vanilla | `#FFF8E7` | `--color-vanilla` |
| 点缀 | Golden Butter | `#F9A825` | `--color-butter` |
| 点缀暗 | Butter Dark | `#E08F00` | `--color-butter-dark` |
| 深色 | Cocoa Dark | `#2D1B2E` | `--color-cocoa` |
| 深色亮 | Cocoa Light | `#4A3346` | `--color-cocoa-light` |
| 浅色 | Frost White | `#FDFBF7` | `--color-frost` |
| 灰色 | Stone Mist | `#6B6B6B` | `--color-stone` |
| 边框 | Border | `#E8E0D8` | `--color-border` |

### 字体
- 展示字体：`Fraunces`（serif，标题用）— `var(--font-fraunces)`
- 正文字体：`Manrope`（sans-serif，全文用）— `var(--font-manrope)`

### 动画
- Framer Motion：stagger入场、hover lift、scroll触发淡入、spring弹窗
- CSS keyframes：marquee、float、pulse-glow、fadeInUp、scaleIn、shimmer

---

## 三、项目结构

```
frostinglab/
├── app/
│   ├── layout.tsx                    # 根布局（字体、Header、Footer、CartDrawer、Toast、CookieBanner）
│   ├── page.tsx                      # 首页（8区段）
│   ├── globals.css                   # CSS变量 + keyframes + 工具类
│   ├── icon.svg                      # Favicon
│   ├── sitemap.ts                    # 自动生成sitemap
│   ├── shop/
│   │   ├── page.tsx                  # Shop列表页
│   │   └── [category]/page.tsx       # 分类页（generateStaticParams）
│   ├── product/
│   │   └── [slug]/
│   │       ├── page.tsx              # 产品详情（SSG + generateStaticParams）
│   │       └── ProductDetailClient.tsx  # 客户端组件（画廊、变体、购买）
│   ├── cart/page.tsx                 # 购物车页
│   ├── checkout/
│   │   ├── page.tsx                  # 结账三步表单
│   │   └── confirmation/page.tsx     # 订单确认页
│   ├── auth/
│   │   ├── login/page.tsx            # 登录页
│   │   └── register/page.tsx         # 注册页（密码匹配验证）
│   ├── about/page.tsx                # 品牌故事
│   ├── contact/page.tsx              # 联系我们
│   ├── faq/page.tsx                  # FAQ
│   └── policies/
│       ├── shipping/page.tsx         # Shipping Policy
│       ├── returns/page.tsx          # Returns Policy (7天)
│       ├── refund/page.tsx           # Refund Policy
│       ├── privacy/page.tsx          # Privacy Policy (CCPA)
│       ├── terms/page.tsx            # Terms of Service (JAMS仲裁)
│       ├── warranty/page.tsx         # Warranty Policy
│       ├── cookie/page.tsx           # Cookie Policy
│       ├── prop65/page.tsx           # Prop 65 Warning
│       └── accessibility/page.tsx    # Accessibility Statement
├── components/
│   ├── layout/
│   │   ├── Header.tsx                # sticky, User图标, 购物车图标, 移动端菜单
│   │   ├── Footer.tsx                # 政策链接 + 合规栏 + 支付图标（无社媒）
│   │   ├── CartDrawer.tsx            # 居中弹窗 + 免运费进度
│   │   ├── CookieBanner.tsx          # "Got it" 单按钮
│   │   └── Toast.tsx                 # Toast通知系统
│   ├── product/
│   │   └── ProductCard.tsx           # 等高布局 + quick-add + 图片zoom
│   ├── payment/
│   │   └── PaymentIcons.tsx          # 7个SVG支付图标
│   ├── animations/
│   │   └── FadeIn.tsx                # scroll触发淡入
│   └── ui/
│       └── Marquee.tsx               # 滚动marquee
├── config/
│   └── site.ts                       # 站点配置 + 6个分类定义 + navLinks + policyLinks
├── lib/
│   ├── types.ts                      # TypeScript类型定义
│   ├── utils.ts                      # 工具函数（formatPrice, cn等）
│   ├── store.ts                      # Zustand store（cart + toast）
│   ├── api.ts                        # API接口预留（auth/checkout/newsletter/contact）
│   └── data/
│       └── products.ts               # 72个产品数据（AUTO-GENERATED）
├── public/
│   ├── robots.txt
│   └── (SVG icons from create-next-app)
├── scripts/
│   ├── audit.mjs                     # 18项合规审计脚本
│   ├── fetch-products.mjs            # 初始产品抓取
│   ├── master-fetch.mjs              # 主抓取脚本
│   └── (其他抓取/清洗脚本)
├── next.config.ts                    # images.remotePatterns配置
├── tsconfig.json
├── package.json
└── HANDOFF.md                        # 本文档
```

---

## 四、产品数据

### 统计
| 分类 | 数量 |
|---|---|
| piping-tools | 12 |
| baking-molds | 12 |
| cookie-cutters | 12 |
| icing-tools | 12 |
| measuring-tools | 12 |
| cake-boxes | 12 |
| **总计** | **72** |

### 引流款
- Ann Clark Unicorn Cookie Cutter 3" — $3.99

### 数据源
- Shopify独立站 products.json API
- 来源店：globalsugarart.com, candylandcrafts.com, jbprince.com, shopbakers.com, kitchenkapers.com, bakersauthority.com, cheapcookiecutters.com, bakeartstencils.com, magnoliabakery.com, milkbarstore.com
- 所有图片来自 cdn.shopify.com CDN

### 产品数据结构
```typescript
interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;       // 2-3段完整句子，无截断
  price: number;
  compareAtPrice?: number;
  category: string;          // 6个分类之一
  images: ProductImage[];    // ≥2张，来自同一产品
  variants: ProductVariant[];// 3个，部分unavailable
  vendor: string;
  tags: string[];
}
```

### 已删除的分类
- `cake-turntables` — Shopify数据源中无足够高相关产品
- `bread-scoring` — 同上

---

## 五、合规政策

### 9个政策页

| 政策页 | 关键内容 |
|---|---|
| Shipping Policy | 运费表、处理1-2天、运输3-7天 |
| Returns Policy | **7天退货**（非30天）、非退货品清单 |
| Refund Policy | 退款流程、3-5工作日到账 |
| Privacy Policy | CCPA合规、Do Not Sell权利 |
| Terms of Service | JAMS仲裁、集体诉讼豁免、特拉华法 |
| Warranty Policy | 电子1年/非电子90天 |
| Cookie Policy | Cookie类型表、第三方Cookie |
| Prop 65 Warning | WARNING、化学品清单 |
| Accessibility Statement | WCAG 2.1 AA承诺 |

### Footer合规栏
- Do Not Sell My Info
- Prop 65 Warning
- Cookie Policy
- Accessibility

### 占位信息（部署前替换）
- 公司名：`FrostingLab LLC`
- 地址：`1234 Bakery Lane, Wilmington, DE 19801`
- 邮箱：`support@frostinglab.com`
- 电话：`[Placeholder — Deploy before use]`

---

## 六、功能清单

### 已实现
- [x] 首页8区段（Hero → 信任栏 → 分类瓷砖 → 精选产品 → 内容指南 → 品牌证明 → 品牌故事 → 订阅）
- [x] Shop页 + 6个分类页（Suspense懒加载）
- [x] 72个产品详情页（generateStaticParams SSG）
- [x] 产品详情：画廊 + 描述区 + 规格区 + 购买区（分离布局）
- [x] 购物车（Zustand + persist + 免运费门槛）
- [x] CartDrawer居中弹窗
- [x] 结账三步表单（联系→地址→审核）+ 订单确认页
- [x] 结账后清空购物车
- [x] 登录/注册页（密码匹配验证）
- [x] Header User图标链接到登录页
- [x] Toast通知系统
- [x] CookieBanner（"Got it"单按钮）
- [x] 9个政策页
- [x] About/Contact/FAQ页
- [x] sitemap.ts + robots.txt
- [x] SVG支付图标（Visa/Mastercard/AmEx/PayPal/ApplePay/GooglePay/Discover）
- [x] Framer Motion动画
- [x] 响应式设计

### API接口预留（lib/api.ts）
- `authLogin(email, password)` — POST /api/auth/login
- `authRegister(name, email, password)` — POST /api/auth/register
- `createCheckoutSession(cart)` — POST /api/checkout
- `subscribeNewsletter(email)` — POST /api/newsletter/subscribe
- `contactSupport(name, email, message)` — POST /api/contact

### 死规定（全站通用）
1. **$3.99-$6.99 引流款商品** — 每个网站都要有一个
2. **无社媒按钮** — Footer/Header/About零社媒
3. **7天退货** — 不是30天
4. **支付方式用SVG图标** — 不写文字

---

## 七、构建与部署

### 构建
```bash
cd frostinglab
npx next build --webpack
```

### 开发
```bash
npx next dev --webpack -p 3003
```

### 注意事项
- 当前环境Turbopack不可用（Application Control policy阻止native bindings），必须用 `--webpack`
- Node.js v24.16.0
- Next.js v16.3.0
- Tailwind CSS v4（使用 `@import "tailwindcss"` 和 `@theme inline`）

### 部署前替换
- [ ] 公司注册名和地址
- [ ] 支付网关API密钥
- [ ] 邮件服务配置（SMTP）
- [ ] Google Analytics ID
- [ ] Facebook Pixel ID
- [ ] 域名DNS指向
- [ ] SSL证书
- [ ] 客服电话和邮箱
- [ ] 社交媒体账号链接（如需要）

---

## 八、审计脚本

运行审计：
```bash
node scripts/audit.mjs
```

检查18项：
1. 分类一致（config = products）
2. 每产品≥2张图片
3. 每产品3个变体
4. 描述无截断
5. 无"30-day"文字
6. 无demo/development文字
7. 支付SVG图标
8. Footer合规链接
9. 9个政策页存在
10. 退货7天
11. 保修电子1年/非电子90天
12. JAMS仲裁+集体诉讼豁免+特拉华法
13. CCPA合规
14. Prop 65警告
15. Accessibility Statement
16. sitemap.ts + robots.txt
17. next.config remotePatterns
18. 无社媒按钮

---

## 九、已知限制

1. **产品数据**：从Shopify products.json抓取，图片依赖cdn.shopify.com。如果源店删除产品，图片将失效。
2. **API**：全部为前端mock，需对接真实后端。
3. **搜索**：Header搜索图标无功能，需实现搜索逻辑。
4. **用户认证**：登录/注册表单存在但API返回失败，需对接后端。
5. **支付**：结账流程模拟，无真实支付处理。
6. **构建环境**：需webpack模式构建，Turbopack被Application Control policy阻止。
