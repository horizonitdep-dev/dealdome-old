export interface PlanApiResponse {
  statusCode: number;
  timestamp: string;
  data: Plan[];
}

export interface Plan {
  _id: string;
  plan: string;
  description: string;
  price: number;
  discount: number;
  discountedPrice: number;
  validation: number;
  validationPeriod: "MONTH" | "YEAR" | string;
  isActive: boolean;
  categories: string[];
  location: string;
  addsAvailable: number;
  features: string[];
  type: "real estate" | "vehicles";
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}
