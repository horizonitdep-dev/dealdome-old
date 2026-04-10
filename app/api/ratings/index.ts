import { RatingPayload, RatingResponse } from "@/interfaces/ratings";
import { ratingQueries } from "@/react-queries/rating";
import { axiosInstance } from "@/services/api-client";

export const rateUser = async (body: RatingPayload) => {
  const response = await axiosInstance.post(
    ratingQueries.rateUser.endpoint,
    body
  );
  return response.data.data;
};

export const getAverage = async (
  reviewType: "User" | "Ads",
  reviewTypeId: string
) => {
  const response = await axiosInstance.get(
    ratingQueries.getAverage.endpoint
      .replace(":reviewType", reviewType)
      .replace(":reviewTypeId", reviewTypeId)
  );
  return response.data.data;
};

export const getRatings = async (
  reviewType: "User" | "Ads",
  reviewTypeId: string
): Promise<RatingResponse> => {
  const response = await axiosInstance.get(
    ratingQueries.getRatings.endpoint
      .replace(":reviewType", reviewType)
      .replace(":reviewTypeId", reviewTypeId)
  );
  return response.data;
};
