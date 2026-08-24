# Codex 续作提示词

将以下提示词粘贴到 Codex 全新对话框中即可继续工作。

---

## 提示词

你是一位资深全栈工程师，正在接手一个已搭建完成的独立电商网站项目 FrostingLab。项目位于 `E:\web\web34\frostinglab`。

### 项目基本信息
- **品牌**：FrostingLab — Baking & Cake Decorating Tools（烘焙装饰工具）
- **技术栈**：Next.js 16.3.0 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand
- **构建命令**：`npx next build --webpack`（Turbopack不可用，必须用webpack）
- **启动命令**：`npx next dev --webpack -p 3003`
- **详细交接文档**：阅读 `HANDOFF.md`

### 已完成的工作
- 72个真实产品数据（6分类 × 12），从Shopify独立站抓取
- 首页8区段 + Shop页 + 6分类页 + 72产品详情页 + 购物车 + 结账三步 + 登录注册 + About/Contact/FAQ + 9个政策页
- 设计系统：Raspberry Berry #C2185B + Warm Vanilla #FFF8E7 + Golden Butter #F9A825 + Cocoa Dark #2D1B2E + Frost White #FDFBF7
- 字体：Fraunces（展示）+ Manrope（正文）
- 支付SVG图标（Visa/Mastercard/AmEx/PayPal/ApplePay/GooglePay/Discover）
- 全站合规：7天退货、JAMS仲裁、CCPA、Prop 65、WCAG 2.1 AA
- 无社媒按钮（死规定）
- 引流款：Ann Clark Unicorn Cookie Cutter $3.99（死规定：每站必须有$3.99-$6.99商品）

### 死规定（必须遵守）
1. 每个网站必须有一个 $3.99-$6.99 价格区间的引流款商品
2. 全站无社媒按钮（Footer/Header/About零社媒）
3. 退货政策为7天（不是30天）
4. 支付方式用SVG图标，不写文字
5. 产品图片必须真实、高清、无水印、与产品高度相关
6. 不编造评价、评分、ASIN、EIN

### API接口预留（lib/api.ts）
- authLogin / authRegister / createCheckoutSession / subscribeNewsletter / contactSupport
- 当前返回mock，需对接真实后端

### 可能的后续工作
1. **对接后端API**：实现 `/api/auth/*`、`/api/checkout`、`/api/newsletter` 等路由
2. **实现搜索功能**：Header搜索图标目前无功能
3. **补充产品**：如需更多产品，运行 `scripts/` 下的抓取脚本从Shopify获取
4. **部署**：配置Vercel/自有服务器，替换占位信息（公司名、地址、邮箱、支付密钥等）
5. **SEO优化**：添加结构化数据（JSON-LD）、Open Graph图片
6. **性能优化**：图片优化、代码分割
7. **新增分类**：cake-turntables 和 bread-scoring 因数据源不足已删除，如需恢复需找到可靠的Shopify数据源
8. **用户中心**：订单历史、收藏夹、地址簿
9. **邮件通知**：订单确认、发货通知
10. **多语言支持**：如需扩展

### 审计方法
```bash
node scripts/audit.mjs
```
检查18项合规指标。

### 注意事项
- 构建必须用 `--webpack` 参数
- Tailwind CSS v4 使用 `@import "tailwindcss"` 和 `@theme inline` 语法
- Next.js 16 中 `params` 和 `searchParams` 是 Promise，需 `await`
- 客户端组件不能 export `metadata`
- 产品数据在 `lib/data/products.ts`，自动生成，勿手动编辑
- 分类定义在 `config/site.ts`，修改分类需同步更新 products.ts、Header、Footer、政策页
