export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  images: ProductImage[];
  variants: ProductVariant[];
  vendor: string;
  tags: string[];
}

export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
}

export interface CartItem {
  product: Product;
  variantId: string;
  quantity: number;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}
