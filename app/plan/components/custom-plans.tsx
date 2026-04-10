"use client";
import { createPayment } from "@/app/api/payments";
import { getCustomPlan } from "@/app/api/plan";
import ErrorMessage from "@/components/error-message";
import PricingTableSkeleton from "@/components/skeletons/pricing-plans";
import { AlertDialogHeader } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PaymentPayload } from "@/interfaces/payments";
import { Plan } from "@/interfaces/plan";
import { cn } from "@/lib/utils";
import { paymentQueries } from "@/react-queries/payments";
import { planQueries } from "@/react-queries/plan";
import { Elements } from "@stripe/react-stripe-js";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Check, Loader } from "lucide-react";
import React, { useMemo, useState } from "react";
import { toast } from "sonner";
import { CheckoutForm } from "./checkout-form";
import { loadStripe, StripeElementsOptions } from "@stripe/stripe-js";
import { useRouter } from "nextjs-toploader/app";
import { useUserSessionStore } from "@/store/user-session";

// Load Stripe outside of component to avoid recreating it on renders
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

const CustomPlans = () => {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const [category, setCategory] = useState<"real estate" | "vehicles">(
    "real estate"
  );
  const router = useRouter();

  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentIntentId, setPaymentIntentId] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const { data: customPlan, isFetching: isFetchingCustomPlan } = useQuery({
    queryKey: [planQueries.customPlan.key],
    queryFn: () => getCustomPlan(user?._id as string),
    enabled: !!accessToken,
  });

  const categoryTitle = category === "real estate" ? "Real Estate" : "Vehicles";

  const calculatePrice = (basePrice: number) => {
    if (basePrice === 0) return 0;

    return basePrice;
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
    return customPlan?.data || [];
  }, [customPlan?.data]);

  const groupedPlans = useMemo(() => {
    return GroupedPlans(plans);
  }, [plans]);

  const availablePlans =
    category === "real estate"
      ? groupedPlans["real estate"]
      : groupedPlans["vehicles"] || [];

  const handleSelectPlan = async (plan: Plan) => {
    if (plan.price === 0) {
      // Free plan logic - perhaps redirect to registration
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

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [paymentQueries.createPayments.key],
    mutationFn: (payload: PaymentPayload) => createPayment(payload),
    onSuccess: (data) => {
      setClientSecret(data?.data.secret);
      setPaymentIntentId(data?.data.paymentIntentId);
      setPaymentDialogOpen(true);
    },
  });

  const handlePaymentSuccess = async () => {
    setPaymentStatus("success");
    toast.success("Payment successful!");
    // You might want to redirect the user or show a success message
    setTimeout(() => {
      setPaymentDialogOpen(false);

      router.push("/settings/profile");
      setPaymentStatus("idle");
    }, 3000);
  };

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

  if (isFetchingCustomPlan) {
    return <PricingTableSkeleton />;
  }

  if (customPlan?.data?.length === 0) {
    return (
      <ErrorMessage className="text-5xl" errorTitle="No Custom Plan Found" />
    );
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
        {categoryTitle} - Your Custom PLan
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {availablePlans?.map((plan, index) => {
          //     const isCurrentPlanActive = activeSubscriptions?.some(
          //       (sub) => sub.plan._id === plan._id && sub.isActive
          //     );

          return (
            <Card
              key={index}
              className={`flex flex-col ${
                plan.plan === "Silver" && "border-primary shadow-lg"
              }`}
            >
              <CardHeader className="pb-4 relative">
                <h3 className="text-xl font-bold capitalize">{plan.plan}</h3>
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
                          <span className="font-medium capitalize">
                            {feature}:
                          </span>{" "}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className={cn(
                    "w-full"
                    //   isCurrentPlanActive &&
                    //     "pointer-events-none bg-green-600 text-white"
                  )}
                  variant={plan.plan === "Silver" ? "default" : "outline"}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isPending ? (
                    <Loader className="animate-spin" />
                  ) : plan.price === 0 ? (
                    "Get Started"
                  ) : (
                    "Subscribe Now"
                  )}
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
          <AlertDialogHeader>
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
          </AlertDialogHeader>

          {paymentStatus === "success" ? (
            <div className="flex flex-col items-center justify-center py-6">
              <div className="rounded-full bg-green-100 p-3 mb-4">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-center text-sm text-gray-500">
                Your payment of{" "}
                <strong>
                  AED {calculatePrice(selectedPlan?.price as number)}
                </strong>{" "}
                has been processed successfully.
              </p>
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
};

export default CustomPlans;
