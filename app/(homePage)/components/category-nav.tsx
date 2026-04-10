/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ImageOff } from "lucide-react";

import { BannerCarousel } from "./banner-carousel";
import { Banner } from "@/types/banner";
import TopCategories from "./top-categories";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import { homeQueries } from "@/react-queries/home";
import { getHomeData } from "@/app/api/home";
import { SubCategoryList } from "@/interfaces/home";

export function CategoryNav({ banners }: { banners: Banner[] }) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState<number | null>(
    null
  );

  const { data, isFetching: isLoading } = useQuery({
    queryKey: [homeQueries.home.key], // include in key for caching per user
    queryFn: () => getHomeData(),
  });

  const categories = data?.data.categoryList;

  const subCategories =
    activeCategoryIndex !== null &&
    data?.data.subCategoryList?.find(
      (category) =>
        category.category.trim().toLowerCase() ===
        categories?.[activeCategoryIndex]?.name.trim().toLowerCase()
    );

  return (
    <div className="container max-w-[1280px] mx-auto px-space-4 min-[1300px]:px-0">
      {!isLoading ? (
        <div
          className="relative"
          onMouseLeave={() => setActiveCategoryIndex(null)}
        >
          <nav className="py-space-4 snap-x snap-proximity relative z-20 flex gap-[24px] overflow-x-auto items-center text-[14px] w-full lg:justify-center">
            {categories?.map((category, i) => (
              <Link
                href={`/categories/${category.name}`}
                key={i}
                className={cn(
                  "whitespace-nowrap text-body1 text-secondary-40 capitalize cursor-pointer",
                  activeCategoryIndex == i && "text-primary"
                )}
                onMouseEnter={() => setActiveCategoryIndex(i)}
              >
                {category.name}
              </Link>
            ))}
            <Link
              onMouseEnter={() => setActiveCategoryIndex(null)}
              href={"https://www.hiresgulf.com/"}
              target="_blank"
            >
              Jobs
            </Link>
          </nav>

          {activeCategoryIndex !== null && (
            <div
              key={activeCategoryIndex}
              className="absolute top-full left-1/2 -translate-x-1/2 w-full sm:w-fit rounded-lg bg-white shadow-lg z-30 p-4 overflow-hidden"
            >
              <CategoryCard
                title={categories?.[activeCategoryIndex]?.name as string}
                data={subCategories || undefined}
                image={categories?.[activeCategoryIndex]?.banner || ""}
                isLoading={isLoading}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="my-3 flex gap-3 justify-center items-center">
          {Array.from({ length: 7 }).map((_, i) => (
            <Skeleton key={i} className="h-6 w-1/4 max-w-[125px]" />
          ))}
        </div>
      )}

      <header className="space-y-gutter-spacious">
        <BannerCarousel banners={banners} />
        <TopCategories />
      </header>
    </div>
  );
}
const CategoryCard = ({
  title,
  data,
  image,
  isLoading = true,
  // base64,
}: {
  title: string;
  isLoading?: boolean;
  // base64: string;
  data: SubCategoryList | undefined;
  image: string | StaticImageData;
}) => {
  return (
    <div className="pr-space-4 sm:px-0 w-full sm:min-w-[500px] md:min-w-[700px] lg:min-w-[950px] xl:w-[1111px] flex justify-between flex-col-reverse lg:flex-row items-start gap-gutter-default rounded-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={title + "-content"}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.2 }}
          className="w-full xl:w-1/2 space-y-3"
        >
          <h1 className="font-bold text-h3 capitalize">{title}</h1>
          <div className="w-full gap-x-4 gap-y-6 grid grid-cols-3">
            {isLoading
              ? Array.from({ length: 9 }).map((_, i) => (
                  <Skeleton key={i} className="w-full h-6" />
                ))
              : data?.subCategory?.slice(0, 8)?.map((row, rowIndex: number) => (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-3 gap-gutter-default w-full truncate"
                  >
                    <Link
                      href={`/categories/${title}/${row.name}`}
                      className="text-sm text-gray-600 hover:text-primary transition-all max-w-[100px] capitalize whitespace-nowrap "
                    >
                      {row.name}
                    </Link>
                  </div>
                ))}
            {/* <Link
              href={`/${title}`}
              className="text-sm text-[#FF2FB7] hover:underline transition-all max-w-[100px] capitalize whitespace-nowrap "
            >
              {"Deals"}
            </Link> */}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={title + "-image"}
          initial={{ x: 50 }}
          animate={{ x: 0 }}
          exit={{ x: -50 }}
          transition={{ duration: 0.2 }}
          className={cn(
            "w-full xl:w-[535px] block",
            !image &&
              "flex justify-center items-center bg-secondary-10 h-[180px] rounded-md"
          )}
        >
          {/* Image content remains the same */}
          {!image ? (
            <h3 className="text-center font-semibold text-primary-70 flex items-center gap-2">
              <span className="bg-primary-30 size-8 rounded-full p-2 flex items-center justify-center text-primary-70">
                <ImageOff strokeWidth={2} />
              </span>
              No banner
            </h3>
          ) : (
            <Image
              src={image}
              // blurDataURL={base64}
              // placeholder="blur"
              alt={title}
              className="w-full object-fill rounded-md"
              width={535}
              height={184}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
