/* eslint-disable @typescript-eslint/no-explicit-any */
import { Input } from "@/components/ui/input";
import {
  Control,
  Controller,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/types/categories";
import { ColorInput } from "@/components/common/color-input";
import { LocationSelect } from "@/components/select-input";
import { motion } from "framer-motion";
import MapLocationInput from "../../ad-location/components/map-location-input";
import { cn, toggleSlugOrURI } from "@/lib/utils";
import { useEffect } from "react";
import { ImageInput } from "@/components/common/image-input";

interface RenderFieldProps {
  field: Field;
  control: Control<any>;
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
}

export default function RenderField({
  field,
  control,
  setValue,
  watch,
}: RenderFieldProps) {
  const fieldName = field.name;
  const dependsOnKey = field.dependsOn?.trim() || "";
  const dependsOnValue = watch(dependsOnKey as any);

  const resolveOptions = () => {
    if (dependsOnKey !== "" && field.dependsOn) {
      const parentKey = dependsOnValue != null ? String(dependsOnValue) : "";

      const hasOptionalMap =
        field.optionalMapOfArray &&
        Object.keys(field.optionalMapOfArray).length > 0;

      const mappedOptions =
        hasOptionalMap && parentKey && field.optionalMapOfArray![parentKey];

      // If mappedOptions is found and is non-empty, use it
      if (mappedOptions && mappedOptions.length > 0) {
        return mappedOptions;
      }

      //  Otherwise fallback to optionalArray
      return field.optionalArray || [];
    }

    return field.optionalArray || [];
  };

  const options = resolveOptions();

  // ✅ Reset value if parent changes and current value invalid
  useEffect(() => {
    if (dependsOnKey && field.dependsOn) {
      const currentValue = watch(fieldName);
      const parentKey = dependsOnValue != null ? String(dependsOnValue) : "";

      let validOptions: string[] = [];

      const hasOptionalMap =
        field.optionalMapOfArray &&
        Object.keys(field.optionalMapOfArray).length > 0;

      if (hasOptionalMap && field.optionalMapOfArray![parentKey]) {
        validOptions = field.optionalMapOfArray![parentKey];
      } else if (field.optionalArray) {
        validOptions = field.optionalArray;
      }

      if (!validOptions.includes(currentValue)) {
        setValue(fieldName, "", { shouldValidate: true });
      }
    }
  }, [dependsOnValue]);

  const getDefaultValue = (type: string) => {
    switch (type) {
      case "bool":
        return false;
      case "number":
      case "int":
        return undefined;
      case "checkboxes":
      case "[]string":
        return [];
      case "image":
      case "location":
        return null;
      default:
        return "";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, staggerChildren: 0.1 }}
      className="w-full"
    >
      <Controller
        name={fieldName}
        control={control}
        defaultValue={getDefaultValue(field.type)}
        render={({ field: { onChange, value }, fieldState: { error } }) => {
          switch (field.type) {
            case "text":
            case "string":
              return (
                <Input
                  type="text"
                  placeholder={`Enter ${toggleSlugOrURI(field.name)}`}
                  onChange={onChange}
                  value={value || ""}
                  isInvalid={!!error}
                  className={cn(
                    "w-full text-sm font-inter font-medium text-gray-400",
                    value && "text-gray-800"
                  )}
                />
              );

            case "textArea":
            case "testArea":
              return (
                <Textarea
                  className={cn(
                    "h-40 text-secondary-30",
                    value && "text-gray-800"
                  )}
                  onChange={onChange}
                  value={value || ""}
                  isInvalid={!!error}
                  placeholder="Describe your ad here"
                />
              );

            case "number":
            case "int":
              return (
                <>
                  <Input
                    type="number"
                    min={field.min ?? undefined}
                    max={field.max ?? undefined}
                    inputMode="numeric"
                    placeholder={`Enter ${toggleSlugOrURI(field.name)}`}
                    value={
                      value === undefined || value === null ? "" : String(value)
                    }
                    onChange={(e) =>
                      onChange(
                        e.target.value === ""
                          ? undefined
                          : Number(e.target.value)
                      )
                    }
                    isInvalid={!!error}
                    className={cn(
                      "appearance-none w-full text-sm font-inter font-medium text-gray-400",
                      value && "text-gray-800"
                    )}
                  />
                  {Number.isFinite(field.max ?? NaN) &&
                    field.max !== undefined &&
                    value > field.max && (
                      <span className="text-sm text-destructive">
                        Maximum is {field.max}
                      </span>
                    )}
                </>
              );

            case "color":
              return (
                <ColorInput
                  value={value}
                  onChange={onChange}
                  isInvalid={!!error}
                />
              );

            case "dropdown":
            case "selection":
              return (
                <Select onValueChange={onChange} value={value ?? ""}>
                  <SelectTrigger
                    className={cn(
                      "w-full font-medium h-12 capitalize font-inter text-gray-400",
                      value && "text-gray-800"
                    )}
                  >
                    <SelectValue
                      className="text-gray-400"
                      placeholder="Select an option"
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {options?.map((option: string) => (
                      <SelectItem
                        key={option}
                        value={option}
                        className="capitalize font-medium text-sm font-inter"
                      >
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              );

            case "searchableDropdown":
              return (
                <LocationSelect
                  options={options || []}
                  value={value ?? ""}
                  onValueChange={onChange}
                />
              );

            case "checkboxes":
            case "[]string":
              return (
                <div className="space-y-2 grid grid-cols-2 gap-4 justify-self-start">
                  {field.optionalArray?.map((option: string, i: number) => {
                    const currentValues: string[] = watch(field.name) || [];
                    const isChecked = currentValues.includes(option);

                    return (
                      <div key={option} className="flex items-center space-x-2">
                        <Checkbox
                          id={`${field.name}-${i}`}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const updatedValues = checked
                              ? [...currentValues, option]
                              : currentValues.filter((v) => v !== option);

                            setValue(field.name, updatedValues, {
                              shouldValidate: !field.isOptional,
                            });
                          }}
                        />
                        <Label
                          htmlFor={`${field.name}-${i}`}
                          className={cn(
                            "text-sm capitalize cursor-pointer hover:text-primary-70",
                            isChecked && "text-primary-70"
                          )}
                        >
                          {option}
                        </Label>
                      </div>
                    );
                  })}
                </div>
              );

            case "bool":
              return (
                <Label
                  htmlFor={field.name}
                  className="flex flex-row cursor-pointer items-center justify-between rounded-lg border p-3 shadow-xs"
                >
                  <div>
                    <p className="capitalize text-sm">
                      {field.name.replace(/_/g, " ")}
                    </p>
                    <span className="text-sm font-medium text-gray-500">
                      {field.description || "Check this switch to enable"}
                    </span>
                  </div>
                  <Switch
                    id={field.name}
                    checked={!!value}
                    onCheckedChange={onChange}
                  />
                </Label>
              );

            case "image":
              return (
                <ImageInput
                  control={control}
                  name={field.name}
                  type="multiple"
                  maxSizeBytes={5 * 1024 * 1024} // 5MB
                  minWidth={200}
                  minHeight={200}
                  maxWidth={2000}
                  maxHeight={2000}
                  placeholder="Upload images"
                />
              );

            case "location":
              return (
                <MapLocationInput
                  value={value}
                  onChange={onChange}
                  isInvalid={!!error}
                />
              );

            default:
              return <div>Unsupported field type: {field.type}</div>;
          }
        }}
      />
    </motion.div>
  );
}
