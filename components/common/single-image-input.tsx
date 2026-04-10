/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "../ui/hover-card";
import { Camera, X } from "lucide-react";
import Image from "next/image";
import { Control, Controller } from "react-hook-form";
import { Input } from "../ui/input";
import { cn } from "@/lib/utils";
import { Label } from "../ui/label";

type SingleImageInputProps = {
  image: any | null;
  setValue: any;
  control: Control;
  fieldName: string;
};

const SingleImageInput = ({
  image,
  setValue,
  control,
  fieldName,
}: SingleImageInputProps) => {
  return (
    <div className="space-y-2">
      {/* Display existing image */}
      {image && (
        <HoverCard openDelay={100} closeDelay={100}>
          <HoverCardTrigger className="w-full relative border bg-primary-10 hover:bg-primary-20 dark:hover:bg-gray-900 border-gray-200 dark:border-gray-500 flex gap-2 items-center p-1 rounded-md">
            <div className="px-space-3 font-medium text-primary-70">
              <h3 className="text-sm font-bold">
                {image.name || "uploaded image"}
              </h3>
              <p className="text-[10px]">
                {image.size ? `${Math.round(image.size / 1024)} kb` : ""}
              </p>
            </div>
            <button
              type="button"
              className="p-1 absolute -right-2 -top-2 bg-primary-70 rounded-full"
              onClick={() => {
                setValue(fieldName, null, { shouldValidate: true });
              }}
            >
              <X className="text-white" size={18} />
            </button>
          </HoverCardTrigger>
          <HoverCardContent className="border-0 flex justify-center">
            {image instanceof File ? (
              <Image
                src={URL.createObjectURL(image)}
                alt={image.name || "uploaded file"}
                className="rounded-lg object-cover"
                width={200}
                height={200}
              />
            ) : (
              <Image
                src={image.url}
                alt="file"
                className="rounded-lg object-cover"
                width={200}
                height={200}
              />
            )}
          </HoverCardContent>
        </HoverCard>
      )}

      {/* Upload new image - Only show if no image exists */}
      <Controller
        name={fieldName}
        control={control}
        render={({ formState: { errors } }) => (
          <Label
            className={cn(
              "flex flex-col border-dashed border-2 border-primary-50 rounded-md items-center justify-center py-3 hover:bg-primary-30 transition-all cursor-pointer",
              errors[fieldName] && "border-destructive"
            )}
          >
            <Input
              type="file"
              id={fieldName}
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                setValue(fieldName, file, { shouldValidate: true });
                e.target.value = "";
              }}
            />
            <Camera className="h-8 w-8 text-primary-50 mb-2" />
            <span className="text-primary-50 font-medium font-inter">
              Add Banner
            </span>
          </Label>
        )}
      />
    </div>
  );
};

export default SingleImageInput;
