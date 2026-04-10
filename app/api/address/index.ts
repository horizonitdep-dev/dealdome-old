import { axiosInstance } from "@/services/api-client";
import {
  AddressApiResponse,
  CreateAddressDto,
  SingleAddressResponse,
  UpdateAddressDto,
} from "@/interfaces/address";
import { addressQueries } from "@/react-queries/address";

// Get all addresses
export const getAddresses = async (
  page: number = 1,
  limit: number = 10
): Promise<AddressApiResponse> => {
  const response = await axiosInstance.get(
    addressQueries.getAddresses.endpoint,
    {
      params: { page, limit },
    }
  );
  return response.data;
};

// Get my addresses
export const getMyAddresses = async (): Promise<AddressApiResponse> => {
  const response = await axiosInstance.get(
    addressQueries.getMyAddresses.endpoint
  );
  return response.data;
};

// Get addresses by user ID
export const getUserAddresses = async (
  userId: string
): Promise<AddressApiResponse> => {
  const response = await axiosInstance.get(
    addressQueries.getUserAddresses.endpoint.replace(":id", userId)
  );
  return response.data;
};

// Get address by ID
export const getAddressById = async (
  id: string
): Promise<SingleAddressResponse> => {
  const response = await axiosInstance.get(
    addressQueries.getAddressById.endpoint.replace(":id", id)
  );
  return response.data;
};

// Create a new address
export const createAddress = async (
  addressData: CreateAddressDto
): Promise<SingleAddressResponse> => {
  const response = await axiosInstance.post(
    addressQueries.createAddress.endpoint,
    addressData
  );
  return response.data;
};

// Update an address
export const updateAddress = async (
  id: string,
  addressData: UpdateAddressDto
): Promise<SingleAddressResponse> => {
  const response = await axiosInstance.put(
    addressQueries.updateAddress.endpoint.replace(":id", id),
    addressData
  );
  return response.data;
};

// Delete an address
export const deleteAddress = async (
  id: string
): Promise<SingleAddressResponse> => {
  const response = await axiosInstance.delete(
    addressQueries.deleteAddress.endpoint.replace(":id", id)
  );
  return response.data;
};
