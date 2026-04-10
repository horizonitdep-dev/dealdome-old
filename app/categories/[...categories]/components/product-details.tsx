/* eslint-disable @typescript-eslint/no-explicit-any */
import { Badge } from "@/components/ui/badge";
import { excludedFields } from "@/constants/excluded-fields";
import { toReadableFormat } from "@/lib/utils";
import React from "react";

const ProductDetails = ({ extraFields }: { extraFields: any }) => {
  const filteredData = Object?.entries(extraFields ?? {}).filter(
    ([key]) => !excludedFields.includes(key) && !Array.isArray(extraFields[key])
  );

  return (
    <div className="space-y-space-4 first:space-y-space-0">
      <h2 className="font-sf-pro text-xl w-full font-bold tracking-wider">
        Product Details
      </h2>
      <div className="space-y-space-4 grid grid-cols-1 md:grid-cols-2 gap-x-8">
        {filteredData.map(([key, value], i) => (
          <div className="flex max-w-md capitalize" key={i}>
            <p className=" text-[#505050] text-h2 truncate font-normal w-1/2  min-w-[150px]">
              {toReadableFormat(key)}
            </p>
            <p className="font-medium text-h2 w-1/2">
              {Array.isArray(value) ? (
                <div className="flex gap-2 flex-wrap">
                  {value.map((item) => (
                    <Badge variant={"outline"} key={item}>
                      {item}
                    </Badge>
                  ))}
                </div> // Explicitly type as string[]
              ) : typeof value === "boolean" ? (
                value ? (
                  "Yes"
                ) : (
                  "No"
                )
              ) : (
                (value as string | number)
              )}{" "}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductDetails;
