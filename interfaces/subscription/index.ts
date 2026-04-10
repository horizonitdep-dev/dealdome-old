export interface Subscription {
  _id: string;
  userID: string;
  isActive: boolean;
  paymentId: string;
  plan: {
    plan: string;
    description: string;
    price: number;
    discount: number;
    discountedPrice: number;
    validation: number;
    validationPeriod: string;
    isActive: boolean;
    categories: string[];
    location: string;
    addsAvailable: number;
    features: string[];
    type: string;
    _id: string;
    createdAt: string; // ISO date string
    updatedAt: string; // ISO date string
    userIds: string[];
  };
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  status: string;
  addsAvailable: number;
  adsUsed: number;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number;
}

export interface SubscriptionApiResponse {
  statusCode: number;
  timestamp: string;
  data: Subscription[];
}

export type CreateSubscriptionPayload = {
  planId: string;
  // add other fields required by your POST API
};

export type UpdateSubscriptionPayload = {
  subscriptionId: string;
  updates: Partial<Subscription>; // or define exact updatable fields
};
