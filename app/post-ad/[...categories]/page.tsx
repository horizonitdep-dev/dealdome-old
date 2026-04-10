/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

import { Ban, MoveLeft } from "lucide-react";
import { Category } from "@/types/categories";

import DynamicForm from "./components/dynamic-form";
import RenderCategories from "./components/render-categories";
import RenderBrands from "./components/render-brands";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import BreadCrumbs from "./components/bread-crumbs";
import DynamicFormDetailsCard from "./components/Dynamic-form-details-card";
import StaticForm from "./components/static-form";
import { usePostAdContext } from "@/contexts/post-ad";
import ReraForm from "./components/rera-form";
import ErrorMessage from "@/components/error-message";

export interface CategoriesApiResponse {
  statusCode: number;
  timestamp: string;
  data: Category[];
}

const AdCreationFlow = () => {
  // const { categories: categoryParams } = useParams();
  const router = useRouter();
  const searchParam = useSearchParams();
  const adId = searchParam.get("id");

  const {
    reraFormData,
    adData,
    currentCategory,
    isLoading,
    error,
    pathSegments,
    showStaticForm,
    brand,
  } = usePostAdContext();

  const isRealEstate = pathSegments?.some(
    (segment) => segment.toLowerCase() === "real estate"
  );
  const shouldShowReraForm = isRealEstate && !reraFormData;

  const getRenderComponent = () => {
    if (isLoading) {
      return (
        <div className="w-full flex flex-col gap-gutter-default px-2 max-w-md my-8 mx-auto">
          <Skeleton className="h-8 w-full" />
          <div className="flex gap-gutter-condensed">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-[100px]" />
            <Skeleton className="h-8 w-[100px]" />
          </div>
          <div className="space-y-space-2">
            {Array.from({ length: 10 }).map((_, index) => (
              <React.Fragment key={index}>
                <Skeleton className="h-14 w-full" />
                <Separator className="w-full" />
              </React.Fragment>
            ))}
          </div>
        </div>
      );
    }

    if (error) {
      return (
        <ErrorMessage
          errorTitle="Failed to load categories"
          className="text-5xl"
        />
      );
    }

    // if (categoryParams?.[categoryParams.length - 1] === "other") {
    //   return <OtherForm />;
    // }

    if (!currentCategory) {
      return (
        <div className="relative flex flex-col gap-gutter-condensed justify-center items-center">
          <span className="size-12 bg-primary-30 flex items-center justify-center rounded-full">
            <Ban className="text-primary" size={30} strokeWidth={4} />
          </span>
          <h1 className="text-primary font-bold text-center capitalize">
            Category not found
            <Button
              size={"icon"}
              variant={"link"}
              onClick={() => router.back()}
              className="absolute left-0 top-0 px-0 font-bold text-3xl"
            >
              <MoveLeft />
            </Button>
          </h1>
        </div>
      );
    }

    // Switch-like logic for mutually exclusive rendering
    if (currentCategory.children?.length > 0) {
      return <RenderCategories currentCategory={currentCategory} />;
    }

    if (shouldShowReraForm) {
      return <ReraForm />;
    }

    if (currentCategory.brands?.length > 0 && !brand) {
      return <RenderBrands currentCategory={currentCategory} />;
    }

    if (adData && showStaticForm) {
      return (
        <>
          {currentCategory.fields?.length > 0 && <DynamicFormDetailsCard />}
          <StaticForm />
        </>
      );
    }

    if (currentCategory.fields?.length <= 0) {
      return (
        <>
          <StaticForm />
        </>
      );
    }

    if (currentCategory.fields?.length > 0) {
      return <DynamicForm id={adId} />;
    }

    return null;
  };

  return (
    <div className="w-full px-space-4">
      <div className="mx-auto w-full max-w-md space-y-gutter-default py-space-4">
        {currentCategory && (
          <>
            <CategoryHeader currentCategory={currentCategory} />
            <BreadCrumbs />
          </>
        )}

        {getRenderComponent()}
      </div>
    </div>
  );
};

export default AdCreationFlow;

// Helper components
const CategoryHeader = ({ currentCategory }: { currentCategory: Category }) => {
  if (!currentCategory) return null;
  const getHeaderText = () => {
    if (currentCategory?.children?.length > 0) {
      return "Now choose the right category for your ad:";
    }
    if (
      currentCategory?.brands?.length > 0 &&
      !currentCategory?.fields?.length
    ) {
      return "Select the brand for your ad:";
    }
    if (currentCategory?.fields?.length > 0) {
      return "Enter the input field required for Posting your Ad";
    }
    // return "No header text available"; // Fallback if none of the conditions are met
    return null;
  };

  return (
    <h1 className="text-center text-lg sm:text-2xl font-bold">
      {getHeaderText()}
    </h1>
  );
};
