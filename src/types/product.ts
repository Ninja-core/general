export type PrimaryCategory =
  | 'Attar & Itr'
  | 'Dhoop & Agarbatti'
  | 'Flowers & Malas'
  | 'Dargah Essentials'
  | 'Mandir Essentials';

export type NavCategory =
  | 'All'
  | 'Shop Special'
  | PrimaryCategory
  | 'Pooja Kits'
  | 'Festival Specials'
  | 'Gift Sets';

export type FaithTradition = 'Mandir' | 'Dargah' | 'Both';

export interface ProductVariant {
  label: string;
  price: number;
  mrp: number;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
}

export interface RawProduct {
  id: string;
  slug: string;
  name: string;
  category: PrimaryCategory;
  subCategory: string;
  faith: FaithTradition;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  badge?: 'New' | 'Best Seller' | 'Combo';
  sizes: string[];
  variants?: ProductVariant[];
  shortDescription: string;
  description: string;
  image: string;
  alt: string;
  stock: number;
  tags: string[];
  codAvailable?: boolean;
  isSpecial?: boolean;
  isPoojaKit?: boolean;
  isFestivalSpecial?: boolean;
  isGiftSet?: boolean;
}

export interface Product extends RawProduct {
  discountPercent: number;
}

export interface CategoryInfo {
  id: string;
  slug: string;
  name: Exclude<NavCategory, 'All'>;
  shortName: string;
  description: string;
  image: string;
  alt: string;
  subCategories: string[];
}
