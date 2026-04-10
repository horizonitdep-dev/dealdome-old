/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useMemo, useRef } from "react";
import { Check, Verified } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { loadStripe, StripeElementsOptions } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import PricingTableSkeleton from "@/components/skeletons/pricing-plans";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { planQueries } from "@/react-queries/plan";
import { getPlans } from "@/app/api/plan";
import { Plan } from "@/interfaces/plan";
import { CheckoutForm } from "./checkout-form";
import { subscriptionsQueries } from "@/react-queries/subscription";
import { getMyActiveSubscription } from "@/app/api/subscription";
import { paymentQueries } from "@/react-queries/payments";
import { createPayment } from "@/app/api/payments";
import { PaymentPayload } from "@/interfaces/payments";
import { Confetti, ConfettiRef } from "@/components/magicui/confetti";
import { adQueries } from "@/react-queries/ad";
import { updateAdStatus } from "@/app/api/ad";
import { useUserSessionStore } from "@/store/user-session";

// Load Stripe outside of component to avoid recreating it on renders
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function PricingPlans() {
  const searchParams = useSearchParams();
  const ad_type = searchParams.get("ad_type");
  const adId = searchParams.get("adId");
  const [category, setCategory] = useState<"real estate" | "vehicles" | string>(
    ad_type || "real estate"
  );
  const { user, accessToken } = useUserSessionStore((s) => s);

  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const confettiRef = useRef<ConfettiRef>(null);
  const router = useRouter();
  const calculatePrice = (basePrice: number) => {
    if (basePrice === 0) return 0;

    return basePrice;
  };

  const categoryTitle = category === "real estate" ? "Real Estate" : "Vehicles";

  const categorySubtitle =
    category === "real estate"
      ? "for Agents & Property Owners"
      : "for Individual Sellers & Showrooms";

  const { data: plansData, isFetching } = useQuery({
    queryKey: [planQueries.getPlans.key],
    queryFn: getPlans,
  });

  const { data: subscriptionData } = useQuery({
    queryKey: [subscriptionsQueries.getMyActivePlan.Key],
    queryFn: getMyActiveSubscription,
    enabled: !!accessToken,
  });

  const activeSubscriptions = subscriptionData?.data?.filter(
    (sub) => sub.isActive
  );

  const handleSelectPlan = async (plan: Plan) => {
    if (plan.price === 0) {
      // Free plan logic
      return;
    }

    if (!user) {
      toast.error("Please login to continue");
      router.push("/login");
      return;
    }

    setSelectedPlan(plan);

    mutateAsync({
      amount: calculatePrice(plan.price) * 100, // Convert to cents
      currency: "aed",
      type: "PLAN",
      userId: user?._id,
      typeId: plan._id,
    });
  };

  const { mutateAsync } = useMutation({
    mutationKey: [paymentQueries.createPayments.key],
    mutationFn: (payload: PaymentPayload) => createPayment(payload),
    onSuccess: (data) => {
      setClientSecret(data?.data.secret);
      setPaymentIntentId(data?.data?.paymentIntentId);
      setPaymentDialogOpen(true);
    },
  });

  const handlePaymentSuccess = async () => {
    if (adId) {
      updateAd({ isFeatured: true, status: "pending", adId });
    }
    handleCloseDialog();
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
      confettiRef.current?.fire();
      // You might want to redirect the user or show a success message
      setTimeout(() => {
        setPaymentDialogOpen(false);
        if (adId) {
          router.push(`/post-ad/success/${adId}`);
        } else {
          router.push("/settings/profile");
        }
        setPaymentStatus("idle");
      }, 3000);
    },
  });
  const handleCloseDialog = () => {
    setPaymentDialogOpen(false);
    setSelectedPlan(null);
    setPaymentStatus("idle");
    toast.info("Payment cancelled");
  };

  const options: StripeElementsOptions = {
    clientSecret,
    appearance: {
      theme: "stripe",
      variables: {
        colorPrimary: "#7c3aed",
      },
    },
  };

  function GroupedPlans(plans: Plan[]) {
    return plans.reduce<Record<string, Plan[]>>((acc, plan) => {
      for (const category of plan.categories) {
        if (!acc[category]) acc[category] = [];
        acc[category].push(plan);
      }
      return acc;
    }, {});
  }

  // Inside your component:
  const plans: Plan[] = useMemo(() => {
    return plansData?.data || [];
  }, [plansData?.data]);

  const groupedPlans = useMemo(() => {
    return GroupedPlans(plans);
  }, [plans]);

  const activePlans =
    category === "real estate"
      ? groupedPlans["real estate"]
      : groupedPlans["vehicles"] || [];

  if (isFetching) {
    return <PricingTableSkeleton />;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <Tabs
          value={category}
          onValueChange={(value) =>
            setCategory(value as "real estate" | "vehicles")
          }
          className="w-full sm:w-auto"
        >
          <TabsList className="grid w-full grid-cols-2 shadow-sm">
            <TabsTrigger value="real estate">Real Estate</TabsTrigger>
            <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="text-xl font-semibold">
        {categoryTitle} - Plan Ideas{" "}
        <span className="text-gray-500 font-normal text-sm">
          ({categorySubtitle})
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {activePlans?.map((plan, index) => {
          const isCurrentPlanActive = activeSubscriptions?.some(
            (sub) => sub.plan._id === plan._id && sub.isActive
          );

          return (
            <Card
              key={index}
              className={`flex flex-col ${
                plan.plan === "Silver" && "border-primary shadow-lg"
              }`}
            >
              <CardHeader className="pb-4 relative">
                {plan.plan === "Silver" && (
                  <Badge className="absolute right-4 top-4 bg-primary hover:bg-primary-60">
                    Popular
                  </Badge>
                )}

                {isCurrentPlanActive && (
                  <Badge className="absolute right-4 top-4 bg-green-500">
                    Active Plan
                  </Badge>
                )}

                <h3 className="text-xl font-bold">{plan.plan}</h3>
                <p className="text-sm text-gray-500">{plan.description}</p>
                <div className="mt-2">
                  <span className="text-3xl font-bold">
                    AED {calculatePrice(plan.price)}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-gray-500 ml-1">/ mo</span>
                  )}
                </div>
              </CardHeader>
              <CardContent className="grow">
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <div className="shrink-0 mr-2 mt-1">
                        <Check className="h-4 w-4 text-green-500" />
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm">
                          <span className="font-medium">{feature}:</span>{" "}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  disabled={isCurrentPlanActive}
                  className={cn("w-full")}
                  variant={plan.plan === "Silver" ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isCurrentPlanActive
                    ? "Subscribed"
                    : plan.price === 0
                      ? "Get Started"
                      : "Subscribe Now"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Payment Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent
          className="sm:max-w-md overflow-y-scroll"
          onInteractOutside={(e) => e.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>
              {paymentStatus === "success"
                ? "Payment Successful!"
                : `Subscribe to ${selectedPlan?.plan} Plan`}
            </DialogTitle>
            <DialogDescription>
              {paymentStatus === "success"
                ? "Thank you for your subscription. You'll receive a confirmation email shortly."
                : `Complete your subscription to access all features of the ${selectedPlan?.plan} plan.`}
            </DialogDescription>
          </DialogHeader>

          {paymentStatus === "success" ? (
            <div className="flex flex-col items-center justify-center py-6 ">
              <Verified
                className="size-16 text-white fill-green-600 animate-in delay-500"
                size={25}
              />

              <p className="text-center text-sm text-gray-500">
                Your payment of{" "}
                <strong>
                  AED {calculatePrice(selectedPlan?.price as number)}
                </strong>{" "}
                has been processed successfully.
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
    </div>
  );
}
