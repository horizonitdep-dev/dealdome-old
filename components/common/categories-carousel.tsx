/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "@/components/common/product-card";
import DealProductCard from "./deal-product-card";
import { cn } from "@/lib/utils";
import ProductSkeleton from "../skeletons/product";
import { Skeleton } from "../ui/skeleton";

interface ProductCardProps {
  images: string | string[];
  title: string;
  discount?: number;
  previousPrice?: number;
  productName?: number;
  description: string;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
  truncateLines?: number;
  onClick?: () => void;
}

interface TodaysDealsProps {
  title: string;
  viewAllLink: string;
  viewAllText?: string;
  products: ProductCardProps[];
  carouselOptions?: {
    align?: "start" | "center" | "end";
    slidesToScroll?: number;
    dragFree?: boolean;
    dragThreshold?: number;
    loop?: boolean;
    duration?: number;
  };
  breakpoints?: {
    md?: string;
    lg?: string;
    xl?: string;
  };
  itemClassName?: string;
  previousClassName?: string;
  nextClassName?: string;
  showViewAll?: boolean;
  loading?: boolean;
}

const CategoryCarousel: React.FC<TodaysDealsProps> = ({
  title,
  viewAllLink,
  viewAllText = "View All",
  products,
  loading,
  carouselOptions = {
    align: "start",
    slidesToScroll: 1,
    dragFree: true,
    dragThreshold: 10,
    loop: false,
    duration: 20,
  },
  previousClassName,
  nextClassName,
  showViewAll = true,
}) => {
  return (
    <div
      className={cn(
        "container max-w-[1280px] space-y-space-6 px-space-4 min-[1300px]:px-0 mx-auto  w-full overflow-visible",
        !loading && products && products.length >= 1 && "block"
      )}
    >
      <div
        className={cn(
          "flex items-center justify-between",
          !loading && products.length <= 0 && "hidden"
        )}
      >
        {loading ? (
          <Skeleton className="w-full max-w-[250px] h-9 mt-5" />
        ) : (
          <h1 className={cn("text-[22px] sm:text-[26px] font-bold")}>
            {" "}
            {title}
          </h1>
        )}
        {showViewAll && (
          <Link
            href={viewAllLink}
            className="text-primary-90 font-poppins text-h3 hover:underline font-semibold"
          >
            {viewAllText}
          </Link>
        )}
      </div>

      <Carousel
        opts={carouselOptions}
        className="w-full relative overflow-visible"
      >
        <CarouselContent
          className={cn(
            "sm:gap-[24px] m-0 p-0 pb-gutter-default overflow-visible"
          )}
        >
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <ProductSkeleton key={i} />
              ))
            : products?.map((product: any, index) => {
                return (
                  <CarouselItem
                    key={`${product.title}-${index}`}
                    className="min-w-[250px] w-full basis-1/2 sm:basis-1/5 m-0 "
                  >
                    {product?.deal ? (
                      <DealProductCard
                        discount={product.extraFields.discount_percentage}
                        redirectUrl={`/categories/${product.relatedCategories?.join(
                          "/"
                        )}/${product.title}?id=${product._id}`}
                        {...product}
                      />
                    ) : (
                      <ProductCard
                        title={product.title}
                        description={product.description}
                        redirectUrl={`/categories/${product.relatedCategories?.join(
                          "/"
                        )}/${product.title}?id=${product._id}`}
                        {...product}
                      />
                    )}
                  </CarouselItem>
                );
              })}
        </CarouselContent>

        <CarouselPrevious className={previousClassName} />
        <CarouselNext className={nextClassName} />
      </Carousel>
    </div>
  );
};

export default CategoryCarousel;
