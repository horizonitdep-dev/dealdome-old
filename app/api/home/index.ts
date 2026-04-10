import { axiosInstance } from "@/services/api-client";
import { homeQueries } from "../../../react-queries/home";
import { HomeResponse } from "@/interfaces/home";

export const getHomeData = async (userId?: string): Promise<HomeResponse> => {
  const response = await axiosInstance.get(homeQueries.home.endpoint, {
    params: userId ? { userId } : {},
  });
  return response.data;
};
