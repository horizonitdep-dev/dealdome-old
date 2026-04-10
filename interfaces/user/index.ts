/* eslint-disable @typescript-eslint/no-explicit-any */
import { Subscription } from "../subscription";

export interface UserProfileResponse {
  statusCode: number;
  timestamp: string;
  data: UserProfileData;
}

export interface UserProfileData {
  user: User;
  adsCount: number;
  defaultFreeAddCount: number;
  usedFreeAddCount: number;
  remainingFreeAddCount: number;
  defaultVehicleAdsCount: number;
  vehicleAdsCount: number;
  remainingVehicleAdsCount: number;
  activeVehicleAdsCount: number;
  defaultRealEstateAdsCount: number;
  realEstateAdsCount: number;
  remainingRealEstateAdsCount: number;
  activeRealEstateAdsCount: number;
  totalActiveAdsCount: number;
  activeSubscription: Subscription[];
  expiredSubscription: Subscription[];
  adsCountWithCategory: any[]; // define type if known
}

export interface User {
  documents: any[]; // define type if available
  _id: string;
  name: string;
  firstName?: string;
  lastName?: string;
  phoneNo: string;
  email: string;
  age: number;
  status: string;
  image?: string;
  isVerified: boolean;
  role: Role;
  createdAt: string;
  updatedAt: string;
  countryCode: string;
  __v: number;
  emailVerified: boolean;
  phoneVerified: boolean;
  isSeller: boolean;
  deviceKey: string | null;
  blockedReason: BlockedReason[];
  loggedIn: boolean;
}

export interface Role {
  name: string;
  permissions: Permissions;
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Permissions {
  canEdit: boolean;
  canView: boolean;
  canDelete: boolean;
  dashboard: boolean;
  ads: boolean;
  categories: boolean;
  admin_chat: boolean;
  users: boolean;
  ad_management: boolean;
  locations: boolean;
  banners: boolean;
  add_sequence: boolean;
  plans: boolean;
  faq_management: boolean;
  roles: boolean;
  assign_roles: boolean;
  security: boolean;
  reports: boolean;
  seo: boolean;
  promotions: boolean;
  [key: string]: boolean;
}

export interface BlockedReason {
  blockedBy: string;
  blockedByName: string;
  blockedAt: string;
  reason: string;
  blocking: boolean;
}

export interface UpdateUserPayload {
  image?: string; // assuming image is a URL or base64 string
  email: string;
  name: string;
  phoneNo: string;
  status: string; // e.g. "CREATED"
}
