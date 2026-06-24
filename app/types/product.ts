export type ProductCategory = 'pickle' | 'ready-to-eat' | 'spices' | 'gifts';
export type ProductSubcategory = 'veg' | 'non-veg' | 'snacks' | 'meals' | 'mixed';
export type SpiceLevel = 'mild' | 'medium' | 'hot' | 'medium-hot';

export interface NutritionalInfo {
  calories: number;
  protein: string;
  fat: string;
  carbs: string;
  fiber?: string;
  sodium?: string;
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  category: ProductCategory;
  subcategory?: ProductSubcategory;
  price: number;
  originalPrice?: number;
  unitPrice?: number;
  unit?: string;
  currency?: string;
  image: string;
  gallery?: string[];
  description: string;
  shortDescription?: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  stockCount?: number;
  weight?: string;
  shelfLife?: string;
  preparationTime?: string;
  preparationMethod?: string;
  ingredients?: string[];
  spiceLevel?: SpiceLevel;
  isBestseller?: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  nutritionalInfo?: NutritionalInfo;
  seoTitle?: string;
  seoDescription?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem extends Product {
  quantity: number;
  addedAt?: string;
}

export interface ProductFilter {
  category?: ProductCategory | null;
  subcategory?: ProductSubcategory | null;
  minPrice?: number;
  maxPrice?: number;
  spiceLevel?: SpiceLevel | null;
  searchQuery?: string;
  sortBy?: 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest' | 'bestseller';
  inStockOnly?: boolean;
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isHydrated: boolean;
}

export type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number } }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'HYDRATE'; payload: CartState }
  | { type: 'REPLACE_CART'; payload: { items: CartItem[] } };