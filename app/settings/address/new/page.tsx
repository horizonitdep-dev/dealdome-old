"use client";
import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LocationSelect } from "@/components/select-input";
import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Loader } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addressQueries } from "@/react-queries/address";
import {
  createAddress,
  getAddressById,
  updateAddress,
} from "@/app/api/address";
import { locationQueries } from "@/react-queries/location";
import {
  getAreas,
  getCities,
  getCountries,
  getEmirates,
} from "@/app/api/location";
import { CreateAddressDto } from "@/interfaces/address";
import { useRouter } from "nextjs-toploader/app";
import { useUserSessionStore } from "@/store/user-session";

// Zod schema with full validation
const addressFormSchema = z.object({
  country: z.string().min(1, "Country is required"),
  emirate: z.string().min(1, "Emirate is required"),
  city: z.string().min(1, "City is required"),
  area: z.string().min(1, "Area is required"),
  street: z.string().min(1, "Street is required"),
  address: z.string().min(5, "Address must be at least 5 characters"),
  zipCode: z.string().regex(/^\d{6}$/, "Invalid ZIP code format (6 digits)"),
  addressType: z.enum(["primary", "secondary"], {
    errorMap: () => ({ message: "Please select an address type" }),
  }),
});
type FormValues = z.infer<typeof addressFormSchema>;
function AddressPageContent() {
  const { user } = useUserSessionStore((s) => s);

  const router = useRouter();
  const searchParams = useSearchParams();
  const addressId = searchParams.get("addressId");
  const queryClient = useQueryClient();

  const { data: userAddress } = useQuery({
    queryKey: [addressQueries.getAddressById.Key, addressId],
    queryFn: () => getAddressById(addressId as string),
    enabled: !!addressId,
  });

  // Update your useForm initialization
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(addressFormSchema),
    defaultValues: {
      emirate: userAddress?.data.emirate || "",
      street: userAddress?.data.street || "",
      country: userAddress?.data.country || "",
      zipCode: userAddress?.data.zipCode || "",
      city: userAddress?.data.city || "",
      address: userAddress?.data.address || "",
      addressType: userAddress?.data.addressType || "primary",
      area: userAddress?.data.area || "",
    },
  });

  useEffect(() => {
    if (addressId && userAddress) {
      setValue("emirate", userAddress?.data.emirate || "");
      setValue("street", userAddress?.data.street || "");
      setValue("country", userAddress?.data.country || "");
      setValue("zipCode", userAddress?.data.zipCode || "");
      setValue("city", userAddress?.data.city || "");
      setValue("address", userAddress?.data.address || "");
      setValue("addressType", userAddress?.data.addressType || "primary");
      setValue("area", userAddress?.data.area || "");
    }
  }, [addressId, userAddress]);

  const watchedEmirate = watch("emirate");
  const watchedCity = watch("city");

  const { data: countriesRes, isLoading: countryResLoading } = useQuery({
    queryKey: [locationQueries.countries.key],
    queryFn: getCountries,
  });

  const { data: emiratesRes, isLoading: emirateResLoading } = useQuery({
    queryKey: [locationQueries.emirates.key],
    queryFn: getEmirates,
  });

  const { data: citiesRes, isLoading: cityResLoading } = useQuery({
    queryKey: [locationQueries.cities.key, watchedEmirate],
    queryFn: () => getCities(watchedEmirate),
  });

  const { data: areasRes, isLoading: areaResLoading } = useQuery({
    queryKey: [locationQueries.areas.key, watchedCity],
    queryFn: () => getAreas(watchedCity),
  });

  const countries = countriesRes?.data || [];
  const emirates = emiratesRes?.data || [];
  const cities = citiesRes?.data || [];
  const areas = areasRes?.data || [];

  const onSubmit = async (data: FormValues) => {
    if (!user?._id) return;

    const submitData = {
      ...data,
      userID: user?._id,
    };

    await addNewAddress(submitData);
  };

  const { mutateAsync: addNewAddress } = useMutation({
    mutationKey: [addressQueries.createAddress.Key],
    mutationFn: (data: CreateAddressDto) => createAddress(data),
    onSuccess: () => {
      toast.success("Address saved successfully");
      queryClient.invalidateQueries({
        queryKey: [addressQueries.getUserAddresses.Key],
      });

      // Handle redirect
      return router.push("/settings/address");
    },
  });

  const HandleEditAddress = async (data: FormValues) => {
    if (!user?._id) return;
    const submitData = {
      ...data,
      userID: user?._id,
    };

    await editAddress(submitData);
  };

  const { mutateAsync: editAddress } = useMutation({
    mutationKey: [addressQueries.createAddress.Key],
    mutationFn: (data: CreateAddressDto) =>
      updateAddress(addressId as string, data),
    onSuccess: () => {
      toast.success("Address edited successfully");
      queryClient.invalidateQueries({
        queryKey: [addressQueries.getUserAddresses.Key],
      });
      // Handle redirect
      return router.push("/settings/address");
    },
  });

  return (
    <div className="w-full mx-auto">
      <div className="flex items-center justify-between mb-8">
        <form
          onSubmit={
            addressId ? handleSubmit(HandleEditAddress) : handleSubmit(onSubmit)
          }
          className="grid grid-cols-2 gap-gutter-default w-full py-4"
        >
          {/* Street Input */}
          <div className="grid gap-2 w-full">
            <Label htmlFor="street">
              Street <span className="text-red-500">*</span>
            </Label>
            <Input
              isInvalid={!!errors.street}
              id="street"
              className="placeholder:text-secondary-20 font-medium tracking-wide"
              placeholder="Enter street name"
              {...register("street")}
            />
            {errors.street && (
              <span className="text-sm text-red-500">
                {errors.street.message}
              </span>
            )}
          </div>

          {/* Address Input */}
          <div className="grid gap-2">
            <Label htmlFor="address">
              Address <span className="text-red-500">*</span>
            </Label>
            <Input
              isInvalid={!!errors.address}
              id="address"
              className=" placeholder:text-secondary-20 font-medium tracking-wide"
              placeholder="Enter full address"
              {...register("address")}
            />
            {errors.address && (
              <span className="text-sm text-red-500">
                {errors.address.message}
              </span>
            )}
          </div>

          {/* Country Select */}
          <div className="flex flex-col space-y-2">
            <Label>
              Country <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="country"
              control={control}
              render={({ field }) => (
                <LocationSelect
                  {...field}
                  inValid={!!errors.country}
                  options={countries}
                  placeholder="Select Country"
                  loading={countryResLoading}
                />
              )}
            />
            {errors.country && (
              <span className="text-sm text-red-500">
                {errors.country.message}
              </span>
            )}
          </div>

          {/* Emirate Select */}
          <div className="flex flex-col space-y-2">
            <Label>
              Emirate <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="emirate"
              control={control}
              render={({ field }) => (
                <LocationSelect
                  {...field}
                  inValid={!!errors.emirate}
                  options={emirates}
                  placeholder="Select Emirate"
                  loading={emirateResLoading}
                />
              )}
            />
            {errors.emirate && (
              <span className="text-sm text-red-500">
                {errors.emirate.message}
              </span>
            )}
          </div>

          {/* City Select */}
          <div className="flex flex-col space-y-2">
            <Label>
              City <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="city"
              control={control}
              render={({ field }) => (
                <LocationSelect
                  {...field}
                  inValid={!!errors.city}
                  options={cities}
                  placeholder="Select City"
                  loading={cityResLoading}
                />
              )}
            />
            {errors.city && (
              <span className="text-sm text-red-500">
                {errors.city.message}
              </span>
            )}
          </div>

          {/* Area Select */}
          <div className="flex flex-col space-y-2">
            <Label>
              Area <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="area"
              control={control}
              render={({ field }) => (
                <LocationSelect
                  {...field}
                  inValid={!!errors.area}
                  options={areas}
                  placeholder="Select Area"
                  loading={areaResLoading}
                />
              )}
            />
            {errors.area && (
              <span className="text-sm text-red-500">
                {errors.area.message}
              </span>
            )}
          </div>

          {/* ZIP Code Input */}
          <div className="grid gap-2">
            <Label htmlFor="zipCode">
              Zip Code <span className="text-red-500">*</span>
            </Label>
            <Input
              isInvalid={!!errors.zipCode}
              id="zipCode"
              className=" placeholder:text-secondary-20 font-medium tracking-wide"
              placeholder="Enter zip code"
              {...register("zipCode")}
            />
            {errors.zipCode && (
              <span className="text-sm text-red-500">
                {errors.zipCode.message}
              </span>
            )}
          </div>

          {/* Address Type Radio Buttons */}
          <div className="grid gap-2">
            <Label>
              Address Type <span className="text-red-500">*</span>
            </Label>
            {/* <div className="flex gap-4  text-secondary-20 font-medium tracking-wide">
              <label className="flex items-center space-x-2">
                <Input
                  type="radio"
                  value="primary"
                  {...register("addressType")}
                  className="form-radio text-primary focus:ring-primary"
                />
                <span>Primary</span>
              </label>
              <label className="flex items-center space-x-2">
                <Input
                  type="radio"
                  value="secondary"
                  {...register("addressType")}
                  className="form-radio text-primary focus:ring-primary"
                />
                <span>Secondary</span>
              </label>
            </div> */}
            <RadioGroup
              onValueChange={(value: "primary" | "secondary") =>
                setValue("addressType", value)
              }
              defaultValue="primary"
              value={watch("addressType")}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="primary" id="primary" />
                <Label htmlFor="primary">Primary</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="secondary" id="secondary" />
                <Label htmlFor="secondary">Secondary</Label>
              </div>
            </RadioGroup>

            {errors.addressType && (
              <span className="text-sm text-red-500">
                {errors.addressType.message}
              </span>
            )}
          </div>

          <div className="w-full">
            <Button
              type="submit"
              className="w-full max-w-[120px] ml-auto text-sm"
            >
              {isSubmitting ? (
                <Loader className="animate-spin" size={18} />
              ) : (
                "Save Address"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddressPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AddressPageContent />
    </Suspense>
  );
}
