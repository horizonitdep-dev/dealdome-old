import { confirmPayment } from "@/app/api/payments";
import { Button } from "@/components/ui/button";
import { paymentQueries } from "@/react-queries/payments";
import { subscriptionsQueries } from "@/react-queries/subscription";
import { useUserSessionStore } from "@/store/user-session";
import {
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { CreditCard, Loader } from "lucide-react";
import { useState } from "react";

export const CheckoutForm = ({
  onSuccess,
  onCancel,
  paymentIntentId,
}: {
  onSuccess: () => void;
  onCancel: () => void;
  secret?: string;
  paymentIntentId?: string;
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState("");
  const { user } = useUserSessionStore((s) => s);

  const queryClient = useQueryClient();
  const {
    mutateAsync,
    isPending,
    error: PaymentConfirmError,
  } = useMutation({
    mutationKey: [paymentQueries.confirmPayment.key],
    mutationFn: confirmPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [subscriptionsQueries.getMyActivePlan.Key],
      });
      onSuccess();
    },
  });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) {
      return;
    }
    setErrorMessage("");

    try {
      // Configure Stripe payment
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          payment_method_data: {
            billing_details: {
              name: user?.firstName + " " + user?.lastName,
              email: user?.email,
            },
          },
          // Include return_url even for non-redirect flow to handle fallback cases
          return_url: `${window.location.origin}/payment-return`,
        },
        // Use if_required to only redirect when absolutely necessary
        redirect: "if_required",
      });

      if (error) {
        throw new Error(error.message);
      }

      // Check if we have a successful payment
      if (
        paymentIntent &&
        paymentIntent.status === "succeeded" &&
        paymentIntentId
      ) {
        // Call your confirm API directly
        mutateAsync(paymentIntentId);

        if (PaymentConfirmError) {
          throw new Error(
            PaymentConfirmError.message ||
              "Payment failed Try again or contact support"
          );
        }
      } else if (paymentIntent) {
        // Handle other paymentIntent statuses
        if (paymentIntent.status === "processing") {
          setErrorMessage(
            "Your payment is processing. We'll update you when it's complete."
          );
        } else {
          setErrorMessage(
            `Payment not completed. Status: ${paymentIntent.status}`
          );
        }
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "An error occurred while processing your payment"
      );
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="py-4">
        <h3 className="text-sm font-medium mb-2">Payment Details</h3>
        <PaymentElement
          options={{
            layout: {
              type: "accordion",
            },
          }}
        />
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
          {errorMessage}
        </div>
      )}

      <div className="flex gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isPending}
          className="flex-1"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={!stripe || !elements || isPending}
          className="flex-1"
        >
          {isPending ? (
            <>
              <Loader className="h-4 w-4 animate-spin" /> Processing
            </>
          ) : (
            <>
              <CreditCard className="h-4 w-4" /> Pay Now
            </>
          )}
        </Button>
      </div>
    </form>
  );
};
