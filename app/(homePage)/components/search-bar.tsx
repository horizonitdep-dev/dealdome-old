"use client";
import { ChevronDown, SearchIcon } from "lucide-react";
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
import { useParams } from "next/navigation";
import { useDebounce } from "@/hooks/use-debounce";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryParam } from "@/hooks/use-add-query-param";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "nextjs-toploader/app";
import { useQuery } from "@tanstack/react-query";
import { locationQueries } from "@/react-queries/location";
import { getEmirates } from "@/app/api/location";
import { getCategories } from "@/app/api/category";
import { categoriesQueries } from "@/react-queries/categories";
import { getAdsWithKeyword } from "@/app/api/ad";
import { adQueries } from "@/react-queries/ad";
import { toast } from "sonner";

export function SearchHeader({
  totalAds,
  isProduct,
  relatedCategories,
  className,
}: {
  totalAds?: number;
  isProduct?: boolean;
  relatedCategories?: string[];
  className?: string;
}) {
  const [city, setCity] = useState("");
  const { keyword } = useParams();
  const [keywordQuery, setKeywordQuery] = useState(
    decodeURIComponent((keyword as string) || "")
  );
  const { categories: categoryParams } = useParams();
  const { setQueryParam } = useQueryParam();
  const [isFocused, setIsFocused] = useState(false);
  const router = useRouter();
  const debouncedKeyword = useDebounce(keywordQuery, 300); // 300ms debounce

  const { data, error, isFetching } = useQuery({
    queryKey: [adQueries.adKeyword.key],
    queryFn: () => getAdsWithKeyword(debouncedKeyword),
    enabled: debouncedKeyword.length >= 3,
  });

  const { data: emirates } = useQuery({
    queryKey: [locationQueries.emirates.key],
    queryFn: getEmirates,
  });

  const { data: category } = useQuery({
    queryKey: [categoriesQueries.categories.key],
    queryFn: () => getCategories(),
  });

  const transformCategories = useMemo(() => {
    if (!category?.data?.categories) return [];

    const categories = category.data.categories;

    // Group categories by parentID
    const categoryMap = categories.reduce(
      (acc, cat) => {
        if (cat?.parentID) {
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

  return (
    <form
      onSubmit={handleSearch}
      className={cn(
        "container  max-w-[1280px] mx-auto min-[1300px]:px-0 flex flex-1 py-space-5 gap-space-5",
        className
      )}
    >
      <Select
        onValueChange={(val) => {
          setCity(val);
          setQueryParam("emirate", val);
        }}
        value={city}
      >
        <SelectTrigger className="text-secondary-40 hidden md:flex w-fit text-h3 border-0 px-0 shadow-none">
          <SelectValue placeholder="All Cities (UAE)" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={"uae"}>All Cities (UAE)</SelectItem>
          {emirates?.data?.map((city) => (
            <SelectItem key={city} value={city}>
              {city}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="w-full search-container">
        <div className=" flex flex-1 space-2 px-dynamic text-[#6F6F6F] items-center border border-[#6F6F6F] rounded-lg relative">
          <div className="w-full flex gap-0 items-center md:relative flex-1">
            <SearchIcon size={15} />

            <input
              onFocus={() => {
                setIsFocused(true);
              }}
              value={keyword}
              onChange={(e) => setKeywordQuery(e.target.value)}
              type="search"
              placeholder="Search for anything"
              className="w-full placeholder:text-[#6F6F6F] shadow-none tracking-wide text-[#6F6F6F] px-2 outline-hidden h-11 text-sm"
            />

            {(isFocused ?? keywordQuery) && (
              <div
                className={cn(
                  "w-full max-h-[300px] overflow-y-auto flex py-space-3 flex-col rounded-b-lg bg-white absolute z-50 top-full  md:-left-2 right-0 border shadow-xs opacity-100 transition-all"
                )}
              >
                {error ? (
                  <h3 className="font-semibold capitalize text-primary-60 text-center">
                    {error?.message || "Something went wrong"}
                  </h3>
                ) : data?.data && data?.data?.length > 0 ? (
                  data?.data?.map((ad, i) => (
                    <Link
                      key={i}
                      href={`/search/${
                        ad.category
                      }?keyword=${decodeURIComponent(ad.name)}`}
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
                ) : isFetching ? (
                  <div className="space-y-space-3 px-3">
                    <Skeleton className="w-full h-12" />
                    <Skeleton className="w-full h-12" />
                    <Skeleton className="w-full h-12" />
                  </div>
                ) : (
                  <div className="px-4 py-2 text-gray-500">
                    No results found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Categories Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="max-[450px]:hidden flex items-center px-4 h-11 text-[#6F6F6F] hover:text-gray-900 transition-colors outline-none border-none bg-transparent text-sm font-normal data-[state=open]:text-gray-900 cursor-pointer ">
              All Categories
              <ChevronDown
                size={16}
                className="ml-2 transition-transform data-[state=open]:rotate-180"
              />
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-full max-w-4xl p-6 mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 overflow-y-auto h-fit max-h-[800px]"
              align="end"
              sideOffset={4}
            >
              {transformCategories?.map((mainCategory) => (
                <ListItem
                  key={mainCategory.title}
                  title={mainCategory.title}
                  className="w-[200px]"
                >
                  <div className="mt-3 space-y-2">
                    {mainCategory?.categories?.slice(0, 5)?.map((category) => (
                      <Link
                        key={category}
                        href={`/categories/${mainCategory.title.toLowerCase()}/${category.toLowerCase()}`}
                        className={cn(
                          "block text-secondary-30 hover:text-primary-50 text-sm truncate transition-colors capitalize"
                        )}
                      >
                        {category}
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/categories/${mainCategory.title.toLowerCase()}`}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mt-3 font-medium text-sm transition-all group"
                  >
                    {mainCategory.allLink}
                  </Link>
                </ListItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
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
                    href={`/categories/${category}`}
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
                  ? toggleSlugOrURI(categoryParams?.[categoryParams.length - 1]) // Join and decode
                  : toggleSlugOrURI(categoryParams)}{" "}
                {/* Handle non-array case */}
              </h1>
            )}
          </>
        )}
      </div>

      <Button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 font-normal text-white w-[96px] h-11 rounded-sm"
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
