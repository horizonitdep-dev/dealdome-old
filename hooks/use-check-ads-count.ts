import { useUserProfile } from "@/contexts/profile-wrapper";
import { useRouter } from "next/navigation";

export const useAdPostingEligibility = () => {
  const { userProfile, isLoading } = useUserProfile();
  const router = useRouter();

  const canPostAd = (category: "realestate" | "vehicle" | "free") => {
    if (isLoading || !userProfile?.data) return false;

    const { data } = userProfile;

    // 🔍 Check active subscriptions for category
    const hasActiveSubscription = data.activeSubscription.some((sub) => {
      const catType = sub.plan.type.toLowerCase();
      return (
        catType === category && sub.isActive && sub.addsAvailable > sub.adsUsed
      );
    });

    if (hasActiveSubscription) return true;

    // 🔍 Fallback to free/remaining counts
    if (category === "realestate") {
      return data.remainingRealEstateAdsCount > 0;
    } else if (category === "vehicle") {
      return data.remainingVehicleAdsCount > 0;
    } else if (category === "free") {
      return data.remainingFreeAddCount > 0;
    }

    return false;
  };

  const checkAndRedirectIfNotEligible = (
    category: "realestate" | "vehicle" | "free"
  ) => {
    if (!canPostAd(category)) {
      router.push("/payment"); // 🔁 Redirect to payment page
    }
  };

  const getRemainingCount = (category: "realestate" | "vehicle" | "free") => {
    if (isLoading || !userProfile?.data) return 0;

    const { data } = userProfile;

    if (category === "realestate") {
      return data.remainingRealEstateAdsCount;
    } else if (category === "vehicle") {
      return data.remainingVehicleAdsCount;
    } else if (category === "free") {
      return data.remainingFreeAddCount;
    }

    return 0;
  };

  return {
    canPostAd,
    checkAndRedirectIfNotEligible,
    getRemainingCount,
  };
};
