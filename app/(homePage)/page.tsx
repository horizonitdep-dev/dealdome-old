/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { CategoryNav } from "./components/category-nav";
import CategoryCarousel from "../../components/common/categories-carousel";
import DownloadAppBanner from "./components/download-app-banner";
import FeaturedAdBanner from "./components/featured-ad-banner";
import { SearchHeader } from "./components/search-bar";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { homeQueries } from "@/react-queries/home";
import { getHomeData } from "../api/home";
import { useMemo } from "react";
import { useUserSessionStore } from "@/store/user-session";

// Default placeholder for empty/missing images

export default function Home() {
  const { user } = useUserSessionStore((s) => s);

  const { data: homeData, isFetching } = useQuery({
    queryKey: [homeQueries.home.key, user?._id], // include in key for caching per user
    queryFn: () => getHomeData(user?._id),
  });

  const realEstateAds = useMemo(
    () =>
      homeData?.data?.adsByCategory?.find(
        (category) => category.category === "Real Estate"
      )?.latestAds || [],
    [homeData]
  );

  const electronicsAds = useMemo(
    () =>
      homeData?.data?.adsByCategory?.find(
        (category) => category.category === "Electronics"
      )?.latestAds || [],
    [homeData]
  );

  const trendingCarsAds = useMemo(
    () =>
      homeData?.data?.adsByCategory?.find(
        (category) => category.category === "Vehicles"
      )?.latestAds || [],
    [homeData]
  );

  const deals = useMemo(
    () => homeData?.data?.deals || [],
    [homeData?.data?.deals]
  );

  return (
    <main className="">
      <SearchHeader className="px-4" />
      <Separator className="w-full bg-secondary-10" />
      <CategoryNav banners={(homeData?.data.banner as any) || []} />

      <FeaturedAdBanner />

      <section className="space-y-space-10 my-10">
        {/* TODO: Add today's deals link */}
        <CategoryCarousel
          loading={isFetching}
          viewAllLink="/categories/Real Estate"
          showViewAll={false}
          title="Today's Deals"
          products={deals || []}
        />
        <CategoryCarousel
          loading={isFetching}
          viewAllLink="/categories/Real Estate"
          title="Trending Properties"
          products={realEstateAds || []}
        />

        <CategoryCarousel
          loading={isFetching}
          viewAllLink="/categories/Vehicles"
          title="Trending Cars"
          products={trendingCarsAds || []}
        />
        <CategoryCarousel
          loading={isFetching}
          viewAllLink="/categories/Electronics"
          title="Electronic Products"
          products={electronicsAds}
        />
      </section>
      <DownloadAppBanner />
    </main>
  );
}
