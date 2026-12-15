import rawProducts from './products.json';
import type { Product, RawProduct } from '../types/product';
import { webpImage } from '../config/images';

export const PRODUCTS: Product[] = (rawProducts as RawProduct[]).map(item => ({
  ...item,
  image: webpImage(item.image),
  discountPercent:
    item.mrp > item.price
      ? Math.round(((item.mrp - item.price) / item.mrp) * 100)
      : 0,
}));

export function getProductBySlugOrId(identifier: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === identifier || p.id === identifier);
}
