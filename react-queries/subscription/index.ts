export const subscriptionsQueries = {
  getMyPlan: {
    Key: "get-my-plan",
    endpoint: `/subscriptions/my`,
  },
  getMyActivePlan: {
    Key: "get-my-active-plan",
    endpoint: `/subscriptions/my/active`,
  },
  createNewSubscription: {
    Key: "create-subscription",
    endpoint: `/subscriptions`,
  },
  updateSubscription: {
    Key: "update-subscription",
    endpoint: `/subscriptions`,
  },
  getAllSubscriptions: {
    Key: "get-all-subscriptions",
    endpoint: `/subscriptions`,
  },
  getUsersSubscriptionByPlanId: {
    Key: "get-users-subscription-by-planId",
    endpoint: `/subscriptions/:PlanId/users`,
  },
};
