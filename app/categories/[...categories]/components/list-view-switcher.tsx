"use client";
import React, { useMemo } from "react";
import GridView from "./grid-view";
import ListView from "./list-view";
import { useListActionStore } from "@/hooks/use-list-action";
import { SWRResponse } from "swr";
import { AdsNotFoundCard } from "@/components/no-ads";
import { AD } from "@/interfaces/ad";
import { LiveAD } from "@/types/ad";

const ListViewSwitcher = ({
  data,
  isLoading = true,
  error,
}: {
  data: AD[];
  isLoading: boolean;
  error: SWRResponse["error"];
}) => {
  const view = useListActionStore((state) => state.view);

  const memoizedData = useMemo(() => data, [data]);

  const content = useMemo(() => {
    if (error) {
      return (
        <h1 className="text-center py-[100px] font-semibold text-primary-70">
          {error?.message || error || "Error fetching ads"}
        </h1>
      );
    }

    if (!memoizedData.length && !isLoading) {
      return <AdsNotFoundCard />;
    }

    return view === "grid" ? (
      <GridView isLoading={isLoading} data={memoizedData} />
    ) : (
      <ListView isLoading={isLoading} data={memoizedData as LiveAD[]} />
    );
  }, [error, isLoading, view, memoizedData]);

  return content;
};

export default React.memo(ListViewSwitcher);
