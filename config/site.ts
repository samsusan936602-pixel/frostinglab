import { Category } from "@/lib/types";

export const siteConfig = {
  name: "FrostingLab",
  shortName: "FrostingLab",
  url: "https://shunvorlixinc.com",
  description:
    "Premium baking and cake decorating tools for home bakers and professionals. Piping tools, cake turntables, molds, cookie cutters and more.",
  company: {
    name: "SHUN VORLIX INC",
    address: "224 S 200 W STE 400, SALT LAKE CITY, UT 84101",
    contactPerson: "SHUNTIAN NING",
    designation: "MM",
    registrationNumber: "14743310-0142",
    ein: "43-2124126",
    entityType: "Domestic Business Corporation",
    registeredDate: "September 29, 2026",
  },
  shipping: {
    freeThreshold: 50,
    flatRate: 5.99,
    processingDays: "1-2 business days",
    shippingDays: "3-7 business days",
  },
  returns: {
    windowDays: 7,
    restockingFee: 0,
  },
  warranty: {
    electronics: "1 year",
    nonElectronics: "90 days",
  },
};

export const categories: Category[] = [
  {
    slug: "piping-tools",
    name: "Piping Tools",
    shortName: "Piping",
    description:
      "Professional piping tips, bags, and couplers for creating stunning cake decorations and buttercream designs.",
    icon: "Sparkles",
  },
  {
    slug: "baking-molds",
    name: "Baking Molds",
    shortName: "Molds",
    description:
      "Premium silicone and metal baking molds for cakes, cupcakes, bundts, and more. Non-stick and durable.",
    icon: "LayoutGrid",
  },
  {
    slug: "cookie-cutters",
    name: "Cookie Cutters",
    shortName: "Cutters",
    description:
      "Precision cookie cutters and stamps for professional results. Available in dozens of shapes and sizes.",
    icon: "Cookie",
  },
  {
    slug: "icing-tools",
    name: "Icing Tools",
    shortName: "Icing",
    description:
      "Offset spatulas, bench scrapers, and icing combs for smooth finishes and textured designs.",
    icon: "Brush",
  },
  {
    slug: "measuring-tools",
    name: "Measuring Tools",
    shortName: "Measuring",
    description:
      "Digital scales, measuring cups, spoons, and thermometers for precise baking every time.",
    icon: "Ruler",
  },
  {
    slug: "cake-boxes",
    name: "Cake Boxes & Support",
    shortName: "Boxes",
    description:
      "Sturdy cake boxes, boards, drums, and support dowels for safe transport and tiered cake construction.",
    icon: "Package",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  ...categories.map((c) => ({ href: `/shop/${c.slug}`, label: c.shortName })),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const policyLinks = [
  { href: "/policies/shipping", label: "Shipping Policy" },
  { href: "/policies/returns", label: "Returns Policy" },
  { href: "/policies/refund", label: "Refund Policy" },
  { href: "/policies/privacy", label: "Privacy Policy" },
  { href: "/policies/terms", label: "Terms of Service" },
  { href: "/policies/warranty", label: "Warranty Policy" },
  { href: "/policies/cookie", label: "Cookie Policy" },
  { href: "/policies/prop65", label: "Prop 65 Warning" },
  { href: "/policies/accessibility", label: "Accessibility" },
];
