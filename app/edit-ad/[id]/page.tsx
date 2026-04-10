/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useRouter, useParams } from "next/navigation";
import React, { useEffect } from "react";

import { Ban, MoveLeft } from "lucide-react";
import EditDynamicForm from "../components/edit-dynamic-form";
import EditStaticForm from "../components/edit-static-form";
import { useEditAdContext } from "@/contexts/edit-ad";
import ErrorMessage from "@/components/error-message";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { adQueries } from "@/react-queries/ad";
import { getAdById } from "@/app/api/ad";
import { toast } from "sonner";
import { useUserSessionStore } from "@/store/user-session";

const EditAdPage = () => {
  const router = useRouter();
  const { id } = useParams();
  const adId = id as string;
  const { getUserId } = useUserSessionStore((s) => s);
  const userId = getUserId();

  const {
    showStaticForm,
    adData,
    setAdData,
    setStaticData,
    setShowStaticForm,
    currentCategory,
    setCurrentCategory,
    setPathSegments,
  } = useEditAdContext();

  // Fetch ad data to populate context
  const {
    data: adResponse,
    isLoading: adLoading,
    error: adError,
  } = useQuery({
    queryKey: [adQueries.getAdById.key, adId],
    queryFn: () => getAdById(adId),
    enabled: !!adId,
  });

  const ad = adResponse?.data;

  // Set up the context with existing ad data (only once)
  useEffect(() => {
    if (ad && adId && !currentCategory) {
      // Check ownership
      if (ad.owner._id !== userId) {
        toast.error("You don't have permission to edit this ad.");
        router.back();
        return;   
      }

      // Set the category from ad data
      setCurrentCategory(ad.category as any);

      // Set path segments from ad relatedCategories for compatibility
      setPathSegments(ad.relatedCategories);

      // Set static form data only (dynamic form will handle its own data)
      setStaticData({
        title: ad.title,
        description: ad.description,
        add_images: ad.images || [],
        price: ad.price,
        phoneNumber: ad.contactPhoneNumber || "",
        deal: ad.deal || false,
        connection_Types: ad.connectionTypes || ["call", "chat", "whatsapp"],
        location: {
          country: ad.location?.country || "",
          state: ad.location?.state || "",
          city: ad.location?.city || "",
          area: ad.location?.area || "",
          zipCode: ad.location?.zipCode || "",
          address: ad.location?.address || "",
          coordinates: (ad.location?.coordinates as any) || [0, 0],
        },
      });

      // If ad has extra fields, set them
      if (ad.extraFields) {
        setAdData(ad.extraFields);
      }

      // Only set showStaticForm if the category has no fields
      if (!ad.category?.fields || ad.category.fields.length === 0) {
        setShowStaticForm(true);
      }
    }
  }, [ad, adId, userId, router, currentCategory]);

  const getRenderComponent = () => {
    if (adLoading) {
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

    if (adError || !ad) {
      return (
        <ErrorMessage
          errorTitle="Failed to load ad for editing"
          className="text-5xl"
        />
      );
    }

    if (!adId) {
      return (
        <div className="relative flex flex-col gap-gutter-condensed justify-center items-center">
          <span className="size-12 bg-primary-30 flex items-center justify-center rounded-full">
            <Ban className="text-primary" size={30} strokeWidth={4} />
          </span>
          <h1 className="text-primary font-bold text-center capitalize">
            Ad ID is required for editing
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

    // currentCategory is now available from context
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

    // Follow the exact same logic as post-ad page (without RERA form)

    // If we have both adData and showStaticForm, show both forms together
    if (adData && showStaticForm) {
      return (
        <>
          {currentCategory.fields?.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Category Details</h3>
              {/* Show the filled dynamic form data */}
              <div className="bg-gray-50 p-4 rounded-lg">
                {Object.entries(adData).map(([key, value]) => (
                  <div key={key} className="flex justify-between py-1">
                    <span className="font-medium">
                      {key.replace(/_/g, " ")}:
                    </span>
                    <span>{String(value)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          <EditStaticForm adId={adId} />
        </>
      );
    }

    // If no fields in category, just show static form
    if (currentCategory.fields?.length <= 0) {
      return <EditStaticForm adId={adId} />;
    }

    // If category has fields, show dynamic form first
    if (currentCategory.fields?.length > 0) {
      return <EditDynamicForm />;
    }

    return null;
  };

  return (
    <div className="w-full px-space-4">
      <div className="mx-auto w-full max-w-md space-y-gutter-default py-space-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="h-10 w-10"
          >
            <MoveLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-xl font-bold">Edit Advertisement</h1>
            <p className="text-muted-foreground text-sm">
              Update your ad details and information
            </p>
          </div>
        </div>

        {/* Ad Info Card */}
        {ad && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Ad Information</span>
                <div className="flex gap-2">
                  <Badge
                    variant={ad.status === "live" ? "default" : "secondary"}
                  >
                    {ad.status}
                  </Badge>
                  {ad.isFeatured && (
                    <Badge className="bg-orange-500">Featured</Badge>
                  )}
                </div>
              </CardTitle>
              <CardDescription>
                Category: {ad.category?.name} • ID: {ad._id}
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* Header Text */}
        {ad && (
          <h1 className="text-center text-lg sm:text-2xl font-bold">
            Update the details for your ad
          </h1>
        )}

        {/* Render the appropriate form component */}
        {getRenderComponent()}
      </div>
    </div>
  );
};

export default EditAdPage;
