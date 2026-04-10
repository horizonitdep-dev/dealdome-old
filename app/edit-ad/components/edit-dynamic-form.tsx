/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Label } from "@/components/ui/label";
import React, { useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import RenderField from "../../post-ad/[...categories]/components/render-fields";
import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";
import { useEditAdContext } from "@/contexts/edit-ad";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createFieldSchema } from "@/schema/post-ad-schema";
import { toast } from "sonner";
import { useRouter } from "nextjs-toploader/app";
import { useUserSessionStore } from "@/store/user-session";

const EditDynamicForm = () => {
  const {
    currentCategory,
    adData,
    setAdData,
    setShowStaticForm,
  } = useEditAdContext();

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

  // Reset form when adData changes (from parent component)
  useEffect(() => {
    if (adData) {
      dynamicMethods.reset(adData);
    }
  }, [adData, dynamicMethods]);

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
      toast.error("Please login to edit this ad");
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

export default EditDynamicForm;
