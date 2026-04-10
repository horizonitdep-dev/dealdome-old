/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";
import { useCallback, useState } from "react";
import Image from "next/image";
import { Camera, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cn } from "@/lib/utils";

// Types
interface ImageFile {
  src: string;
  name: string;
  size: number | null;
  raw: File | string | { url: string };
}

interface ValidationRules {
  maxSizeBytes?: number;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
}

interface ImageInputProps<T extends FieldValues> extends ValidationRules {
  control?: Control<T>;
  name: FieldPath<T>;
  type?: "single" | "multiple";
  accept?: string;
  label?: string;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

// Validation functions
const validateImageType = (file: File) => file.type.startsWith("image/");
const formatFileSize = (bytes: number) =>
  `${(bytes / 1024 / 1024).toFixed(2)} MB`;

const validateFileSize = (file: File, maxSizeBytes?: number) =>
  !maxSizeBytes || file.size <= maxSizeBytes;

const validateImageDimensions = (
  file: File,
  rules: Pick<
    ValidationRules,
    "minWidth" | "minHeight" | "maxWidth" | "maxHeight"
  >
): Promise<{ valid: boolean; error?: string }> => {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => {
      const { width, height } = img;
      const { minWidth, minHeight, maxWidth, maxHeight } = rules;

      if (minWidth && width < minWidth)
        return resolve({
          valid: false,
          error: `Min width is ${minWidth}px (got ${width}px)`,
        });
      if (minHeight && height < minHeight)
        return resolve({
          valid: false,
          error: `Min height is ${minHeight}px (got ${height}px)`,
        });
      if (maxWidth && width > maxWidth)
        return resolve({
          valid: false,
          error: `Max width is ${maxWidth}px (got ${width}px)`,
        });
      if (maxHeight && height > maxHeight)
        return resolve({
          valid: false,
          error: `Max height is ${maxHeight}px (got ${height}px)`,
        });

      resolve({ valid: true });
    };

    img.onerror = () =>
      resolve({
        valid: false,
        error: "Unable to load image for dimension check",
      });

    img.src = URL.createObjectURL(file);
  });
};

export function ImageInput<T extends FieldValues>({
  control,
  name,
  type = "multiple",
  accept = "image/*",
  label,
  placeholder,
  className,
  disabled = false,
  maxSizeBytes,
  minWidth,
  minHeight,
  maxWidth,
  maxHeight,
}: ImageInputProps<T>) {
  const { setValue, getValues } = useFormContext<T>();
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  const validationRules = { minWidth, minHeight, maxWidth, maxHeight };

  const processImageValue = useCallback((value: any): ImageFile[] => {
    const items = Array.isArray(value) ? value : value ? [value] : [];
    return items.map((item: any, index: number) => {
      if (item instanceof File) {
        return {
          src: URL.createObjectURL(item),
          name: item.name,
          size: item.size,
          raw: item,
        };
      }
      if (typeof item === "string") {
        return {
          src: item,
          name: item.split("/").pop() || `Image ${index + 1}`,
          size: null,
          raw: item,
        };
      }
      if (item?.url) {
        return {
          src: item.url,
          name: item.url.split("/").pop() || `Image ${index + 1}`,
          size: null,
          raw: item,
        };
      }
      return { src: "", name: "Unknown", size: null, raw: item };
    });
  }, []);

  const validateFiles = async (files: File[]) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    for (const file of files) {
      if (!validateImageType(file)) {
        errors.push(`"${file.name}" is not a valid image`);
        continue;
      }
      if (!validateFileSize(file, maxSizeBytes)) {
        errors.push(`"${file.name}" exceeds ${formatFileSize(maxSizeBytes!)}`);
        continue;
      }
      const dimensionCheck = await validateImageDimensions(
        file,
        validationRules
      );
      if (!dimensionCheck.valid) {
        errors.push(`"${file.name}": ${dimensionCheck.error}`);
        continue;
      }
      validFiles.push(file);
    }

    return { validFiles, errors };
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const { validFiles, errors } = await validateFiles(files);
    setValidationErrors(errors);

    if (validFiles.length > 0) {
      const current = getValues(name);
      const currentArray = Array.isArray(current)
        ? current
        : current
          ? [current]
          : [];

      if (type === "single") {
        setValue(name, validFiles[0] as any, { shouldValidate: true });
      } else {
        setValue(name, [...currentArray, ...validFiles] as any, {
          shouldValidate: true,
        });
      }
    }

    event.target.value = "";
  };

  const handleRemove = (index: number) => {
    const current = getValues(name);
    if (type === "single") {
      setValue(name, null as any);
    } else {
      const updated = [...(Array.isArray(current) ? current : [])];
      updated.splice(index, 1);
      setValue(name, updated as any);
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      {label && <Label>{label}</Label>}

      <Label
        htmlFor={name}
        className={cn(
          "flex flex-col items-center text-secondary-20 font-medium font-inter justify-center py-6 px-4 border-2 border-dashed rounded-lg cursor-pointer transition-colors hover:bg-muted/50",
          disabled && "opacity-50 cursor-not-allowed"
        )}
      >
        <Input
          id={name}
          type="file"
          accept={accept}
          multiple={type === "multiple"}
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />

        <Camera className="h-10 w-10 text-muted-foreground mb-2" />
        <span className="text-sm font-medium text-muted-foreground">
          {placeholder ||
            (type === "single" ? "Upload an image" : "Upload images")}
        </span>
        <span className="text-xs text-muted-foreground mt-1">
          {accept} • {maxSizeBytes && `Max ${formatFileSize(maxSizeBytes)}`}
          {(minWidth || minHeight || maxWidth || maxHeight) && (
            <span className="block">
              {minWidth && minHeight && `Min: ${minWidth}×${minHeight}px`}
              {maxWidth && maxHeight && ` • Max: ${maxWidth}×${maxHeight}px`}
            </span>
          )}
        </span>
      </Label>

      {validationErrors.length > 0 && (
        <ul className="text-sm text-destructive space-y-1">
          {validationErrors.map((err, i) => (
            <li key={i}>{err}</li>
          ))}
        </ul>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field: { value } }) => {
          const images = processImageValue(value);
          return (
            <div className="flex flex-wrap gap-3">
              {images.map((img, idx) => (
                <HoverCard key={idx}>
                  <HoverCardTrigger asChild>
                    <div className="relative group">
                      <div className="w-20 h-20 rounded overflow-hidden border bg-muted">
                        <Image
                          src={img.src}
                          alt={img.name}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(idx)}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-white rounded-full opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  </HoverCardTrigger>
                  <HoverCardContent>
                    <Image
                      src={img.src}
                      alt={img.name}
                      width={200}
                      height={200}
                      className="rounded object-cover"
                    />
                    <p className="text-xs mt-2">{img.name}</p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}
