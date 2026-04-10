"use client";
import React, { useState } from "react";
import { Filter, Search } from "lucide-react";
import { AdStatus, GetLiveAdsResponse } from "@/types/ad";
import AdCard from "./components/ad-card";
import { Input } from "@/components/ui/input";
import useSWR from "swr";
import { FetcherWithToken } from "@/helpers/swr";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { useUserSessionStore } from "@/store/user-session";

function AdListing() {
  const [activeFilter, setActiveFilter] = useState<AdStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { accessToken } = useUserSessionStore((s) => s);

  const { data, isLoading, mutate } = useSWR<GetLiveAdsResponse>(
    accessToken
      ? [`${process.env.NEXT_PUBLIC_BACKEND_URL}/ad/my`, accessToken]
      : null,
    ([url, token]) => FetcherWithToken(url, token as string)
  );

  const handleDeleteAd = async (id: string) => {
    if (!accessToken || !id) return;
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/ad/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
      if (response.ok) {
        mutate(); // Re-fetch ads after deletion
        toast.success("Ad deleted successfully");
      }
    } catch (error) {
      console.error("Error deleting ad:", error);
      toast.error("Failed to delete ad");
    }
  };

  return (
    <div className="min-h-screen">
      {/* Main Content */}
      <main className="w-full mx-auto px-4 sm:px-0 ">
        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="hidden md:flex items-center gap-2 bg-white p-1 rounded-lg shadow-xs border border-gray-200 w-full">
            <button
              onClick={() => setActiveFilter("all")}
              className={`px-4 py-2 rounded-md text-sm w-full font-inter font-medium ${
                activeFilter === "all"
                  ? "bg-blue-100 text-blue-800"
                  : "text-secondary-20  hover:bg-gray-100"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveFilter("live")}
              className={`px-4 py-2 w-full rounded-md text-sm font-inter font-medium ${
                activeFilter === "live"
                  ? "bg-green-100 text-green-800"
                  : "text-secondary-20  hover:bg-gray-100"
              }`}
            >
              Live
            </button>
            <button
              onClick={() => setActiveFilter("drafted")}
              className={`px-4 py-2 w-full rounded-md text-sm font-inter font-medium ${
                activeFilter === "drafted"
                  ? "bg-gray-100 text-gray-800"
                  : "text-secondary-20  hover:bg-gray-100"
              }`}
            >
              Drafted
            </button>
            <button
              onClick={() => setActiveFilter("pending")}
              className={`px-4 py-2 w-full rounded-md text-sm font-inter font-medium ${
                activeFilter === "pending"
                  ? "bg-yellow-100 text-yellow-800"
                  : "text-secondary-20  hover:bg-gray-100"
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setActiveFilter("rejected")}
              className={`px-4 py-2 w-full rounded-md text-sm font-inter font-medium ${
                activeFilter === "rejected"
                  ? "bg-red-100 text-red-800"
                  : "text-secondary-20  hover:bg-gray-100"
              }`}
            >
              Rejected
            </button>
          </div>

          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-400" />
            </div>
            <Input
              type="text"
              placeholder="Search ads..."
              className="font-inter text-secondary-20 font-semibold pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Ads Grid */}
        {isLoading ? (
          <div className="grid grid-rows-[repeat(auto-fit,minmax(0,1fr))] grid-cols-1 sm:grid-cols-3 xl:grid-cols-4 gap-gutter-condensed">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                className="border w-full lg:max-w-[250px] p-space-3 space-y-space-3 rounded-lg"
                key={index}
              >
                <Skeleton className=" w-full lg:max-w-[226px] h-[180px]" />
                <Skeleton className="w-1/2 h-6" />
                <Skeleton className="w-3/4 h-6" />
                <Skeleton className="w-5/6 h-6" />
              </div>
            ))}
          </div>
        ) : data?.data.adds && data?.data?.adds.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.data.adds
              ?.filter(
                (ad) =>
                  (ad.status === activeFilter || activeFilter === "all") &&
                  ad.title.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map((ad) => (
                <AdCard
                  key={ad._id}
                  ad={ad}
                  isDeleting={isLoading}
                  onDelete={handleDeleteAd}
                />
              ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Filter size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900">No ads found</h3>
            <p className="mt-1 text-gray-500">
              {searchQuery
                ? `No ads matching "${searchQuery}" found.`
                : `No ${activeFilter !== "all" ? activeFilter : ""} ads found.`}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdListing;
