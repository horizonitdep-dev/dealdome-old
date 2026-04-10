"use client";
import { getHomeData } from "@/app/api/home";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { homeQueries } from "@/react-queries/home";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopCategories = () => {
  const { data, isFetching } = useQuery({
    queryKey: [homeQueries.home.key], // include in key for caching per user
    queryFn: () => getHomeData(),
  });

  const categoriesSequence = [
    "Real Estate",
    "Vehicles",
    "Home & Kitchen",
    "Fashion & Beauty",
    "Classified",
    "Industrial Equipment",
    "Local Services",
  ];

  // Create placeholder objects for missing categories
  const completeCategories = categoriesSequence.map((name) => {
    const foundCategory = data?.data.categoryList.find(
      (cat) => cat.name.trim().toLowerCase() === name.trim().toLowerCase()
    );

    return (
      foundCategory || {
        _id: name, // Use name as a temporary unique key
        name,
        bgColor: "#e0e0e0", // Default color
        image: "", // Empty image
      }
    );
  });

  return (
    <div
      className="
    my-gutter-default space-y-space-6"
    >
      <h1 className="font-sf-pro font-bold text-[26px]">
        Top Categories on Deal Dome
      </h1>
      <div className="py-space-4 flex justify-between gap-gutter-default overflow-x-auto snap-x snap-mandatory">
        {isFetching
          ? Array.from({ length: 6 }).map((_, i) => (
              <Skeleton
                className="min-w-[180px] h-[180px] whitespace-nowrap rounded-full"
                key={i}
              />
            ))
          : completeCategories?.slice(0, 6)?.map((category) => (
              <Link
                href={`/categories/${category.name}`}
                key={category._id}
                className="snap-center w-fit space-y-space-2 group/item"
              >
                <div
                  className={cn(
                    "size-[180px] flex justify-center items-center rounded-full "
                  )}
                  style={{ background: category.bgColor }}
                >
                  {category.image ? (
                    <Image
                      unoptimized
                      width={140}
                      height={140}
                      src={category.image}
                      alt={category.name}
                      className="group-hover/item:scale-105 transition-all duration-300"
                    />
                  ) : (
                    <p className="text-sm font-medium text-gray-600">
                      {category.name}
                    </p>
                  )}
                </div>
                <p className="font-sf-pro font-medium group-hover/item:text-primary text-center capitalize">
                  {category.name}
                </p>
              </Link>
            ))}
      </div>
    </div>
  );
};

export default TopCategories;
