import React from "react";
import { Skeleton } from "../ui/skeleton";

const ProductSkeleton = () => {
  return (
    <div className="w-fit shadow-md min-h-[300px] select-none border border-secondary-10 rounded-2xl p-space-3 mx-0 space-y-space-3 hover:shadow-xl transition-shadow ">
      <Skeleton className="w-[226px] h-[180px] rounded-2xl" />
      <Skeleton className="w-2/4 h-6 rounded-2xl" />
      <Skeleton className="w-1/2 h-6 rounded-2xl" />
      <Skeleton className="w-5/6 h-6 rounded-2xl" />
    </div>
  );
};

export default ProductSkeleton;
