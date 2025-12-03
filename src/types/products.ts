type Category =
  | "makeup"
  | "skin"
  | "hair"
  | "fragrance"
  | "bath-body"
  | "tools";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  mrp?: number;
  rating?: number;

  category: Category;
  subCategory?: string;
  imageUrl: string;
  images?: string[];
  description: string;
  details?: string[];

  shades?: string[];
  size?: string;

  tags?: string[];
}

export type { Category,
    Product
 };
