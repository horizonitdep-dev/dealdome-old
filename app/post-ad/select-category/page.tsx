"use client";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import { homeQueries } from "@/react-queries/home";
import { getHomeData } from "@/app/api/home";
import { useQuery } from "@tanstack/react-query";
import ErrorMessage from "@/components/error-message";

export default function SelectCategoryPage() {
  const {
    data,
    isFetching: isLoading,
    error,
  } = useQuery({
    queryKey: [homeQueries.home.key], // include in key for caching per user
    queryFn: () => getHomeData(),
  });

  if (isLoading)
    return (
      <div className="max-w-md mx-auto space-y-space-4 py-4">
        <Skeleton className="mx-auto h-11 w-full" />
        <Skeleton className="h-7 w-5/6 mx-auto" />
        <div className="grid grid-cols-2 md:grid-cols-3 borderplace-content-center gap-gutter-condensed w-fit justify-items-center mx-auto">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton className="size-[150px]" key={index} />
          ))}
        </div>
      </div>
    );
  if (error)
    return (
      <ErrorMessage
        className="text-5xl"
        errorTitle={"Failed to load categories"}
        message="Please try again later"
      />
    );

  // Filter categories on the client side
  // const categories =
  //   data?.data?.categories.filter((category) => !category.parentID) || [];

  return (
    <main className="py-space-5 max-[1300px]:px-space-4 px-0 w-full">
      <div className="text-center mb-10">
        <h1 className="text-2xl font-bold mb-2">
          Hello, what are you listing today?
        </h1>
        <p className="text-muted-foreground">
          Select the area that best suits your ad
        </p>
      </div>

      <div className="grid grid-cols-2 place-content-center justify-center md:grid-cols-3 borderplace-content-center gap-gutter-condensed w-fit justify-items-center mx-auto">
        {// isLoading
        // ? Array.from({ length: 6 }, (_, index) => (
        //     <Skeleton className="size-[150px]" key={index} />
        //   ))
        //   :
        data?.data.categoryList?.map((category, i) => (
          <Link key={i} href={`/post-ad/${category.name}`}>
            <Card className="cursor-pointer transition-colors w-fit">
              <CardContent className="flex flex-col transition-all gap-gutter-condensed items-center justify-center size-[170px] hover:bg-primary-30 rounded-lg">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={150}
                  height={150}
                />
                <span className="font-medium text-center font-inter capitalize text-sm">
                  {category.name}
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
