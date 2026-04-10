/* eslint-disable @typescript-eslint/no-explicit-any */
export type AdStatus = "live" | "drafted" | "rejected" | "pending" | "created";

export interface Ad {
  id: string;
  title: string;
  description: string;
  image?: string | string[];
  status: AdStatus;
  createdAt: Date;
}

type AdSearchType = {
  adCount: number;
  name: string;
  category: string;
};

export interface GetAdResponseType {
  statusCode: number;
  timestamp: string;
  data: AdSearchType[];
}

//Fetch Ads using /ad api with Search and category query

export type LiveAD = {
  _id: string;
  title: string;
  description: string;
  price: number;
  stockQuantity: number;
  availability: string;
  images: string[];
  tags: string[];
  category: {
    parentID: string;
    name: string;
    desc: string;
    icon: string | null;
    banner: string | null;
    image: string | null;
    children: any[]; // Adjust this type if children have a specific structure
    fields: Array<{
      name: string;
      type: string;
      default: string;
      optionalArray: string[];
      secureInput: boolean;
      isOptional: boolean;
      hidden: boolean;
      dependsOn: string;
      required: boolean;
      min: number;
      max: number;
    }>;
    childIDs: string[];
    _id: string;
    createdAt: string;
    updatedAt: string;
  };
  brand: {
    name: string;
    description: string;
    logo: string;
    isActive: boolean;
    categoryId: string;
    _id: string;
  };
  owner: {
    firstName: string;
    lastName: string;
    phoneNo: string;
    countryCode: string;
    email: string;
    age: number;
    status: string;
    hashedPassword: string;
    phoneVerified: boolean;
    role: {
      name: string;
      permissions: {
        none: string;
      };
      _id: string;
      updatedAt: string;
    };
    _id: string;
    createdAt: string;
    image?: string;
    updatedAt: string;
  };
  extraFields: Record<string, any>; // Dynamic key-value pairs
  featuredStatus: string;
  isFeatured: boolean;
  status: string;
  connectionTypes: string[];
  topChoice: boolean;
  deal: boolean;
  location: {
    country: string;
    state: string;
    city: string;
    area: string;
  };
  relatedCategories: string[];
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type GetLiveAdsResponse = {
  statusCode: number;
  timestamp: string;
  data: {
    adds: LiveAD[];
    total: number;
  };
};
