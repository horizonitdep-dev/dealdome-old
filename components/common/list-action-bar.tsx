"use client";
import React, { useMemo, useOptimistic, useState, useTransition } from "react";
import { Button } from "../ui/button";
import { Bookmark, FilterIcon, LayoutGrid, List, Loader } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import Filters from "./filter";
import { useListActionStore } from "@/hooks/use-list-action";
import { toast } from "sonner";
import { useParams, useSearchParams } from "next/navigation";
import useSWR from "swr";
import { FetcherWithToken } from "@/helpers/swr";
import { ApiResponse } from "@/types/search-history";
import { Category } from "@/types/categories";
import { useUserSessionStore } from "@/store/user-session";

const ListActionBar = ({
  loading,
  fields,
  totalResults,
}: {
  totalResults?: number;
  loading: boolean;
  fields: Category["fields"];
}) => {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const searchParams = useSearchParams();
  const { categories: categoryParams } = useParams();
  const keyword = searchParams.get("keyword");
  const { setSort, setView, view } = useListActionStore((state) => state);
  const [isPending, startTransition] = useTransition();
  const [price, setPrice] = useState<{
    from: number | null;
    to: number | null;
  }>({ from: null, to: null });
  const [optimisticState, addOptimistic] = useOptimistic(
    { saved: false },
    (state, newSaved: boolean) => ({ saved: newSaved })
  );

  const { data, mutate } = useSWR<ApiResponse>(
    accessToken
      ? [
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/search-history?userId=${user?._id}`,
          accessToken,
        ]
      : null,
    ([url, token]) => FetcherWithToken(url, token as string),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      revalidateIfStale: false,
      dedupingInterval: 300000, // 5 minutes
    }
  );

  const HandleRemoveSearch = async (_id: string) => {
    if (!accessToken) {
      return toast.error("You need to be logged in to remove a search.");
    }

    startTransition(async () => {
      try {
        // Optimistic update
        addOptimistic(false);

        // Update local cache first
        await mutate(async (currentData) => {
          if (!currentData) return currentData;
          return {
            ...currentData,
            data: currentData.data.filter((item) => item._id !== _id),
          };
        }, false);

        // Send delete request
        await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/search-history/${_id}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          }
        );

        // Revalidate cache
        await mutate();
        toast.success("Search removed");
      } catch {
        // Rollback changes
        addOptimistic(true);
        await mutate();
        toast.error("Failed to remove search");
      }
    });
  };

  const searchTerm = useMemo(() => {
    return (
      keyword ||
      (categoryParams?.length
        ? decodeURIComponent(
            categoryParams[categoryParams.length - 1] as string
          )
        : "")
    );
  }, [keyword, categoryParams]);

  const savedItem = useMemo(() => {
    return data?.data?.find((item) => item.searchTerm === searchTerm);
  }, [data, searchTerm]);

  const savedItemId = savedItem?._id;

  const isSaved = useMemo(() => {
    return (
      optimisticState.saved ||
      (data?.data?.some((item) => item.searchTerm === searchTerm) ?? false)
    );
  }, [optimisticState.saved, data, searchTerm]);

  const HandleSaveSearch = async () => {
    if (!accessToken) {
      return toast.error("You need to be logged in to save a search.");
    }

    startTransition(async () => {
      try {
        // Optimistic update
        addOptimistic(true);

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/search-history`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
              userId: user?._id,
              searchTerm:
                keyword ||
                decodeURIComponent(
                  categoryParams?.[categoryParams.length - 1] as string
                ),
              timestamp: new Date().toISOString(),
            }),
          }
        );

        if (!response.ok) throw new Error();
        await mutate();
        toast.success("Search saved ");
      } catch {
        // Automatic rollback
        toast.error("Failed to save search");
      }
    });
  };

  return (
    <div className="flex items-center justify-start md:justify-end gap-space-4 flex-wrap ">
      <Sheet>
        <SheetTrigger asChild className="block lg:hidden">
          <Button
            variant={"ghost"}
            size={"icon"}
            className="data-[state=open]:bg-primary data-[state=open]:text-white border"
          >
            <FilterIcon size={16} className="mx-auto" />
          </Button>
        </SheetTrigger>
        <SheetContent side={"left"} className="overflow-y-auto w-fit z-100000">
          <SheetHeader>
            <SheetTitle className="sr-only">
              Are you absolutely sure?
            </SheetTitle>
            <Filters
              totalResults={totalResults}
              price={price}
              setPrice={setPrice}
              loading={loading}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              fields={fields || []}
            />
          </SheetHeader>
        </SheetContent>
      </Sheet>

      <Button
        variant="outline"
        size="sm"
        onClick={() =>
          isSaved ? HandleRemoveSearch(savedItemId!) : HandleSaveSearch()
        }
        disabled={isPending}
        className="rounded-full w-fit sm:w-32 text-h4 bg-[#F7F7F7] text-secondary-30 border border-[#E9E9E9] font-normal tracking-wider disabled:bg-gray-300"
      >
        {isPending ? (
          <Loader size={18} className="animate-spin" />
        ) : (
          <Bookmark
            fill={isSaved ? "#4375F4" : "none"}
            stroke={isSaved ? "none" : "#4375F4"}
            className="h-4 w-4"
          />
        )}
        <span className="hidden sm:block">
          {isSaved ? "Saved Search" : "Save Search"}
        </span>
      </Button>

      <Select defaultValue="latest" onValueChange={setSort}>
        <SelectTrigger className="w-fit bg-[#F7F7F7] rounded-full space-x-1 text-h4 border border-[#E9E9E9] font-normal tracking-widest">
          <span className="text-secondary-20">Sort:</span>
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="latest">Latest first</SelectItem>
          <SelectItem value="oldest">Oldest first</SelectItem>
        </SelectContent>
      </Select>
      <Select defaultValue="grid" value={view} onValueChange={setView}>
        <SelectTrigger className="w-fit bg-[#F7F7F7] rounded-full space-x-2 text-h4 border border-[#E9E9E9]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="w-[50px]">
          <SelectItem value="list">
            <List size={16} />
          </SelectItem>
          <SelectItem value="grid">
            <LayoutGrid size={16} />
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default ListActionBar;
