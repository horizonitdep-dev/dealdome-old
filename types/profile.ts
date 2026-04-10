export interface ProfileApiResponse {
  statusCode: number;
  timestamp: string;
  data: {
    user: User;
    adsCount: number;
    activeAdsCount: number;
    activeSubscription: Subscription[];
    expiredSubscription: Subscription[];
  };
}

export interface User {
  _id: string;
  name: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  countryCode: string;
  email: string;
  age: number;
  status: string;
  role: Role;
  documents: { name: string; url: string; value: string }[]; // You can type this if you know the structure
  createdAt: string;
  updatedAt: string;
  __v: number;
  resetPasswordExpires: string;
  resetPasswordToken: string;
  image: string;
  isSeller: boolean;
  deviceKey: string;
}

export interface Role {
  _id: string;
  name: string;
  permissions: {
    [key: string]: string;
  };
  updatedAt: string;
}

export interface Subscription {
  _id: string;
  userID: string;
  isActive: boolean;
  paymentId: string;
  plan: Plan;
  startDate: string;
  endDate: string;
  status: string;
  addsAvailable: number;
  adsUsed: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Plan {
  _id: string;
  plan: string;
  description: string;
  price: number;
  discount: number;
  discountedPrice: number;
  validation: number;
  validationPeriod: "DAY" | "WEEK" | "MONTH" | "YEAR";
  isActive: boolean;
  categories: string[];
  location: string;
  addsAvailable: number;
  features: string[];
  type: string;
  createdAt: string;
  updatedAt: string;
}
