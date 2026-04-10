import { useMemo } from "react";
import useSWR from "swr";
import { FetcherWithToken } from "@/helpers/swr";
import { ProfileApiResponse } from "@/types/profile";
import { useUserSessionStore } from "@/store/user-session";

// Define restricted categories
const PAID_CATEGORIES = ["real estate", "vehicles"];

export const useCanPostAd = (categoryPath: string[]) => {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const { data, isLoading, error } = useSWR<ProfileApiResponse>(
    accessToken && user?._id
      ? [
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/users/${user._id}`,
          accessToken,
        ]
      : null,
    ([url, token]) => FetcherWithToken(url, token as string)
  );

  const matchedRestrictedCategory = useMemo(() => {
    return categoryPath.find((segment) =>
      PAID_CATEGORIES.includes(segment.toLowerCase())
    );
  }, [categoryPath]);

  const isRestrictedCategory = useMemo(() => {
    return categoryPath?.some((segment) =>
      PAID_CATEGORIES.includes(segment.toLowerCase())
    );
  }, [categoryPath]);

  const hasValidSubscription = useMemo(() => {
    if (!isRestrictedCategory) return true;

    const subs = data?.data?.activeSubscription ?? [];

    return subs.some((sub) => {
      return (
        sub.isActive &&
        sub.plan.categories.some((cat) =>
          categoryPath.map((c) => c.toLowerCase()).includes(cat.toLowerCase())
        ) &&
        sub.addsAvailable > 0 &&
        new Date(sub.endDate) > new Date()
      );
    });
  }, [data, categoryPath, isRestrictedCategory]);

  const canPostAd = useMemo(() => {
    return !isRestrictedCategory || hasValidSubscription;
  }, [isRestrictedCategory, hasValidSubscription]);

  return {
    canPostAd,
    isRestrictedCategory,
    hasValidSubscription,
    isLoading,
    error,
    user: data?.data.user,
    matchedRestrictedCategory,
    activeSubscription: data?.data.activeSubscription ?? [],
  };
};
