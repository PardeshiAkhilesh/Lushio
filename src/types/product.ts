export type ProductCategory = "Sprays" | "Fertilisers" | "Soil and Compost" | "Care Kits";

export interface UniversePalette {
  dark: string;
  mid: string;
  light: string;
  accent: string;
  textOnDark: string;
  textOnLight: string;
  bgGradient: string;
}

export interface ProductOption {
  label: string;
  value: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
}

export interface BundleAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface IngredientLayer {
  id: string;
  src: string;
  name: string;
  layer: "foreground" | "middle" | "background";
  scale: number;
  blur: number; // in pixels
  opacity: number;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
    rotate: number;
  };
  parallaxSpeed: number;
  floatDuration: number;
}

export interface ProductUniverse {
  index: number;
  id: string; // '01', '02', etc.
  slug: string;
  name: string;
  editorialTitle: string;
  category: ProductCategory;
  palette: UniversePalette;
  badge: string;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  editorialHeadline: string;
  editorialDetails: string[];
  options: ProductOption[];
  bundleAddOns: BundleAddOn[];
  image: string;
  isSuppliedBottle: boolean;
  assetType: "supplied_cutout" | "derived_placeholder";
  netQuantity: string;
  labelCopy: {
    tagline: string;
    badges: string[];
    netQty: string;
  };
  ingredients: IngredientLayer[];
}
