export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

export function calculateDiscount(original: number, current: number): number {
  if (original <= 0 || current >= original) return 0;
  return Math.round(((original - current) / original) * 100);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .substring(0, 80);
}

export function getFirstAvailableVariant(product: {
  variants: { id: string; available: boolean }[];
}): string | null {
  const available = product.variants.find((v) => v.available);
  return available ? available.id : product.variants[0]?.id ?? null;
}

export function getVariantPrice(
  product: { price: number; variants: { id: string; price: number }[] },
  variantId: string
): number {
  const variant = product.variants.find((v) => v.id === variantId);
  return variant ? variant.price : product.price;
}
