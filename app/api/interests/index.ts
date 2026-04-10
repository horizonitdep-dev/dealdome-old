import { InterestPayload, InterestsApiResponse } from "@/interfaces/interests";
import { interestsQueries } from "@/react-queries/interests";
import { axiosInstance } from "@/services/api-client";

export const getInterests = async (): Promise<InterestsApiResponse> => {
  const response = await axiosInstance.get(interestsQueries.interests.endpoint);
  return response.data;
};

export const deleteInterest = async (id: string): Promise<void> => {
  const response = await axiosInstance.delete(
    interestsQueries.deleteInterest.endpoint.replace(":id", id)
  );
  return response.data;
};


export const addInterest = async (data: InterestPayload): Promise<InterestsApiResponse> => {
  const response = await axiosInstance.post(
    interestsQueries.addInterest.endpoint,
    data
  );
  return response.data;
};