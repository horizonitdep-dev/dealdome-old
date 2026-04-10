import { BannerApiResponse } from "@/interfaces/banner";
import { bannerQueries } from "@/react-queries/banner";
import { axiosInstance } from "@/services/api-client";

export const getBanner = async (
  location?: string
): Promise<BannerApiResponse> => {
  const response = await axiosInstance.get(bannerQueries.banner.endpoint, {
    params: { location: location || "homepage" },
  });
  return response.data;
};
