export type ProductCategory = 
  | 'flowers-plants' 
  | 'pots-planters' 
  | 'soil-gardening' 
  | 'starter-kits';

export type PlantEnvironment = 
  | 'indoor' 
  | 'outdoor' 
  | 'both';

export type SpacePlacement = 
  | 'living-room' 
  | 'balcony' 
  | 'bedroom' 
  | 'desk-tabletop' 
  | 'terrace-outdoor';

export type LightRequirement = 
  | 'full-sun' 
  | 'bright-indirect' 
  | 'low-light' 
  | 'partial-shade';

export type WaterRequirement = 
  | 'daily' 
  | 'moderate' 
  | 'weekly' 
  | 'low';

export type CareDifficulty = 
  | 'easy' 
  | 'moderate' 
  | 'collector';

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  botanicalName?: string;
  category: ProductCategory;
  subCategory: string;
  tagline: string;
  description: string;
  image: string; // Relative local asset path e.g. "/assets/images/plants/bougainvillea.jpg"
  altImages?: string[];
  priceLabel: string; // e.g. "₹299", "Starting ₹450", "Price on Request"
  inStock: boolean;
  featured?: boolean;
  
  // Lifestyle & Care Attributes
  environment?: PlantEnvironment;
  space: SpacePlacement[];
  light?: LightRequirement;
  water?: WaterRequirement;
  difficulty?: CareDifficulty;
  petFriendly?: boolean;
  vastuApproved?: boolean;
  airPurifier?: boolean;
  fragrant?: boolean;

  // Material / Dimensions for pots & gardening
  material?: string;
  dimensions?: string;
  potPairingAdvice?: string;
  packageSize?: string;

  // Care instructions
  careGuide?: {
    sunlight: string;
    watering: string;
    soilAndFertilizer: string;
    proTip: string;
  };
}

export interface InquiryBasketItem {
  product: Product;
  quantity: number;
  note?: string;
}
