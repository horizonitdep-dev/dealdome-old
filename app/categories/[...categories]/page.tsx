/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Filters from "@/components/common/filter";
import ResultPagination from "@/components/common/result-pagination";
import React, { useEffect, useMemo, useState } from "react";
import ListActionBar from "@/components/common/list-action-bar";
import FilterActionBar from "@/components/common/filter-action-bar";

import { useParams, useSearchParams } from "next/navigation";
import { ProductDetailPage } from "./components/product-page";
import { cn, debounce, toggleSlugOrURI } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

import { useFilterStore } from "@/store/filter";
import ListViewSwitcher from "./components/list-view-switcher";
import { InvalidCategoryCard } from "@/components/invalid-category";
import { useQuery } from "@tanstack/react-query";
import { adQueries } from "@/react-queries/ad";
import {
  getAdById,
  getAdsByCategory,
  getFilteredAds,
  getLiveAds,
} from "@/app/api/ad";
import { useMutation } from "@tanstack/react-query";
import { AD } from "@/interfaces/ad";
import CategoryCarousel from "@/components/common/categories-carousel";
import { useListActionStore } from "@/hooks/use-list-action";
import { SearchHeader } from "@/app/(homePage)/components/search-bar";
// import { useFilterStore } from "@/store/filter";

const Page = () => {
  const { categories: categoryParams } = useParams();
  const { filters, getRequestBody, resetFilters } = useFilterStore(
    (state) => state
  );
  const { sort } = useListActionStore((state) => state);
  const [showFilterData, setShowFilterData] = useState(false);
  const [filteredData, setFilteredData] = useState<AD[]>([]);
  const searchParams = useSearchParams();
  const [price, setPrice] = useState<{
    from: number | null;
    to: number | null;
  }>({ from: null, to: null });

  const adID = searchParams.get("id");
  const keyword = searchParams.get("keyword");
  const emirate = searchParams.get("emirate");

  const [page, setPage] = useState(1);
  const [filterTotalResult, setFilterTotalResult] = useState(0);
  const limit = 12;

  const { data, isFetching, error } = useQuery({
    queryKey: [
      adQueries.getAdById.key,
      adID,
      page,
      limit,
      keyword,
      categoryParams?.[categoryParams.length - 1],
      emirate,
      sort,
    ],
    queryFn: async () => {
      if (adID) {
        const res = await getAdById(adID as string);
        return {
          adds: res.data ? [res.data] : [],
          total: res.data ? 1 : 0,
        };
      } else {
        const res = await getLiveAds(
          page,
          limit,
          keyword
            ? (keyword as string)
            : categoryParams?.[categoryParams.length - 1],
          emirate,
          sort
        );
        return {
          adds: res.data.adds,
          total: res.data.total,
        };
      }
    },
    enabled:
      (!!adID || !!categoryParams?.[categoryParams.length - 1]) &&
      !showFilterData,
  });

  const totalResults = data?.total || 0;

  const { data: adsByCategory, isLoading: adsByCategoryLoading } = useQuery({
    queryKey: [
      adQueries.adsByCategory.key,
      categoryParams?.[categoryParams.length - 1],
    ],
    queryFn: () =>
      getAdsByCategory(categoryParams?.[categoryParams.length - 1] || ""),
    enabled: !!categoryParams?.[categoryParams.length - 1],
  });

  // Compute FilterBody and sanitizedBody
  const FilterBody = useMemo(
    () => ({
      search: toggleSlugOrURI(
        categoryParams?.[categoryParams.length - 1] as string
      ),
      extraFields: { ...filters },
      priceFrom: price.from || 0,
      priceTo: price.to || undefined,
      deal: getRequestBody().deal,
      isFeatured: getRequestBody().isFeatured,
      fromDate: getRequestBody().fromDate,
      toDate: getRequestBody().toDate,
    }),
    [categoryParams, filters, price, getRequestBody]
  );

  // Remove undefined fields
  const sanitizedBody = useMemo(
    () =>
      Object.entries(FilterBody).reduce(
        (acc, [key, value]) => {
          if (value !== undefined) {
            acc[key] = value;
          }
          return acc;
        },
        {} as Record<string, any>
      ),
    [FilterBody]
  );

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [adQueries.filterAds.key, page, limit, sanitizedBody],
    mutationFn: () => getFilteredAds(page, limit, sanitizedBody),
    onSuccess: (data) => {
      setFilteredData(data.data.adds);
      setFilterTotalResult(data.data.total);
    },
  });

  const debouncedMutate = debounce(() => {
    mutateAsync();
  }, 1000); // 1000ms debounce

  useEffect(() => {
    if (Object.keys(filters).length > 0 || price.from || price.to) {
      setShowFilterData(true);
      debouncedMutate();
    } else {
      setShowFilterData(false);
      setFilteredData([]);
    }
  }, [filters, price, page, limit]);

  useEffect(() => {
    resetFilters();
  }, []);

  if (categoryParams?.includes("undefined")) return <InvalidCategoryCard />;

  return (
    <main>
      <Separator />
      <div
        className={cn(
          " container max-w-[1280px] mx-auto w-full flex border-secondary-10 px-space-4 min-[1300px]:px-0 gap-gutter-spacious"
        )}
      >
        {!adID && (
          <div className={cn("hidden lg:block", adID && "hidden")}>
            <Filters
              totalResults={totalResults}
              price={price}
              setPrice={setPrice}
              loading={isFetching}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              fields={(data?.adds?.[0]?.category.fields as any) || []}
            />
          </div>
        )}

        <div
          className={cn(
            "w-full lg:w-[calc(100%-250px)] ",
            (adID || totalResults === 0) && "lg:w-full"
          )}
        >
          <SearchHeader
            isProduct={adID ? true : false}
            totalAds={!adID ? data?.adds.length : data?.adds ? 1 : 0}
          />
          {!adID ? (
            <div className="space-y-gutter-default w-full">
              <div className="space-y-gutter-default border-b border-secondary-10 pb-gutter-spacious">
                <ListActionBar
                  loading={isFetching || isPending}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  fields={(data?.adds?.[0]?.category.fields as any) || []}
                />

                <FilterActionBar price={price} setPrice={setPrice} />

                <ListViewSwitcher
                  data={showFilterData ? filteredData : data?.adds || []}
                  isLoading={isFetching || isPending}
                  error={error}
                />
              </div>

              {totalResults > 0 && (
                <ResultPagination
                  page={page}
                  limit={limit}
                  totalResults={
                    showFilterData ? filterTotalResult : totalResults
                  }
                  onPageChange={(newPage) => setPage(newPage)}
                />
              )}

              {adsByCategory?.data.adds &&
                adsByCategory?.data.adds.length > 0 && (
                  <div className="mt-gutter-spacious w-full">
                    <CategoryCarousel
                      loading={adsByCategoryLoading}
                      viewAllLink="/"
                      products={adsByCategory?.data.adds || []}
                      title="Related Products"
                      showViewAll={false}
                    />
                  </div>
                )}
            </div>
          ) : (
            <ProductDetailPage
              isLoading={isFetching}
              data={adID ? data?.adds[0] : data?.adds[0]}
            />
          )}
        </div>
      </div>
    </main>
  );
};

export default Page;
