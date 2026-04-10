"use client";
import { ChevronDown, MoveRight, SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { cn, toggleSlugOrURI, toReadableFormat } from "@/lib/utils";

import Link from "next/link";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { Skeleton } from "./ui/skeleton";
import useSWR from "swr";
import { GetAdResponseType } from "@/types/ad";
import { useDebounce } from "@/hooks/use-debounce";
import { fetcher } from "@/helpers/swr";
import { CategoriesApiResponse } from "@/types/categories";
import { toast } from "sonner";
import { useQueryParam } from "@/hooks/use-add-query-param";
import { useQuery } from "@tanstack/react-query";
import { locationQueries } from "@/react-queries/location";
import { getEmirates } from "@/app/api/location";

export function SearchHeader({
  totalAds,
  isProduct,
  relatedCategories,
}: {
  totalAds?: number;
  isProduct?: boolean;
  relatedCategories?: string[];
}) {
  const path = usePathname();
  const { setQueryParam } = useQueryParam();
  const [city, setCity] = useState("");
  const [open, setOpen] = useState(false);
  const searchParams = useSearchParams();
  const keywordQuery = searchParams.get("keyword");
  const { categories: categoryParams } = useParams();
  const [keyword, setKeyword] = useState(keywordQuery || "");
  const [isFocused, setIsFocused] = useState(false);
  const debouncedKeyword = useDebounce(keywordQuery, 500); // 300ms debounce

  const { data: emirates } = useQuery({
    queryKey: [locationQueries.emirates.key],
    queryFn: getEmirates,
  });

  const { data, error, isLoading } = useSWR<GetAdResponseType>(
    keywordQuery && debouncedKeyword && debouncedKeyword.length >= 3
      ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/ad/keyword/${encodeURIComponent(
          debouncedKeyword
        )}`
      : null,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      revalidateIfStale: false,
      dedupingInterval: 300000, // 5 minutes
    }
  );

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(".search-container")) {
        setIsFocused(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const router = useRouter();

  const { data: category } = useSWR<CategoriesApiResponse>(
    `${process.env.NEXT_PUBLIC_BACKEND_URL}/categories`,
    fetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      revalidateIfStale: false,
      dedupingInterval: 300000, // 5 minutes
    }
  );

  const transformCategories = useMemo(() => {
    if (!category?.data?.categories) return [];

    const categories = category.data.categories;

    // Group categories by parentID
    const categoryMap = categories.reduce(
      (acc, cat) => {
        if (cat.parentID) {
          acc[cat.parentID] = acc[cat.parentID] || [];
          acc[cat.parentID].push(cat);
        }
        return acc;
      },
      {} as Record<string, typeof categories>
    );

    // Map parent categories with their respective children
    return categories
      .filter((cat) => !cat.parentID)
      .map((parent) => ({
        title: parent.name,
        icon: parent.icon || null,
        categories: categoryMap[parent._id]?.map((child) => child.name) || [],
        allLink: `All in ${parent.name}`,
      }));
  }, [category]);

  const handleSearch = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      if (!keywordQuery) return toast.info("Enter keyword to search");
      router.push(
        `/search/${toggleSlugOrURI(keywordQuery)}?keyword=${toggleSlugOrURI(
          keywordQuery
        )}`
      );
    },
    [keywordQuery]
  );

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        "flex w-full py-space-5 items-start gap-5",
        path == "/" && "border-b border-(--secondary-10)"
      )}
    >
      <Select
        onValueChange={(val) => {
          setCity(val);
          setQueryParam("emirate", val);
        }}
        value={city}
      >
        <SelectTrigger className="hidden md:flex w-fit text-h3 font-normal border-0 px-0 shadow-none">
          <SelectValue placeholder="All Cities (UAE)" />
        </SelectTrigger>
        <SelectContent>
          {/* <SelectItem value={"uae"}>All Cities (UAE)</SelectItem> */}
          {emirates?.data?.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="w-full search-container ">
        <div className="flex flex-1 space-2 px-dynamic text-[#6F6F6F] items-center border border-(--secondary-10) rounded-lg relative">
          <div className="flex gap-0 items-center relative flex-1">
            <SearchIcon size={14} />
            <input
              value={keyword}
              onFocus={() => {
                setIsFocused(true);
              }}
              onChange={(e) => setKeyword(e.target.value)}
              type="search"
              placeholder="Search for anything"
              className="w-full placeholder:text-[#6F6F6F] shadow-none tracking-wide text-[#6F6F6F] px-2 border-none outline-hidden h-10 text-sm"
            />
            {(isFocused ?? keyword) && (
              <div
                className={cn(
                  "w-full max-h-[300px] overflow-y-auto flex py-space-3 flex-col rounded-b-lg bg-white absolute z-50 top-full -left-2 right-0 border shadow-xs opacity-100 transition-all"
                )}
              >
                {error ? (
                  <h3 className="font-semibold capitalize text-primary-60 text-center">
                    {error.message || error || "Something went wrong"}
                  </h3>
                ) : data?.data && data?.data?.length > 0 ? (
                  data?.data?.map((ad, i) => (
                    <Link
                      key={i}
                      href={`/search/${ad.category}?keyword=${ad.name}`}
                      className="capitalize hover:bg-primary-10 w-full rounded-md px-4 py-2 text-sm font-medium hover:text-primary flex justify-between items-center transition-all"
                    >
                      <div>
                        <p className="font-semibold">{ad.name}</p>
                        <span className="pt-space-3 text-xs">
                          {toReadableFormat(ad.category)}
                        </span>
                      </div>

                      <span className=" font-semibold">Ad {ad.adCount}</span>
                    </Link>
                  ))
                ) : isLoading ? (
                  <div className="space-y-space-3">
                    <Skeleton className="w-full h-10" />
                    <Skeleton className="w-full h-10" />
                    <Skeleton className="w-full h-10" />
                  </div>
                ) : (
                  <div className="px-4 py-2 text-gray-500">
                    No results found
                  </div>
                )}
              </div>
            )}
          </div>

          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger className="w-fit shadow-none outline-hidden border-none text-h3 text-[#6F6F6F] font-normal flex items-center px-0 data-[state=open]:text-primary-80">
              All Categories
              <ChevronDown size={16} className="data-[state=open]:rotate-180" />
            </PopoverTrigger>
            <PopoverContent
              align="center"
              side="bottom"
              className=" grid w-5/6 space-2 gap-dynamic p-4 sm:w-fit sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 overflow-y-auto max-h-dvh mr-3 mt-2 border border-(--secondary-10)"
            >
              {transformCategories?.map((mainCategory) => (
                <ListItem key={mainCategory.title} title={mainCategory.title}>
                  <div className=" mt-2 space-y-2">
                    {mainCategory?.categories?.slice(0, 5)?.map((category) => (
                      <Link
                        key={category}
                        href={`/${mainCategory.title.toLowerCase()}/${category.toLowerCase()}`}
                        className="block text-h3 font-normal text-secondary-20 hover:text-primary-50 transition-colors capitalize"
                      >
                        {category}
                      </Link>
                    ))}
                    {/* <Link
                    href={`/categories/${mainCategory.allLink}`}
                    className="flex items-center whitespace-nowrap gap-1 px-space-3 mt-2 text-(--primary-50) hover:gap-space-4 transition-all "
                  >
                    {mainCategory.allLink} <ArrowRightIcon size={16} />
                  </Link> */}
                  </div>
                  <Link
                    href={`/${mainCategory.title}`}
                    className="flex items-center gap-gutter-condensed text-primary-50 mt-space-3 font-semibold text-xs hover:gap-gutter-default transition-all"
                  >
                    {mainCategory.allLink}
                    <MoveRight />
                  </Link>
                </ListItem>
              ))}
            </PopoverContent>
          </Popover>
        </div>

        {relatedCategories && !isProduct && (
          <>
            <div className="my-space-2 hidden sm:flex items-center gap-2">
              <h3 className="font-sf-pro text-h3 font-normal text-secondary-20">
                Related:
              </h3>
              <div className="flex items-center gap-space-4 w-full">
                {relatedCategories.map((category) => (
                  <Link
                    key={category}
                    href={`/${category}`}
                    className="capitalize font-sf-pro font-normal text-h4 text-primary whitespace-nowrap"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>

            {categoryParams && totalAds && (
              <h1 className="font-medium capitalize text-h2 mt-space-5">
                {totalAds}+ Ads for{" "}
                {Array.isArray(categoryParams)
                  ? toReadableFormat(
                      categoryParams?.[categoryParams.length - 1]
                    ) // Join and decode
                  : toReadableFormat(categoryParams)}{" "}
                {/* Handle non-array case */}
              </h1>
            )}
          </>
        )}
      </div>

      <Button
        type="submit"
        className="bg-primary hover:bg-primary-60 font-normal px-space-5 rounded-sm text-white"
      >
        Search
      </Button>
    </form>
  );
}

const ListItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    title: string;
    icon?: React.ReactNode;
  }
>(({ className, title, icon, children, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "w-fit  group relative rounded-md p-3 transition-colors",
        "hover:bg-accent focus:outline-hidden focus:bg-accent",
        className
      )}
      {...props}
    >
      <h3 className="flex items-center gap-3 text-base font-semibold text-secondary-30 capitalize">
        {icon && <span className="text-(--primary-50)">{icon}</span>}
        {title}
      </h3>
      {children}
    </div>
  );
});
ListItem.displayName = "ListItem";
