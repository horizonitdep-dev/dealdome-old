"use client";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";
import { useRouter } from "nextjs-toploader/app";
import { useQuery } from "@tanstack/react-query";
import { bannerQueries } from "@/react-queries/banner";
import { getBanner } from "@/app/api/banner";
import { Skeleton } from "@/components/ui/skeleton";

const FeaturedAdBanner = () => {
  const router = useRouter();
  const { data: banner, isFetching } = useQuery({
    queryKey: [bannerQueries.banner.key],
    queryFn: () => getBanner("featured-ad"),
  });

  if (isFetching) {
    return (
      <Skeleton className="w-full h-[200px] md:h-[360px] container mx-auto  max-w-[1280px]" />
    );
  }
  return (
    <div className="container max-w-[1280px]  px-space-4 min-[1300px]:px-0 mx-auto relative h-[200px] md:h-[360px] w-full overflow-hidden">
      <div
        key={banner?.data.banners[0]._id}
        className=" h-[200px] md:h-full w-full shrink-0 relative"
      >
        <Image
          src={banner?.data.banners[0].image || "/placeholder.svg"}
          alt={banner?.data.banners[0].title || "Banner"}
          width={1200}
          height={400}
          // placeholder="blur"
          // blurDataURL={slide.blurDataURL}
          className="h-full w-full 
          rounded-lg object-center
          object-cover"
        />
        <div className="absolute top-1/2 -translate-y-1/2  left-6 font-semibold md:left-12 space-y-gutter-condensed">
          <h1 className="songMyung md:text-4xl md:font-medium capitalize">
            {banner?.data.banners[0].title}
          </h1>
          <p className="text-body1 md:text-h2 font-medium">
            {banner?.data.banners[0].content}
          </p>
          <Button
            className="bg-black h-8 md:h-fit text-xs  px-5 md:px-7 md:text-h2 font-medium text-white hover:bg-black/70"
            onClick={() =>
              router.push(`/categories/${banner?.data.banners[0].callToAction}`)
            }
          >
            Explore Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FeaturedAdBanner;
