export interface NutritionalInfo {
  servingSize: string;
  energyKcal: number;
  proteinG: number;
  carbsG: number;
  totalSugarsG: number;
  addedSugarsG: number;
  dietaryFibreG: number;
  totalFatG: number;
  saturatedFatG: number;
  monounsaturatedFatG?: number;
  polyunsaturatedFatG?: number;
  transFatG: number;
  cholesterolMg: number;
  sodiumMg: number;
  calciumMg?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  mrp: number; // in INR
  netQty: string;
  category: string;
  fssaiNumber: string;
  marketingFssai: string;
  manufacturer: string;
  marketingBy: string;
  customerCare: string;
  ingredients: string[];
  rawIngredientsText: string;
  allergens: string[];
  highlights: string[];
  preparation?: string[];
  nutrition: NutritionalInfo;
  nutritionPerServing?: Partial<NutritionalInfo>;
  primaryImage: string;
  galleryImages: string[];
  videoUrl?: string;
  videoFocusClass?: string;
  inStock: boolean;
  featured: boolean;
  rating: number;
  reviewCount: number;
}
