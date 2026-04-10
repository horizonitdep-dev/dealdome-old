export const ratingQueries = {
  rateUser: {
    key: "rate-user",
    endpoint: "/ratings",
  },
  getAverage: {
    key: "get-average",
    endpoint: "/ratings/:reviewType/:reviewTypeId/average",
  },
  getRatings: {
    key: "get-ratings",
    endpoint: "/ratings/:reviewType/:reviewTypeId",
  },
};
