import { LocationApiResponse } from "@/interfaces/location";
import { locationQueries } from "@/react-queries/location";
import { axiosInstance } from "@/services/api-client";

export const getEmirates = async (): Promise<LocationApiResponse> => {
  const response = await axiosInstance.get(locationQueries.emirates.endpoint);
  return response.data;
};

export const getAreas = async (city?: string): Promise<LocationApiResponse> => {
  const response = await axiosInstance.get(locationQueries.areas.endpoint, {
    params: { city },
  });
  return response.data;
};

export const getCities = async (
  emirate?: string
): Promise<LocationApiResponse> => {
  const response = await axiosInstance.get(locationQueries.cities.endpoint, {
    params: { emirate },
  });
  return response.data;
};

export const getCountries = async (): Promise<LocationApiResponse> => {
  const response = await axiosInstance.get(locationQueries.countries.endpoint);
  return response.data;
};
