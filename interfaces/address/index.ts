export interface Address {
  _id: string;
  userID: string;
  emirate: string;
  street: string;
  country: string;
  zipCode: string;
  city: string;
  address: string;
  addressType: "primary" | "secondary";
  area: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAddressDto {
  userID: string;
  emirate: string;
  street: string;
  country: string;
  zipCode: string;
  city: string;
  address: string;
  addressType: "primary" | "secondary";
  area: string;
}

export interface UpdateAddressDto {
  userID?: string;
  emirate?: string;
  street?: string;
  country?: string;
  zipCode?: string;
  city?: string;
  address?: string;
  addressType: "primary" | "secondary";
  area?: string;
}

export interface AddressApiResponse {
  statusCode: number;
  timestamp: string;
  data: Address[];
}

export interface SingleAddressResponse {
  statusCode: number;
  timestamp: string;
  data: Address;
}
