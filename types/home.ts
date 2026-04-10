/* eslint-disable @typescript-eslint/no-explicit-any */
// Banner
export interface Banner {
  _id: string;
  title: string;
  content: string;
  image: string;
  location: string;
  isActive: boolean;
  __v: number;
}

export interface Field {
  name: string;
  type: "dropdown" | string; // add more allowed types if needed
  default: string;
  optionalArray: string[];
  optionalMapOfArray?: Record<string, string[]>; // optional — present only in some fields
  secureInput: boolean;
  isOptional: boolean;
  hidden: boolean;
  dependsOn: string | null;
  required: boolean;
  colorMap: Record<string, string>; // key-value color mapping
  min: number | null;
  max: number | null;
  excludeFor: string[];
  relatedTo: string;
  searchable: boolean;
  filter: string[];
}

// Category
export interface Category {
  _id: string;
  name: string;
  desc: string;
  icon: string;
  banner: string;
  image: string;
  fields: Field[]; // You can replace with a specific type if known
  childIDs: string[];
  children: any[];
  createdAt: string;
  updatedAt: string;
  __v: number;
  bgColor: string;
  mobileImage: string;
}

// SubCategory
export interface SubCategory {
  _id: string;
  parentID: string;
  name: string;
  desc: string;
  icon: string | null;
  banner: string | null;
  image: string | null;
  fields: Field[];
  childIDs: string[];
  children: any[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

// SubCategory List
export interface SubCategoryList {
  category: string;
  subCategory: SubCategory[];
}

export interface Documents {
  name: string;
  url: string;
  value: string;
}
// Ad
export interface Ad {
  documents: Documents[];
  _id: string;
  title: string;
  description: string;
  price: number;
  stockQuantity: number;
  availability: "in-stock" | "out-of-stock" | string;
  images: string[];
  blurredImages: string[];
}

// Ads by Category
export interface AdsByCategory {
  category: string;
  featuredAds: Ad[];
  latestAds: Ad[];
}

// Deal (same structure as Ad, possibly from the same model)
export type Deal = Ad;

// Full API Response Type
export interface HomePageResponse {
  statusCode: number;
  timeStamp: string;
  data: {
    banner: Banner[];
    categoryList: Category[];
    subCategoryList: SubCategoryList[];
    adsByCategory: AdsByCategory[];
    deals: Deal[];
  };
}
