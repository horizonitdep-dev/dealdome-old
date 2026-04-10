import { Badge } from "@/components/ui/badge";
import { toReadableFormat } from "@/lib/utils";
import React from "react";

const ProductFeatures = ({
  name,
  values,
}: {
  name: string;
  values: string[];
}) => {
  return (
    <div className="space-y-4">
      <h2 className="font-sf-pro text-xl w-full font-bold tracking-wider capitalize">
        {toReadableFormat(name)}
      </h2>
      <div className="flex gap-3 flex-wrap w-full ">
        {values.map((item) => (
          <Badge
            variant={"outline"}
            key={item}
            className="py-2 rounded-lg sm:w-fit"
          >
            {item}
          </Badge>
        ))}
      </div>
    </div>
  );
};

export default ProductFeatures;
