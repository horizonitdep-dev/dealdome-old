export interface Address {
  _id: string;
  userID: string;
  emirate: string;
  country: string;
  zipCode: string;
  city: string;
  street: string;
  address: string;
  addressType: "primary" | "secondary"; // Enumerate possible values
  area: string;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  __v: number; // Version key from MongoDB
}

export interface ApiResponse {
  statusCode: number;
  timestamp: string; // ISO date string
  data: Address[]; // Array of address objects
}
