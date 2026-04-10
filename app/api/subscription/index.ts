import { axiosInstance } from "@/services/api-client";
import { subscriptionsQueries } from "@/react-queries/subscription";
import {
  SubscriptionApiResponse,
  CreateSubscriptionPayload,
  UpdateSubscriptionPayload,
} from "@/interfaces/subscription";

/**
 * Get my current subscription (active)
 */
export const getMyActiveSubscription =
  async (): Promise<SubscriptionApiResponse> => {
    const response = await axiosInstance.get(
      subscriptionsQueries.getMyActivePlan.endpoint
    );
    return response.data;
  };

/**
 * Get my all subscriptions (history)
 */
export const getMySubscriptionHistory =
  async (): Promise<SubscriptionApiResponse> => {
    const response = await axiosInstance.get(
      subscriptionsQueries.getMyPlan.endpoint
    );
    return response.data;
  };

/**
 * Create a new subscription
 */
export const createNewSubscription = async (
  payload: CreateSubscriptionPayload
): Promise<SubscriptionApiResponse> => {
  const response = await axiosInstance.post(
    subscriptionsQueries.createNewSubscription.endpoint,
    payload
  );
  return response.data;
};

/**
 * Update a subscription
 */
export const updateSubscription = async (
  payload: UpdateSubscriptionPayload
): Promise<SubscriptionApiResponse> => {
  const { subscriptionId, updates } = payload;
  const response = await axiosInstance.put(
    `${subscriptionsQueries.updateSubscription.endpoint}/${subscriptionId}`,
    updates
  );
  return response.data;
};

/**
 * Get all users of a specific subscription plan
 */
export const getUsersSubscriptionByPlanId = async (
  planId: string
): Promise<SubscriptionApiResponse> => {
  const endpoint =
    subscriptionsQueries.getUsersSubscriptionByPlanId.endpoint.replace(
      ":PlanId",
      planId
    );
  const response = await axiosInstance.get(endpoint);
  return response.data;
};
