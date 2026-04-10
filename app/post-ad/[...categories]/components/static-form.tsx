/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useState } from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
  useWatch,
} from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader } from "lucide-react";
import { LocationSelect } from "@/components/select-input";
import MapboxPolygonInput from "@/components/map-input";
import { zodResolver } from "@hookform/resolvers/zod";
import { uploadFileToFirebase } from "@/helpers/upload-image-firebase";
// import { getBlurDataUrl } from "@/helpers/blue-image";
import { usePostAdContext } from "@/contexts/post-ad";
import { toast } from "sonner";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { AdPostingPortal } from "./ad-postinf-portal";
import { useMutation, useQuery } from "@tanstack/react-query";
import { adQueries } from "@/react-queries/ad";
import { postAd } from "@/app/api/ad";
import { AdStatus, Document, PostAdPayload } from "@/interfaces/ad";
import { useRouter } from "nextjs-toploader/app";
import { useAdPostingEligibility } from "@/hooks/use-check-ads-count";
import { ImageInput } from "@/components/common/image-input";
import { MergedStaticSchema, StaticInputType } from "@/schema/static-schema";
import { locationQueries } from "@/react-queries/location";
import {
  getAreas,
  getCities,
  getCountries,
  getEmirates,
} from "@/app/api/location";
import { useUserSessionStore } from "@/store/user-session";
import { OTPDialog } from "@/app/(auth)/_components/otp-dialgog";
import { sendPhoneOtp } from "@/app/api/user";

