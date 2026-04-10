import { PlanApiResponse } from "@/interfaces/plan";
import { planQueries } from "@/react-queries/plan";
import { axiosInstance } from "@/services/api-client";

export const getPlans = async (): Promise<PlanApiResponse> => {
  const response = await axiosInstance.get(planQueries.getPlans.endpoint);
  return response.data;
};

export const getCustomPlan = async (id: string): Promise<PlanApiResponse> => {
  const response = await axiosInstance.get(
    planQueries.customPlan.endpoint.replace(":id", id)
  );
  return response.data;
};
