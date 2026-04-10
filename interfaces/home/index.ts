import { AD } from "../ad";
import { Banner } from "../banner";
import { ParentCategory, SubCategory } from "../category";

/* eslint-disable @typescript-eslint/no-explicit-any */

export interface SubCategoryList {
  category: string;
  subCategory: SubCategory[];
}

export interface DealTypes {
  FLASH_SALES: string;
  DAILY_DISCOUNTS: string;
  LIMITED_TIME_OFFERS: string;
  BUNDLE_OFFERS: string;
  SEASONAL_SPECIALS: string;
  BOGO_DEALS: string;
  CLEARANCE_ITEMS: string;
  OPEN_BOX_DEALS: string;
  MEMBERSHIP_EXCLUSIVES: string;
}

export interface HomeData {
  banner: Banner[];
  categoryList: ParentCategory[];
  subCategoryList: SubCategoryList[] | undefined;
  adsByCategory: { category: string; featuredAds: AD[]; latestAds: AD[] }[];
  featuredAds: AD[];
  deals: AD[];
  latest: AD[];
  dealTypes: DealTypes;
}

export interface HomeResponse {
  statusCode: number;
  timestamp: string;
  data: HomeData;
}