export const LocationFields = () => {
  const {
    setValue,
    control,
    formState: { errors },
  } = useFormContext();

  // 🧠 Watch reactive values
  const selectedCountry = useWatch({ control, name: "location.country" });
  const selectedEmirate = useWatch({ control, name: "location.state" });
  const selectedCity = useWatch({ control, name: "location.city" });
  const selectedArea = useWatch({ control, name: "location.area" });

  // Fetch based on watched values
  const { data: countriesRes, isLoading: countryResLoading } = useQuery({
    queryKey: [locationQueries.countries.key],
    queryFn: getCountries,
  });

  const { data: emiratesRes, isLoading: emirateResLoading } = useQuery({
    queryKey: [locationQueries.emirates.key],
    queryFn: getEmirates,
  });

  const { data: citiesRes, isLoading: cityResLoading } = useQuery({
    queryKey: [locationQueries.cities.key, selectedEmirate],
    queryFn: () => getCities(selectedEmirate),
  });

  const { data: areasRes, isLoading: areaResLoading } = useQuery({
    queryKey: [locationQueries.areas.key, selectedCity],
    queryFn: () => getAreas(selectedCity),
  });

  return (
    <div className="space-y-4">
      <Label>
        Location <span className="mx-1 text-destructive">*</span>
      </Label>
      <div className="grid grid-cols-2 gap-4">
        <LocationSelect
          options={countriesRes?.data || []}
          value={selectedCountry}
          onValueChange={(e) => {
            setValue("location.country", e, { shouldValidate: true });
            setValue("location.state", ""); // Reset dependent fields
            setValue("location.city", "");
            setValue("location.area", "");
          }}
          placeholder="Select Country"
          loading={countryResLoading}
        />

        <LocationSelect
          options={emiratesRes?.data || []}
          value={selectedEmirate}
          onValueChange={(e) => {
            setValue("location.state", e, { shouldValidate: true });
            setValue("location.city", "");
            setValue("location.area", "");
          }}
          placeholder="Select Emirate"
          loading={emirateResLoading}
        />

        <LocationSelect
          options={citiesRes?.data || []}
          value={selectedCity}
          onValueChange={(e) => {
            setValue("location.city", e, { shouldValidate: true });
            setValue("location.area", "");
          }}
          placeholder="Select City"
          loading={cityResLoading}
        />

        <LocationSelect
          options={areasRes?.data || []}
          value={useWatch({ control, name: "location.area" })}
          onValueChange={(e) =>
            setValue("location.area", e, { shouldValidate: true })
          }
          placeholder="Select Area"
          loading={areaResLoading}
        />

        {selectedEmirate && selectedCity && selectedArea && selectedCountry && (
          <div className="col-span-2">
            <MapboxPolygonInput
              location={{
                country: selectedCountry,
                emirate: selectedEmirate,
                city: selectedCity,
                area: selectedArea,
              }}
              onPolygonChange={(data) => {
                setValue("location.coordinates", data.coordinates);
                setValue("location.zipCode", data.zipCode || "");
                setValue("location.address", data.address || "");
              }}
            />

            {(errors.location as any)?.coordinates && (
              <p className="text-sm text-red-500">
                Coordinates must include latitude and longitude
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const calculateDiscountedPrice = (
  price: number,
  discountPercentage: number
) => {
  // Convert to numbers and validate
  const numPrice = Number(price);
  const numDiscount = Number(discountPercentage);

  // Check if both are valid numbers and greater than 0
  if (
    isNaN(numPrice) ||
    isNaN(numDiscount) ||
    numPrice <= 0 ||
    numDiscount < 0
  ) {
    return 0;
  }

  return numPrice - numPrice * (numDiscount / 100);
};

const StaticForm = () => {
  const { user } = useUserSessionStore((s) => s);

  const {
    staticData,
    setStaticData,
    adData,
    pathSegments,
    reraFormData,
    currentCategory,
    resetAllForms,
  } = usePostAdContext();

  const router = useRouter();

  const isRealEstate = pathSegments?.some(
    (segment) => segment.toLowerCase() === "real estate"
  );
  const isVehicle = pathSegments?.some(
    (segment) => segment.toLowerCase() === "vehicles"
  );
  const [isOTPDialogOpen, setIsOTPDialogOpen] = useState(false);
  const [postingAd, setPostingAd] = useState(false);
  const { getRemainingCount } = useAdPostingEligibility();

  const remainingRealEstateCount = getRemainingCount("realestate");
  const remainingVehicleCount = getRemainingCount("vehicle");

  const staticMethods = useForm<StaticInputType>({
    resolver: zodResolver(MergedStaticSchema),
    mode: "onChange",
    defaultValues: staticData || {
      title: "",
      description: "",
      phoneNumber: user?.phoneNo ?? "",
      deal: false,
      add_images: [],
      price: undefined,
      location: {
        state: "",
        country: "",
        city: "",
        area: "",
        coordinates: [],
        zipCode: "",
        address: "",
      },
      connection_Types: ["call", "chat", "whatsapp"],
      discountPercentage: undefined,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting },
  } = staticMethods;

  const price = watch("price");
  const discountPercentage = watch("discountPercentage");
  const deal = watch("deal");
  const phone = watch("phoneNumber");
  const description = watch("description");

  useEffect(() => {
    if (!deal) {
      clearErrors("discountPercentage");
      setValue("discountPercentage", undefined);
    }
  }, [deal, clearErrors, setValue]);

  const discountPrice = calculateDiscountedPrice(
    price,
    discountPercentage ?? 0
  );

  const HandlePostAd = async (staticData: any) => {
    if (!user) {
      toast.error("Please login to post an ad");
      return;
    }

    try {
      setPostingAd(true);

      const imageUrls: string[] = [];
      for (const file of staticData?.add_images || []) {
        if (file instanceof File) {
          const imageUrl = await uploadFileToFirebase(file, `ads/${file.name}`);
          imageUrls.push(imageUrl);
        }
      }

      const documents: Document[] =
        reraFormData &&
        Object?.entries(reraFormData)?.map(([key, value]) => ({
          name: key,
          url: "",
          value: String(value ?? ""), // ensures string type
        }));

      const cleanedAddImages =
        staticData?.add_images?.filter(
          (img: any) => Object.keys(img).length !== 0
        ) || [];

      const submitData = {
        title: staticData?.title || "",
        description: staticData?.description || "",
        price: staticData?.price || 0,
        images: [...cleanedAddImages, ...imageUrls] as string[],
        extraFields: adData,
        location: staticData?.location || {},
        owner: user?._id,
        category: currentCategory?._id as string,
        deal: staticData?.deal || false,
        discountPercentage: staticData?.deal
          ? staticData?.discountPercentage
          : undefined,
        connectionTypes: staticData?.connection_Types,
        relatedCategories: (pathSegments as string[]) || [],
        featuredStatus: "pending" as AdStatus,
        isFeatured: isRealEstate
          ? remainingRealEstateCount > 0
            ? true
            : false
          : isVehicle
            ? remainingVehicleCount > 0
              ? true
              : false
            : false,
        documents,
        status: (isRealEstate
          ? remainingRealEstateCount > 0
            ? "pending"
            : "drafted"
          : isVehicle
            ? remainingVehicleCount > 0
              ? "pending"
              : "drafted"
            : "pending") as AdStatus,
        userType: reraFormData?.userType || "RERA_LANDLORD",
        tags: [],
        stockQuantity: parseInt("1", 10),
        availability: "in-stock",
      };

      await mutatePostAd(submitData);
    } catch (error) {
      setPostingAd(false);
      console.log("error: ", error);
    } finally {
      setPostingAd(false);
    }
  };

  const { mutateAsync: mutatePostAd } = useMutation({
    mutationKey: [adQueries.postAd.key],
    mutationFn: (data: PostAdPayload) => postAd(data),
    onSuccess: (data) => {
      toast.success("Ad posted successfully");
      resetAllForms();
      if (
        isRealEstate
          ? remainingRealEstateCount > 0
          : isVehicle
            ? remainingVehicleCount > 0
            : true
      ) {
        router.push(`/post-ad/success/${data.data._id}`);
      } else {
        router.push(
          `/plan?adId=${data.data._id}&ad_type=${isRealEstate ? "real estate" : "vehicle"}`
        );
      }
    },
    onError: () => {
      setPostingAd(false);
    },
  });

  const { mutateAsync: sendOtpOnPhone, isPending: isSendingOtp } = useMutation({
    mutationFn: sendPhoneOtp,
    onSuccess: () => {
      setIsOTPDialogOpen(true);
      toast.success("OTP sent to your phone");
    },
  });

  return (
    <FormProvider {...staticMethods}>
      <AdPostingPortal isOpen={postingAd} />
      <form
        onSubmit={handleSubmit((staticData) => {
          setStaticData(staticData);
          if (user?.phoneNo !== staticData?.phoneNumber)
            return sendOtpOnPhone(phone);

          console.log("staticData: ", staticData);
          console.log("adData: ", adData);

          HandlePostAd(staticData as any);
        })}
        className="space-y-6"
      >
        {/* Title */}
        <div>
          <Label htmlFor="title">
            Title <span className="mx-1 text-destructive">*</span>
          </Label>
          <Input id="title" {...register("title")} />
          {errors.title && (
            <p className="text-sm text-red-500">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <Label htmlFor="description">
            Description <span className="mx-1 text-destructive">*</span>
          </Label>
          <Textarea
            rows={6}
            placeholder="Describe your ad here"
            id="description"
            className="text-secondary-30 placeholder-shown:text-secondary-20"
            {...register("description")}
          />

          <div className="flex justify-between text-sm text-gray-500 mt-1">
            <span>{description?.length || 0} / 500</span>
            <span>Remaining: {500 - (description?.length || 0)}</span>
          </div>
          {errors.description && (
            <p className="text-sm text-red-500">{errors.description.message}</p>
          )}
        </div>

        {/* Images */}
        <div>
          <Label htmlFor="add_images">
            Add Images <span className="mx-1 text-destructive">*</span>
          </Label>
          <ImageInput
            control={control}
            name="add_images"
            type="multiple"
            maxSizeBytes={5 * 1024 * 1024} // 5MB
            minWidth={200}
            minHeight={200}
            maxWidth={2000}
            maxHeight={2000}
            placeholder="Upload Ad images"
          />
          {errors.add_images && (
            <p className="text-sm text-red-500">
              {errors.add_images.message as string}
            </p>
          )}
        </div>

        {/* Price */}
        <div>
          <Label htmlFor="price">
            Original Price <span className="mx-1 text-destructive">*</span>
          </Label>
          <Input
            placeholder="Enter Price"
            type="number"
            {...register("price", { valueAsNumber: true })}
          />

          {errors.price && (
            <p className="text-sm text-red-500">{errors.price.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <Label htmlFor="phoneNumber">
            Phone Number <span className="mx-1 text-destructive">*</span>
          </Label>
          <Input
            id="phoneNumber"
            type="tel"
            {...register("phoneNumber", {
              onChange: (e) => {
                // Ensure value always starts with +971
                let value = e.target.value.replace(/\D/g, ""); // keep only numbers
                if (!value.startsWith("971")) {
                  value = "971" + value.replace(/^971/, "");
                }
                e.target.value = "+" + value;
              },
            })}
            defaultValue="+971"
            placeholder="+9715XXXXXXXX"
          />
          {errors.phoneNumber && (
            <p className="text-sm text-red-500">{errors.phoneNumber.message}</p>
          )}
        </div>

        {/* Deal Switch */}
        <Controller
          name="deal"
          control={control}
          render={({ field }) => (
            <Label
              htmlFor="deal"
              className="flex flex-row cursor-pointer items-center justify-between rounded-lg border p-3 shadow-xs"
            >
              <div>
                <p className="capitalize text-sm">Is Deal</p>
                <span className="text-sm font-medium text-gray-500">
                  Check this to mark the ad as a deal
                </span>
              </div>
              <Switch
                id="deal"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            </Label>
          )}
        />

        {/* Discount Percentage */}
        {deal && (
          <div>
            <Label htmlFor="discountPercentage">Discount Percentage (%)</Label>
            <Input
              id="discountPercentage"
              type="number"
              min="0"
              max="100"
              {...register("discountPercentage", { valueAsNumber: true })}
              placeholder="Enter discount percentage"
            />
            <p className="text-sm text-red-500">
              {errors.discountPercentage && errors.discountPercentage.message}
            </p>
          </div>
        )}

        {/* Discount Price Display */}
        {deal && discountPercentage && price && (
          <div>
            <Label htmlFor="discountPrice">Discounted Price</Label>
            <Input
              id="discountPrice"
              type="number"
              value={discountPrice || 0}
              disabled
            />
            <p className="text-sm text-gray-500">
              Discounted Price: {discountPrice || 0}
            </p>
          </div>
        )}

        {/* Location */}
        <div>
          <LocationFields />

          <div className="flex gap-1 items-center">
            {errors.location &&
              Object.entries(errors.location).map(([key, val]) => {
                if (val && typeof val === "object" && "message" in val) {
                  return (
                    <p key={key} className="text-sm text-red-500 my-2">
                      {val.message as string} ,
                    </p>
                  );
                }
                return null;
              })}
          </div>
        </div>

        {/* Connection Types */}
        <Controller
          control={control}
          name="connection_Types"
          defaultValue={[]}
          render={({ field: { value, onChange } }) => {
            type ConnectionType = "chat" | "call" | "whatsapp";
            const handleCheckboxChange = (checkedValue: ConnectionType) => {
              if (value.includes(checkedValue)) {
                onChange(
                  value.filter((v: ConnectionType) => v !== checkedValue)
                );
              } else {
                onChange([...(value as ConnectionType[]), checkedValue]);
              }
            };

            return (
              <div>
                <Label>Connection Types</Label>
                <div className="flex space-x-4 my-2">
                  {(["chat", "call", "whatsapp"] as ConnectionType[]).map(
                    (type) => (
                      <Label
                        key={type}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <Checkbox
                          checked={(value as ConnectionType[]).includes(type)}
                          onCheckedChange={() => handleCheckboxChange(type)}
                        />
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Label>
                    )
                  )}
                </div>
              </div>
            );
          }}
        />
        {errors.connection_Types && (
          <p className="text-sm text-red-500">
            {errors.connection_Types.message}
          </p>
        )}

        <Button
          type="submit"
          disabled={isSubmitting || postingAd || isSendingOtp}
          className="w-full"
        >
          {isSubmitting || postingAd ? (
            <Loader className="animate-spin" size={18} />
          ) : (
            "Submit"
          )}
        </Button>
      </form>

      <OTPDialog
        open={isOTPDialogOpen}
        onOpenChange={setIsOTPDialogOpen}
        phone={phone}
        onVerificationSuccess={() => staticData && HandlePostAd(staticData)}
        onResendOTP={() => phone && sendOtpOnPhone(phone)}
        onBackToSignup={() => setIsOTPDialogOpen(false)}
      />
    </FormProvider>
  );
};

export default StaticForm;
