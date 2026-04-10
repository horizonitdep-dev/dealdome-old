/* eslint-disable @typescript-eslint/no-explicit-any */
import { Badge } from "@/components/ui/badge";
import { excludedFields } from "@/constants/excluded-fields";
import { toReadableFormat } from "@/lib/utils";
import React from "react";

const ProductCondition = ({ extraFields }: { extraFields: any }) => {
  const filteredData = Object.entries(extraFields ?? {}).filter(
    ([key]) => !excludedFields.includes(key)
  );

  // Take first 4 key-value pairs (or all if fewer than 4)
  const displayData = filteredData.slice(0, 4);

  if (displayData.length === 0)
    return (
      <p className="text-gray-500 font-semibold text-h2 my-space-3">
        No additional details available.
      </p>
    );

  return (
    <div className="border-[#E9E9E9] py-space-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-space-5 xl:grid-cols-4 gap-space-4">
        {displayData.map(([key, value], index) => (
          <div
            key={index}
            className="sm:min-w-[170px] w-full pl-space-4 pr-space-6 py-space-3 text-left rounded-md bg-[#F5F5F5]"
          >
            <h3 className="text-h3 sm:text-h2 text-left capitalize line-clamp-1">
              {toReadableFormat(key)}
            </h3>
            <h1 className="font-semibold text-h3 sm:text-h2">
              {Array.isArray(value) ? (
                <div className="flex gap-2 flex-wrap">
                  {value.map((item) => (
                    <Badge variant={"outline"} key={item}>
                      {item}
                    </Badge>
                  ))}
                </div>
              ) : typeof value === "boolean" ? (
                value ? (
                  "Yes"
                ) : (
                  "No"
                )
              ) : (
                (value as string | number)
              )}{" "}
              {/* Explicitly type as string or number */}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductCondition;
