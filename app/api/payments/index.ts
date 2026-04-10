import { PaymentIntentResponse, PaymentPayload } from "@/interfaces/payments";
import { paymentQueries } from "@/react-queries/payments";
import { axiosInstance } from "@/services/api-client";

export const createPayment = async (
  body: PaymentPayload
): Promise<PaymentIntentResponse> => {
  const response = await axiosInstance.post(
    paymentQueries.createPayments.endpoint,
    body
  );
  return response.data;
};

export const confirmPayment = async (paymentIntentId: string) => {
  const response = await axiosInstance.patch(
    paymentQueries.confirmPayment.endpoint.replace(
      ":paymentIntentId",
      paymentIntentId
    )
  );
  return response.data;
};
