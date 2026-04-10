/* eslint-disable @typescript-eslint/no-explicit-any */
import { Label } from "@/components/ui/label";
import React, { useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import RenderField from "./render-fields";
import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import { usePostAdContext } from "@/contexts/post-ad";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createFieldSchema } from "@/schema/post-ad-schema";
import { toast } from "sonner";
import { useQuery } from "@tanstack/react-query";
import { adQueries } from "@/react-queries/ad";
import { getAdById } from "@/app/api/ad";
import { useRouter } from "nextjs-toploader/app";
import { useUserSessionStore } from "@/store/user-session";

const DynamicForm = ({ id }: { id?: string | null }) => {
  const { getUserId } = useUserSessionStore((s) => s);
  const userId = getUserId();
  const {
    currentCategory,
    adData,
    setStaticData,
    setAdData,
    setShowStaticForm,
  } = usePostAdContext();

  const { data: ad } = useQuery({
    queryKey: [adQueries.getAdById.key, id],
    queryFn: () => getAdById(id as string),
    enabled: !!id,
  });

  useEffect(() => {
    if (!id) return;

    if (ad?.data?.owner._id && ad?.data?.owner._id !== userId) {
      toast.error("You don't have permission to edit this ad.");
      return router.back();
    }
    if (ad?.data?.extraFields) {
      dynamicMethods.reset(ad?.data.extraFields);
      setAdData(ad?.data.extraFields);
      setStaticData({
        title: ad.data.title,
        description: ad.data.description,
        add_images: ad.data.images,
        price: ad.data.price,
        phoneNumber: ad.data.owner.phoneNo,
        deal: ad.data.deal,
        location: {
          state: ad.data.location.state as string,
          city: ad.data.location.city as string,
          area: ad.data.location.area as string,
          country: ad.data.location.country as string,
          coordinates: ad.data.location.coordinates as any,
          address: ad.data.location?.address || "",
          zipCode: ad.data.location?.zipCode || "",
        },
        connection_Types: ad.data.connectionTypes || [],
      });
    }
  }, [id, ad?.data, userId]);

  // const { dynamicMethods } = usePostAdContext();

  const Dynamic_Input_Fields = useMemo(
    () => currentCategory?.fields || [],
    [currentCategory]
  );

  const Dynamic_Input_Field_Schema = useMemo(
    () => createFieldSchema(Dynamic_Input_Fields),
    [Dynamic_Input_Fields]
  );

  const dynamicMethods = useForm<z.infer<typeof Dynamic_Input_Field_Schema>>({
    resolver: zodResolver(Dynamic_Input_Field_Schema),
    mode: "onChange",
    defaultValues: adData,
  });

  const { user } = useUserSessionStore((s) => s);

  const router = useRouter();
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = dynamicMethods;

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "in warranty" && !value["in warranty"]) {
        setValue("warranty duration", "");
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue]);

  async function onSubmit(data: z.infer<typeof Dynamic_Input_Field_Schema>) {
    if (!user) {
      toast.error("Please login to post an ad");
      return router.push("/login");
    }
    setShowStaticForm(true);
    setAdData(data);
  }

  return (
    <FormProvider {...dynamicMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="py-4 space-y-gutter-condensed"
      >
        {currentCategory &&
          [...currentCategory.fields].map((field) => {
            // Check dependency
            const dependencyValue = field.dependsOn
              ? watch(field.dependsOn)
              : true;

            // If field has dependsOn and dependency is not fulfilled, skip rendering
            if (field.dependsOn && !dependencyValue) {
              return null;
            }

            if (!field.name) {
              console.error(
                "RenderField received a field without a name:",
                field
              );
              return null; // skip rendering this field
            }

            return (
              <div key={field.name} className="space-y-2">
                <Label className="block text-sm font-inter font-semibold capitalize">
                  {field.name?.replace(/_/g, " ")}
                  {!field.isOptional && (
                    <span className="mx-1 text-destructive">*</span>
                  )}
                </Label>
                <RenderField
                  field={field}
                  control={control}
                  setValue={setValue}
                  watch={watch}
                />
                {errors[field.name] && (
                  <span className="text-xs text-destructive font-semibold font-inter">
                    {errors[field.name]?.message as string}
                  </span>
                )}
              </div>
            );
          })}

        <Button
          disabled={isSubmitting}
          type="submit"
          className="w-full mt-4 font-inter font-semibold"
        >
          {isSubmitting ? (
            <Loader className="animate-spin" size={18} />
          ) : (
            "Submit"
          )}
        </Button>
      </form>
    </FormProvider>
  );
};

export default DynamicForm;
