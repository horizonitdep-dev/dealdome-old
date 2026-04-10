import { SavedSearchApiResponse } from "@/interfaces/search-history";
import { searchHistoryQueries } from "@/react-queries/search-history";
import { axiosInstance } from "@/services/api-client";

export const getSearchHistory = async (
  userId?: string
): Promise<SavedSearchApiResponse> => {
  const response = await axiosInstance.get(
    searchHistoryQueries.searchHistory.endpoint,
    {
      params: userId ? { userId } : {},
    }
  );
  return response.data;
};

export const deleteSearchHistory = async (id: string): Promise<void> => {
  const response = await axiosInstance.delete(
    searchHistoryQueries.deleteSearchHistory.endpoint.replace(":id", id)
  );
  return response.data;
};
