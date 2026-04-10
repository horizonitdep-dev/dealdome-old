/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import CategoryCarousel from "@/components/common/categories-carousel";
import Filters from "@/components/common/filter";
import ResultPagination from "@/components/common/result-pagination";
import React, { useEffect, useMemo, useState } from "react";
import ListActionBar from "@/components/common/list-action-bar";
import FilterActionBar from "@/components/common/filter-action-bar";
import { useParams, useSearchParams } from "next/navigation";
import { SearchHeader } from "@/app/(homePage)/components/search-bar";
import { Category } from "@/types/categories";
import { useFilterStore } from "@/store/filter";
import ListViewSwitcher from "@/app/categories/[...categories]/components/list-view-switcher";
import { cn, debounce } from "@/lib/utils";
import { useMutation, useQuery } from "@tanstack/react-query";
import { adQueries } from "@/react-queries/ad";
import { getAdsByCategory, getFilteredAds, getLiveAds } from "@/app/api/ad";
import { AD } from "@/interfaces/ad";
const Page = () => {
  const { categories: categoryParams } = useParams();
  const searchParams = useSearchParams();
  const [fields, setFields] = useState<Category["fields"]>([]);
  const keyword = searchParams.get("keyword");
  const [showFilterData, setShowFilterData] = useState(false);
  const [filteredData, setFilteredData] = useState<AD[]>([]);
  const [filterTotalResult, setFilterTotalResult] = useState(0);
  const [price, setPrice] = useState<{
    from: number | null;
    to: number | null;
  }>({ from: null, to: null });
  const [page, setPage] = useState(1);
  const limit = 12;
  const { filters, getRequestBody, resetFilters } = useFilterStore(
    (state) => state
  );

  const {
    data: liveAds,
    isLoading: liveAdsLoading,
    error,
  } = useQuery({
    queryKey: [adQueries.getLiveAds.key, page, limit, keyword],
    queryFn: () =>
      getLiveAds(
        page,
        limit,
        keyword
          ? decodeURIComponent(keyword as string)
          : categoryParams?.[categoryParams.length - 1]
      ),
    enabled: !!(keyword && keyword?.length >= 3) && !showFilterData,
  });

  const totalResults = liveAds?.data.total || 0;

  useEffect(() => {
    const adWithFields = liveAds?.data?.adds.find(
      (ad) => ad?.category?.fields.length > 0
    );
    if (adWithFields?.category?.fields) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      setFields(adWithFields.category.fields as any[]);
    }
  }, [liveAds]);

  const { data: adsByCategory, isLoading: adsByCategoryLoading } = useQuery({
    queryKey: [adQueries.adsByCategory.key, page, limit, keyword],
    queryFn: () =>
      getAdsByCategory(categoryParams?.[categoryParams.length - 1] || ""),
    enabled: !!categoryParams?.[categoryParams.length - 1],
  });

  // Compute FilterBody and sanitizedBody
  const FilterBody = useMemo(
    () => ({
      search: categoryParams?.[categoryParams.length - 1],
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
    mutationKey: [adQueries.filterAds.key],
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

  return (
    <div className="container max-w-[1280px] mx-auto w-full flex gap-gutter-spacious border-t border-secondary-10 px-space-4 min-[1300px]:px-0">
      <div className="hidden lg:block">
        <Filters
          totalResults={totalResults}
          setPrice={setPrice}
          price={price}
          loading={liveAdsLoading}
          fields={fields || []}
        />
      </div>
      <div
        className={cn(
          "w-full lg:w-[calc(100%-250px)]",
          totalResults === 0 && "lg:w-full"
        )}
      >
        <SearchHeader
          relatedCategories={liveAds?.data.adds[0]?.relatedCategories}
          totalAds={liveAds?.data.adds.length}
        />

        <div className="space-y-gutter-default w-full">
          <div className="space-y-gutter-default border-b border-secondary-10 pb-gutter-spacious">
            <ListActionBar
              loading={liveAdsLoading}
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              fields={(liveAds?.data?.adds?.[0]?.category.fields as any) || []}
            />

            <FilterActionBar price={price} setPrice={setPrice} />

            <ListViewSwitcher
              data={showFilterData ? filteredData : liveAds?.data.adds || []}
              isLoading={liveAdsLoading || isPending}
              error={error}
            />
          </div>

          {totalResults > 0 && (
            <ResultPagination
              page={page}
              limit={limit}
              totalResults={showFilterData ? filterTotalResult : totalResults}
              onPageChange={(newPage) => setPage(newPage)}
            />
          )}
          <div className="mt-gutter-spacious w-full">
            <CategoryCarousel
              loading={adsByCategoryLoading}
              viewAllLink="/"
              products={adsByCategory?.data.adds || []}
              title="Related Products"
              showViewAll={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
