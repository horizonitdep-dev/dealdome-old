import React from "react";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { useFilterStore } from "@/store/filter";
import { toggleSlugOrURI } from "@/lib/utils";

const FilterActionBar = ({
  price,
  setPrice,
}: {
  price: { from: number | null; to: number | null };
  setPrice: (price: { from: number | null; to: number | null }) => void;
}) => {
  const { filters, removeFilterField } = useFilterStore();

  return (
    <div className="flex items-center gap-space-4 flex-wrap">
      {Object.entries(filters).map(([key, value], index) => (
        <Button
          key={index}
          onClick={() => removeFilterField(key)}
          className="capitalize hover:bg-primary-90 hover:text-white hover:border-0 rounded-full border h-8 border-secondary-30 bg-[#F7F7F7] text-secondary-30 text-h4 font-normal tracking-widest relative"
        >
          {toggleSlugOrURI(key)}
          {typeof value !== "boolean" &&
            Array.isArray(value) &&
            value.length > 0 && (
              <span className="absolute bg-primary flex items-center justify-center text-white rounded-full -right-1 -top-1 text-[10px] size-4">
                {Array.isArray(value) ? value.length : null}
              </span>
            )}
          <X size={15} />
        </Button>
      ))}

      {(price.from !== null && price.from !== 0) ||
      (price.to !== null && price.to !== 0) ? (
        <Button
          onClick={() => {
            setPrice({ from: 0, to: 0 });
          }}
          className="capitalize hover:bg-primary-90 hover:text-white hover:border-0 rounded-full border h-8 border-secondary-30 bg-[#F7F7F7] text-secondary-30 text-h4 font-normal tracking-widest relative"
        >
          <span className="text-[9px] -mr-1">AED</span>
          {price.from !== null && price.from !== 0 ? price.from : ""}
          {" - "}
          <span className="text-[9px] -mr-1">AED</span>
          {price.to !== null && price.to !== 0 ? price.to : "any"}
          <X size={15} />
        </Button>
      ) : null}

      {Object?.keys(filters).length > 0 && (
        <Button
          variant={"link"}
          onClick={() => useFilterStore.setState({ filters: {} })}
          className="capitalize text-[#6F6F6F] px-0 tracking-wider text-h4 font-normal"
        >
          Clear All
        </Button>
      )}
    </div>
  );
};

export default FilterActionBar;
