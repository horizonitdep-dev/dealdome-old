/* eslint-disable @typescript-eslint/no-explicit-any */
import { Separator } from "@/components/ui/separator";
import ProductDescription from "./product-description";
import ProductCondition from "./product-condition";
import ProductHeader from "./product-header";
import ProductDetails from "./product-details";
import ProductGallery from "./product-gallery";
import ProductLocation from "./product-location";
import CategoryCarousel from "@/components/common/categories-carousel";

import ProductSellerCard from "./product-seller-card";
import { LiveAD } from "@/types/ad";
import { cn, formatTimestamp, toggleSlugOrURI } from "@/lib/utils";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React, { useEffect, useRef, useState } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { CornerUpLeft, Loader } from "lucide-react";
import ImageGalleryDialog from "./gallery-dialog";
import { useRouter } from "nextjs-toploader/app";
import { useMutation, useQuery } from "@tanstack/react-query";
import { addInterest } from "@/app/api/interests";
import { interestsQueries } from "@/react-queries/interests";
import { InterestPayload } from "@/interfaces/interests";
import { adQueries } from "@/react-queries/ad";
import { searchAds } from "@/app/api/ad";
import { useUserSessionStore } from "@/store/user-session";
import ProductFeatures from "./product-amenitites";

export function ProductDetailPage({
  data,
  isLoading,
}: {
  data: LiveAD | any;
  isLoading: boolean;
}) {
  const { categories: categoryParams } = useParams();
  const { user } = useUserSessionStore((s) => s);

  const [showImageDialog, setShowImageDialog] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const adID = searchParams.get("id");
  // Get the current categorories params from URL
  const pathSegments = ((categoryParams as string[]) || []).map((segment) =>
    decodeURIComponent(segment)
  );

  const { data: relatedCategoryAds } = useQuery({
    queryKey: [adQueries.searchAds.key, data?.category?.name], // include keyword in key
    queryFn: () => searchAds(decodeURIComponent(data?.category?.name)),
    enabled: !!data?.category?.name, // only run when keyword is truthy
  });

  const hasAddedInterest = useRef(false);

  useEffect(() => {
    if (!adID || !user || hasAddedInterest.current) return;

    mutateAddInterest({
      itemId: adID,
      userId: user?._id,
      category: pathSegments[pathSegments.length - 2],
      itemType: adID ? "ad" : "product",
    });

    hasAddedInterest.current = true;
  }, [adID, user]);

  const { mutate: mutateAddInterest } = useMutation({
    mutationKey: [interestsQueries.addInterest.key],
    mutationFn: (data: InterestPayload) => addInterest(data),
  });

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader className="animate-spin" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  const amenities = Object?.entries(data?.extraFields ?? {})?.find(
    ([key]) => key === "amenities"
  )?.[1];

  function getArrayFields(obj: any) {
    return Object.entries(obj)
      .filter(([, value]) => Array.isArray(value))
      .map(([name, values]) => ({ name, values }));
  }

  const arrayFieldsList = getArrayFields(data?.extraFields);

  return (
    <div className="min-h-screen w-full space-y-gutter-default">
      <Breadcrumb className="hidden lg:block max-w-fit">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink
              onClick={() => router.back()}
              className="text-primary flex items-center gap-1 hover:text-primary cursor-pointer"
              // href="/post-ad/select-category"
            >
              <CornerUpLeft size={16} />
              Back to search Results
            </BreadcrumbLink>
          </BreadcrumbItem>
          {pathSegments.map((segment, i) => (
            <BreadcrumbItem key={i}>
              <BreadcrumbSeparator />
              <BreadcrumbLink href={`/categories/${segment}}`}>
                <BreadcrumbPage
                  className={cn(
                    " font-sf-pro text-[14px] text-secondary-30 capitalize",
                    pathSegments.length - 1 === i && "text-primary"
                  )}
                >
                  {toggleSlugOrURI(segment)}
                </BreadcrumbPage>
              </BreadcrumbLink>
            </BreadcrumbItem>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
      <ImageGalleryDialog
        isOpen={showImageDialog}
        setIsOpen={setShowImageDialog}
        images={data?.images}
        title={data?.title}
      />
      <ProductGallery
        alt={data?.title}
        aspectRatio="square"
        openImageDialog={() => setShowImageDialog(true)}
        className="h-[300px] md:h-[400px]"
        images={data?.images}
      />

      <div className="flex flex-col md:flex-row gap-space-4 items-start">
        <div className="w-full md:w-3/5">
          <ProductHeader
            itemID={data?._id}
            price={data?.price}
            title={data?.title}
            postedOn={data?.createdAt}
          />
          <ProductCondition extraFields={data?.extraFields} />

          <Separator className="mb-gutter-default" />
          <ProductDetails extraFields={data?.extraFields} />

          <Separator className="my-gutter-default" />
          <ProductDescription description={data?.description} />
          <Separator className="my-gutter-default" />
          {arrayFieldsList.length! &&
            arrayFieldsList
              .filter(({ name }) => name !== "amenities")
              .map(({ name, values }) => (
                <div key={name} className="w-full ">
                  <ProductFeatures name={name} values={values as string[]} />
                  <Separator className="my-gutter-default" />
                </div>
              ))}

          {amenities && (
            <>
              <ProductFeatures
                name={"Ammenities"}
                values={amenities as string[]}
              />
              <Separator className="my-gutter-default" />
            </>
          )}
          {data?.location && (
            <ProductLocation
              userId={data?.owner._id}
              location={{
                coordinates:
                  data?.location.coordinates || data?.extraFields.location, // [lng, lat]
                address:
                  data?.location?.area +
                  ", " +
                  data?.location?.city +
                  ",  " +
                  data?.location?.state +
                  ",  " +
                  data?.location?.country,
              }}
            />
          )}
        </div>
        <div className="w-full min-[450px]:max-w-[335px] flex flex-col gap-space-4">
          <ProductSellerCard
            adDetails={data}
            isVerified={true}
            connectionTypes={data?.connectionTypes}
            joinedOn={formatTimestamp?.(data?.owner.createdAt)}
            owner={data?.owner}
            memberSince={formatTimestamp?.(data?.owner.createdAt)}
            userName={data?.owner.firstName + " " + data?.owner.lastName}
          />
        </div>
      </div>
      <CategoryCarousel
        products={
          relatedCategoryAds?.data?.adds?.filter((ad) => ad._id !== adID) || []
        }
        title="Related Products"
        viewAllLink={`/categories/${pathSegments.slice(0, -1).join("/")}`}
      />
    </div>
  );
}
