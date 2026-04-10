export const paymentQueries = {
  createPayments: {
    key: "create-payments",
    endpoint: "/payments/create",
  },
  confirmPayment: {
    key: "confirm-payment",
    endpoint: "/payments/confirm/:paymentIntentId",
  },
};
