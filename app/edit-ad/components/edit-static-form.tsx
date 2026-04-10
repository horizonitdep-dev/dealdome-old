/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "nextjs-toploader/app";
import { toast } from "sonner";
import { Loader } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { ImageInput } from "@/components/common/image-input";
import MapboxPolygonInput from "@/components/map-input";
import { LocationSelect } from "@/components/select-input";

import { MergedStaticSchema, StaticInputType } from "@/schema/static-schema";
import { editAd } from "@/app/api/ad";
import { PostAdPayload } from "@/interfaces/ad";
import { useEditAdContext } from "@/contexts/edit-ad";
import { useUserSessionStore } from "@/store/user-session";
import { locationQueries } from "@/react-queries/location";
import {
  getAreas,
  getCities,
  getCountries,
  getEmirates,
} from "@/app/api/location";
import { uploadFileToFirebase } from "@/helpers/upload-image-firebase";

interface EditStaticFormProps {
  adId: string;
}

const EditStaticForm = ({ adId }: EditStaticFormProps) => {
  const router = useRouter();
  const { user } = useUserSessionStore((s) => s);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { staticData, adData, currentCategory, pathSegments, resetAllForms } =
    useEditAdContext();

  const methods = useForm<StaticInputType>({
    resolver: zodResolver(MergedStaticSchema),
    mode: "onChange",
    defaultValues: staticData || undefined,
  });

  // Reset form when staticData changes
  useEffect(() => {
    if (staticData) {
      methods.reset(staticData);
    }
  }, [staticData, methods]);

  // Location fields component
  const LocationFields = () => {
    const { setValue, watch } = methods;

    // Watch location values
    const selectedCountry = watch("location.country");
    const selectedState = watch("location.state");
    const selectedCity = watch("location.city");
    const selectedArea = watch("location.area");

    // Fetch location data
    const { data: countries } = useQuery({
      queryKey: [locationQueries.countries.key],
      queryFn: getCountries,
    });

    const { data: emirates } = useQuery({
      queryKey: [locationQueries.emirates.key],
      queryFn: getEmirates,
    });

    const { data: cities } = useQuery({
      queryKey: [locationQueries.cities.key, selectedState],
      queryFn: () => getCities(selectedState),
      enabled: !!selectedState,
    });

    const { data: areas } = useQuery({
      queryKey: [locationQueries.areas.key, selectedCity],
      queryFn: () => getAreas(selectedCity),
      enabled: !!selectedCity,
    });

    return (
      <>
        <div>
          <Label htmlFor="country">Country *</Label>
          <LocationSelect
            value={selectedCountry}
            onValueChange={(value) => {
              setValue("location.country", value);
              setValue("location.state", "");
              setValue("location.city", "");
              setValue("location.area", "");
            }}
            options={countries?.data || []}
            placeholder="Select country"
          />
        </div>

        <div>
          <Label htmlFor="state">State/Emirate *</Label>
          <LocationSelect
            value={selectedState}
            onValueChange={(value) => {
              setValue("location.state", value);
              setValue("location.city", "");
              setValue("location.area", "");
            }}
            options={emirates?.data || []}
            placeholder="Select emirate"
            disabled={!selectedCountry}
          />
        </div>

        <div>
          <Label htmlFor="city">City *</Label>
          <LocationSelect
            value={selectedCity}
            onValueChange={(value) => {
              setValue("location.city", value);
              setValue("location.area", "");
            }}
            options={cities?.data || []}
            placeholder="Select city"
            disabled={!selectedState}
          />
        </div>

        <div>
          <Label htmlFor="area">Area *</Label>
          <LocationSelect
            value={selectedArea}
            onValueChange={(value) => setValue("location.area", value)}
            options={areas?.data || []}
            placeholder="Select area"
            disabled={!selectedCity}
          />
        </div>
      </>
    );
  };

  // Map location input component
  const MapLocationInput = () => {
    const { watch, setValue } = methods;
    const country = watch("location.country");
    const state = watch("location.state");
    const city = watch("location.city");
    const area = watch("location.area");

    // Only show map when all location fields are selected
    if (!country || !state || !city || !area) {
      return null;
    }

    return (
      <div>
        <Label>Location on Map</Label>
        <MapboxPolygonInput
          location={{ country, emirate: state, city, area }}
          onPolygonChange={(data) => {
            if (data.coordinates) {
              setValue("location.coordinates", [
                data.coordinates[0],
                data.coordinates[1],
              ]);
            }
            if (data.address) {
              setValue("location.address", data.address);
            }
          }}
        />
      </div>
    );
  };

  const handleEditAd = async (formData: StaticInputType) => {
    if (!user || !currentCategory) {
      toast.error("Missing required information");
      return;
    }

    setIsSubmitting(true);

    try {
      // Handle image uploads
      const imageUrls: string[] = [];
      for (const file of formData.add_images || []) {
        if (file instanceof File) {
          const imageUrl = await uploadFileToFirebase(file, `ads/${file.name}`);
          imageUrls.push(imageUrl);
        } else if (typeof file === "string") {
          imageUrls.push(file);
        }
      }

      // Build payload that matches PostAdPayload interface
      const payload: PostAdPayload = {
        title: formData.title,
        description: formData.description,
        price: formData.price,
        images: imageUrls,
        extraFields: adData || {},
        location: {
          ...formData.location,
          coordinates: formData.location.coordinates as any,
        },
        owner: user._id,
        category: currentCategory._id,
        deal: formData.deal || false,
        discountPercentage: formData.deal
          ? formData.discountPercentage
          : undefined,
        connectionTypes: formData.connection_Types,
        relatedCategories: pathSegments || [],
        featuredStatus: "pending",
        documents: [],
        status: "live", // Keep existing status for edit
        userType: "RERA_LANDLORD",
        tags: [],
        stockQuantity: 1,
        availability: "in-stock",
      };

      await editAd(adId, payload);
      toast.success("Ad updated successfully");
      resetAllForms();
      router.push("/settings/my-ads");
    } catch (error) {
      console.error("Error updating ad:", error);
      toast.error("Failed to update ad");
    } finally {
      setIsSubmitting(false);
    }
  };

  const onSubmit = (data: StaticInputType) => {
    handleEditAd(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-6">
        {/* Title */}
        <div>
          <Label htmlFor="title">Title *</Label>
          <Input
            id="title"
            {...methods.register("title")}
            placeholder="Enter ad title"
          />
          {methods.formState.errors.title && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.title.message}
            </p>
          )}
        </div>

        {/* Description */}
        <div>
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            {...methods.register("description")}
            placeholder="Describe your item"
            rows={4}
          />
          {methods.formState.errors.description && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.description.message}
            </p>
          )}
        </div>

        {/* Images */}
        <div>
          <Label>Images *</Label>
          <ImageInput name="add_images" control={methods.control} />
          {methods.formState.errors.add_images && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.add_images.message}
            </p>
          )}
        </div>

        {/* Price */}
        <div>
          <Label htmlFor="price">Price (AED) *</Label>
          <Input
            id="price"
            type="number"
            {...methods.register("price", { valueAsNumber: true })}
            placeholder="0"
          />
          {methods.formState.errors.price && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.price.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <Label htmlFor="phoneNumber">Phone Number *</Label>
          <Input
            id="phoneNumber"
            {...methods.register("phoneNumber")}
            placeholder="+971 50 XXX XXXX"
          />
          {methods.formState.errors.phoneNumber && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.phoneNumber.message}
            </p>
          )}
        </div>

        {/* Deal Toggle */}
        <div className="flex items-center space-x-2">
          <Switch id="deal" {...methods.register("deal")} />
          <Label htmlFor="deal">This is a special deal</Label>
        </div>

        {/* Discount Percentage */}
        {methods.watch("deal") && (
          <div>
            <Label htmlFor="discountPercentage">Discount Percentage *</Label>
            <Input
              id="discountPercentage"
              type="number"
              {...methods.register("discountPercentage", {
                valueAsNumber: true,
              })}
              placeholder="10"
              min="1"
              max="100"
            />
            {methods.formState.errors.discountPercentage && (
              <p className="text-sm text-red-500 mt-1">
                {methods.formState.errors.discountPercentage.message}
              </p>
            )}
          </div>
        )}

        {/* Connection Types */}
        <div>
          <Label>Preferred Contact Methods *</Label>
          <div className="flex gap-4 mt-2">
            {[
              { value: "call", label: "Phone Call" },
              { value: "chat", label: "Chat" },
              { value: "whatsapp", label: "WhatsApp" },
            ].map((option) => (
              <div key={option.value} className="flex items-center space-x-2">
                <Checkbox
                  id={option.value}
                  value={option.value}
                  {...methods.register("connection_Types")}
                />
                <Label htmlFor={option.value} className="text-sm">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
          {methods.formState.errors.connection_Types && (
            <p className="text-sm text-red-500 mt-1">
              {methods.formState.errors.connection_Types.message}
            </p>
          )}
        </div>

        {/* Location Fields */}
        <LocationFields />

        {/* Map Input */}
        <MapLocationInput />

        {/* Submit Button */}
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? (
            <Loader className="animate-spin" size={18} />
          ) : (
            "Update Ad"
          )}
        </Button>
      </form>
    </FormProvider>
  );
};

export default EditStaticForm;
