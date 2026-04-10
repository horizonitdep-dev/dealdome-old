/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  GetAdsByIdResponse,
  GetAdSearchResponseType,
  GetLiveAdsResponse,
  PostAdPayload,
  PostAdResponse,
} from "@/interfaces/ad";
import { adQueries } from "@/react-queries/ad";
import { axiosInstance } from "@/services/api-client";

export const getAdsWithKeyword = async (
  keyword: string
): Promise<GetAdSearchResponseType> => {
  const response = await axiosInstance.get(
    adQueries.adKeyword.endpoint.replace(":keyword", keyword)
  );

  return response.data;
};

export const getLiveAds = async (
  page: number,
  limit: number,
  search?: string,
  emirate?: string | null,
  sort?: string
): Promise<GetLiveAdsResponse> => {
  const response = await axiosInstance.get(adQueries.getLiveAds.endpoint, {
    params: {
      page,
      limit,
      search: decodeURIComponent(search || ""),
      state: decodeURIComponent(emirate || ""),
      sort: `createdAt:${sort == "latest" ? "desc" : "asc"}`,
    },
  });
  return response.data;
};

export const getAdsByCategory = async (
  category: string
): Promise<GetLiveAdsResponse> => {
  const response = await axiosInstance.get(adQueries.adsByCategory.endpoint, {
    params: {
      category: decodeURIComponent(category),
    },
  });
  return response.data;
};

export const getFilteredAds = async (
  page: number,
  limit: number,
  payload: any // Replace with a specific type for your filter criteria
): Promise<GetLiveAdsResponse> => {
  const response = await axiosInstance.post<GetLiveAdsResponse>(
    `${adQueries.filterAds.endpoint}?page=${page}&limit=${limit}`,
    payload
  );
  return response.data;
};

export const getAdById = async (id: string): Promise<GetAdsByIdResponse> => {
  const response = await axiosInstance.get(
    adQueries.getAdById.endpoint.replace(":id", id)
  );
  return response.data;
};

export const updateAdStatus = async ({
  adId,
  status,
  isFeatured,
}: {
  adId: string;
  status: string;
  isFeatured?: boolean;
}) => {
  const response = await axiosInstance.patch(
    adQueries.updateAd.endpoint.replace(":id", adId),
    { status, isFeatured }
  );
  return response.data;
};

export const searchAds = async (
  keyword: string
): Promise<GetLiveAdsResponse> => {
  const response = await axiosInstance.get(adQueries.searchAds.endpoint, {
    params: {
      search: keyword,
    },
  });
  return response.data;
};

export const postAd = async (data: PostAdPayload): Promise<PostAdResponse> => {
  const response = await axiosInstance.post(adQueries.postAd.endpoint, data);
  return response.data;
};

export const editAd = async (id: string, data: PostAdPayload) => {
  const response = await axiosInstance.patch(
    adQueries.updateAd.endpoint.replace(":id", id),
    data
  );
  return response.data;
};
