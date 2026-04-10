import React, { useMemo } from "react";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { Category } from "@/types/categories";
import { Switch } from "../ui/switch";
import { toggleSlugOrURI } from "@/lib/utils";
import { useFilterStore } from "@/store/filter";
import { Skeleton } from "../ui/skeleton";
import { constantFilters } from "@/constants/filters";

const Filters = ({
  fields,
  loading,
  price,
  setPrice,
}: {
  fields: Category["fields"];
  price: { from: number | null; to: number | null };
  setPrice: (price: { from: number | null; to: number | null }) => void;
  loading: boolean;
  totalResults?: number;
}) => {
  const { filters, toggleCheckbox, toggleSwitch } = useFilterStore();

  const combinedFilters = useMemo(() => {
    const transformedFields =
      fields?.map((field) => ({
        key: field.name,
        name: field.name,
        type: field.type,
        optionalArray:
          field && (field.optionalArray?.length ?? 0) > 0
            ? field.optionalArray
            : (field.optionalMapOfArray ?? []),
      })) ?? [];

    return [...transformedFields, ...constantFilters];
  }, [fields]);

  if (loading) {
    return (
      <div className="bg-white w-[200px]">
        <h1 className="text-xl text-left mt-8 mb-6">Filters</h1>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index + index}>
            <Skeleton className="h-6 w-full" />
            <div className="space-y-4 mt-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div className="flex items-center gap-3" key={index}>
                  <Skeleton className="h-6 w-[30px]" />
                  <Skeleton className="h-6 w-full" />
                </div>
              ))}
            </div>
            <Separator className="my-space-4" />
          </div>
        ))}
      </div>
    );
  }

  if (!fields) {
    // This is a real error case — fields didn't load
    return (
      <div className="bg-white w-[200px] p-4">Failed to load filters.</div>
    );
  }

  if (!Array.isArray(fields) || fields.length === 0) {
    // No filters to show
    return (
      <div className="bg-white w-[200px] p-4">No filter options available.</div>
    );
  }

  // Show filters even if totalResults is 0

  return (
    <div className="bg-white w-[200px]">
      <h1 className="text-xl text-left mt-8 mb-6">Filters</h1>
      {combinedFilters
        ?.filter((field) => {
          const hasOptions =
            Array.isArray(field?.optionalArray) &&
            field!.optionalArray.length > 0;

          return hasOptions || field.type === "bool";
        })
        .map((field) => {
          const isBoolean = field.type === "bool";
          const fieldLabel = toggleSlugOrURI(field.name);

          return (
            <div key={field.name}>
              {!isBoolean && (
                <h3 className="font-medium mb-3 text-h3 text-left capitalize">
                  {fieldLabel}:
                </h3>
              )}

              <div className="space-y-2">
                {isBoolean ? (
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor={field.name}
                      className="font-medium text-h3 text-left capitalize"
                    >
                      {field.name.replace(/_/g, " ")}
                    </label>
                    <Switch
                      checked={Boolean(filters[field.key])}
                      onCheckedChange={() => toggleSwitch(field.key)}
                      id={field.name}
                    />
                  </div>
                ) : (
                  Array.isArray(field.optionalArray) &&
                  field.optionalArray.map((option, i) => {
                    const isChecked =
                      (filters[field.name] as string[])?.includes(option) ??
                      false;
                    const optionLabel = toggleSlugOrURI(option);

                    return (
                      <div className="flex items-center gap-3" key={i}>
                        <Checkbox
                          id={option}
                          checked={isChecked}
                          onCheckedChange={() =>
                            toggleCheckbox(field.name, option)
                          }
                        />
                        <label
                          htmlFor={option}
                          className="text-h4 truncate font-normal capitalize"
                        >
                          {optionLabel}
                        </label>
                      </div>
                    );
                  })
                )}
              </div>

              <Separator className="my-space-4" />
            </div>
          );
        })}
      {/* Price Range Section */}
      <>
        <h3 className="font-medium mb-3 text-h3 text-left">Price:</h3>
        <div className="space-y-space-3 my-space-6">
          <div className="text-left space-y-space-1">
            <label
              htmlFor="from"
              className="font-roboto font-normal text-h3 text-secondary-20 text-left"
            >
              From
            </label>
            <Input
              id="from"
              name="from"
              type="number"
              value={price.from || ""}
              onChange={(e) =>
                setPrice({
                  from: price.from,
                  to: e.target.value === "" ? null : Number(e.target.value),
                })
              }
              className="w-full px-3 py-2 border border-secondary-10 text-[#6F6F6F] font-sf-pro text-h4 rounded-md"
            />
          </div>

          <div className="space-y-space-1 text-left">
            <label
              htmlFor="to"
              className="font-roboto font-normal text-h3 text-left text-secondary-20"
            >
              Upto
            </label>
            <Input
              id="to"
              name="to"
              type="number"
              value={price.to || ""}
              onChange={(e) => {
                setPrice({
                  from: price.from,
                  to: Number(e.target.value),
                });
              }}
              placeholder="Any"
              className="w-full px-3 py-2 border border-secondary-10 text-[#6F6F6F] font-sf-pro text-h4 rounded-md"
            />
          </div>
        </div>
      </>
      {/* <Separator className="my-space-4" /> */}
      {/* Year Range Section */}
      <>
        <h3 className="font-medium mb-3 text-h3 text-left">Year:</h3>
        <div className="space-y-space-3 text-left">
          <div className="space-y-space-1">
            <label
              htmlFor="from"
              className="font-roboto font-normal text-h3 text-secondary-20"
            >
              From
            </label>
            <Input
              id="from"
              type="number"
              placeholder="0"
              className="w-full px-3 py-2 border border-secondary-10 text-[#6F6F6F] font-sf-pro text-h4 rounded-md"
            />
          </div>
          <div className="space-y-space-1 mb-3 text-left">
            <label
              htmlFor="from"
              className="font-roboto font-normal text-h3 text-secondary-20"
            >
              Upto
            </label>
            <Input
              id="from"
              type="number"
              placeholder="Any"
              className="w-full px-3 py-2 border border-secondary-10 text-[#6F6F6F] font-sf-pro text-h4 rounded-md"
            />
          </div>
        </div>
      </>
      {/* <Separator className="my-space-4" /> */}
    </div>
  );
};

export default Filters;
