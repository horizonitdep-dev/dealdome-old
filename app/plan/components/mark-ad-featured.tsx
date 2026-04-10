import { Logout } from "@/app/api/auth";
import { createPayment } from "@/app/api/payments";
import { Confetti, ConfettiRef } from "@/components/magicui/confetti";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PaymentPayload } from "@/interfaces/payments";
import { useUserSessionStore } from "@/store/user-session";
import { Elements } from "@stripe/react-stripe-js";
import { useMutation } from "@tanstack/react-query";
import { Star, Verified } from "lucide-react";
import { useRouter } from "nextjs-toploader/app";
import React, { useRef, useState } from "react";
import { toast } from "sonner";
import { CheckoutForm } from "./checkout-form";
import { adQueries } from "@/react-queries/ad";
import { updateAdStatus } from "@/app/api/ad";
import { loadStripe, StripeElementsOptions } from "@stripe/stripe-js";
import { AdStatus } from "@/types/ad";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const calculatePrice = (basePrice: number) => {
  if (basePrice === 0) return 0;

  return basePrice;
};

const MarkAdFeatured = ({
  adId,
  adStatus,
  isFeatured,
  onPaymentSuccess,
}: {
  adId: string;
  isFeatured: boolean;
  adTitle?: string;
  adStatus: AdStatus;
  onPaymentSuccess: () => void;
}) => {
  const { accessToken, user } = useUserSessionStore((state) => state);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const confettiRef = useRef<ConfettiRef>(null);

  const options: StripeElementsOptions = {
    clientSecret,
    appearance: {
      theme: "stripe",
      variables: {
        colorPrimary: "#7c3aed",
      },
    },
  };

  const router = useRouter();

  const { mutateAsync } = useMutation({
    mutationKey: ["boost-ad"],
    mutationFn: (payload: PaymentPayload) => createPayment(payload),
    onSuccess: (data) => {
      setClientSecret(data?.data.secret);
      setPaymentIntentId(data?.data?.paymentIntentId);
      setPaymentDialogOpen(true);
    },
  });

  const handleCloseDialog = () => {
    setPaymentDialogOpen(false);
    setPaymentStatus("idle");
    toast.info("Payment cancelled");
  };

  const handlePaymentSuccess = async () => {
    if (adId) {
      updateAd({ isFeatured: true, status: "live", adId });
    }
  };

  const { mutateAsync: updateAd } = useMutation({
    mutationKey: [adQueries.updateAd.key],
    mutationFn: (payload: {
      adId: string;
      isFeatured: boolean;
      status: string;
    }) => updateAdStatus(payload),
    onSuccess: () => {
      setPaymentStatus("success");
      toast.success("Payment successful!");
      onPaymentSuccess();
      confettiRef.current?.fire();
      // You might want to redirect the user or show a success message
      setTimeout(() => {
        setPaymentDialogOpen(false);
        location.reload();
        setPaymentStatus("idle");
      }, 3000);
    },
  });

  const handleSelectPlan = async (price: number) => {
    if (price === 0) {
      // Free plan logic
      return;
    }

    if (!accessToken || !user) {
      toast.error("Please login to continue");
      await Logout();
      router.push("/login");
      return;
    }

    await mutateAsync({
      amount: calculatePrice(price) * 100, // Convert to cents
      currency: "aed",
      type: "FEATURED_ADS",
      userId: user?._id,
      typeId: adId,
    });
  };

  return (
    <>
      <button
        className="flex items-center w-full px-4 py-2 text-sm  hover:bg-gray-100 cursor-pointer"
        onClick={() => {
          if (adStatus !== "live") {
            onPaymentSuccess();
            return toast.info("Your ad is not live yet");
          }
          if (isFeatured) {
            onPaymentSuccess();
            return toast.error("Your ad is already boosted");
          }
          handleSelectPlan(2);
        }}
      >
        <Star size={16} className="mr-2" fill="#FFC107" strokeWidth={0} />
        Boost Ad
      </button>

      <Dialog
        open={paymentDialogOpen}
        onOpenChange={(open) => {
          if (!open) handleCloseDialog();
        }}
      >
        <DialogContent
          className="sm:max-w-md overflow-y-scroll"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>
              {paymentStatus === "success"
                ? "Payment Successful!"
                : `Boost your Ad with just 2 AED`}
            </DialogTitle>
          </DialogHeader>

          {paymentStatus === "success" ? (
            <div className="flex flex-col items-center justify-center py-6 ">
              <Verified
                className="size-16 text-white fill-green-600 animate-in delay-500"
                size={25}
              />

              <p className="text-center text-sm text-gray-500">
                Your payment of <strong>AED {calculatePrice(2)}</strong> has
                been processed successfully.
              </p>
              <Confetti
                ref={confettiRef}
                className="absolute left-0 top-0 -z-10 size-full"
              />
            </div>
          ) : (
            clientSecret && (
              <Elements stripe={stripePromise} options={options}>
                <CheckoutForm
                  secret={clientSecret}
                  paymentIntentId={paymentIntentId}
                  onSuccess={handlePaymentSuccess}
                  onCancel={handleCloseDialog}
                />
              </Elements>
            )
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MarkAdFeatured;
