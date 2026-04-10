"use client";
import { MapPin, Plus } from "lucide-react";
import Link from "next/link";
import AddressCard from "./components/address-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { useQuery } from "@tanstack/react-query";
import { addressQueries } from "@/react-queries/address";
import { getUserAddresses } from "@/app/api/address";
import { useUserSessionStore } from "@/store/user-session";

// Zod schema with full validation
export default function AddressPage() {
  // Update your useForm initialization
  const { user } = useUserSessionStore((s) => s);

  const { data, isLoading, error } = useQuery({
    queryKey: [addressQueries.getUserAddresses.Key],
    queryFn: () => getUserAddresses(user?._id as string),
    enabled: !!user?._id,
  });

  if (error) {
    return (
      <h1 className="font-semibold font-inter text-lg">
        Error: {error.message}
      </h1>
    );
  }
  return (
    <div className="w-full mx-auto font-inter">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-[22px] sm:text-2xl font-semibold tracking-tight">
            Addresses
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Manage your saved addresses
          </p>
        </div>
        <Link
          href={"/settings/address/new"}
          className="bg-primary text-white p-3 hover:bg-primary-80 transition-all text-xs flex items-center rounded-lg font-medium"
        >
          <Plus size={18} />
          <span className="hidden lg:block">Add New Location</span>
          <span className="block lg:hidden">Location</span>
        </Link>
      </div>

      {isLoading ? (
        <div className="flex flex-wrap gap-gutter-condensed">
          {Array.from({ length: 2 }).map((_, index) => (
            <div
              className="h-fit border space-y-gutter-condensed rounded-md p-space-4 w-[400px]"
              key={index}
            >
              <div className="flex justify-between w-full">
                <Skeleton className="h-8 w-[200px]" />
                <Skeleton className="h-8 w-[100px]" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="size-[100px]" />
                <div className="space-y-space-3">
                  <Skeleton className="h-4 w-[250px]" />
                  <span className="flex gap-space-3">
                    <Skeleton className="h-4 w-[100px]" />
                    <Skeleton className="h-4 w-[100px]" />
                  </span>
                  <span className="flex gap-space-3">
                    <Skeleton className="h-4 w-[80px]" />
                    <Skeleton className="h-4 w-[160px]" />
                  </span>
                  <Skeleton className="h-4 w-[100px]" />
                </div>
              </div>
              <Separator />
              <Skeleton className="h-8 w-[250px]" />
            </div>
          ))}
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed rounded-lg">
            <MapPin className="w-12 h-12 text-muted-foreground" />
            <h3 className="mt-4 font-medium">No saved addresses</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Saved addresses helps us improve your selling and buying
              experience
            </p>
          </div>
        </div>
      ) : (
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-gutter-condensed">
          {data?.data?.map((address) => (
            <AddressCard key={address._id} address={address} />
          ))}
        </div>
      )}
    </div>
  );
}
