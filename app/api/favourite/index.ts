import { FavouriteApiResponse } from "@/interfaces/favourite";
import { favouriteQueries } from "@/react-queries/favourite";
import { axiosInstance } from "@/services/api-client";

export const getFavourite = async (): Promise<FavouriteApiResponse> => {
  const response = await axiosInstance.get(favouriteQueries.favourite.endpoint);
  return response.data;
};

export const deleteFavourite = async (id: string): Promise<void> => {
  const response = await axiosInstance.delete(
    favouriteQueries.deleteFavourite.endpoint.replace(":id", id)
  );
  return response.data;
};

export const addFavourite = async (body: {
  itemId: string;
  userId: string;
  itemType: string;
}): Promise<void> => {
  const response = await axiosInstance.post(
    favouriteQueries.addFavourite.endpoint,
    body
  );
  return response.data;
};
