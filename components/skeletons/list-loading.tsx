import React, { Fragment } from "react";
import { Skeleton } from "../ui/skeleton";
import { Separator } from "../ui/separator";

const ListSkeleton = () => {
  return (
    <div className="space-y-6">
      {[1, 2, 3].map((item) => (
        <Fragment key={item}>
          <div className="w-full space-y-space-4 lg:space-y-0 md:flex justify-start items-center md:items-start md:flex-row gap-4">
            <Skeleton className="mx-auto md:mx-0 size-[250px] object-scale-down rounded-lg shrink-0" />
            <div className="flex-1 space-y-space-5 w-fit mx-auto">
              <Skeleton className=" h-4 w-[250px] md:w-[75%]" />
              <Skeleton className=" h-4 w-[180px] md:w-[50%]" />
              <Skeleton className=" h-4 w-[150px] md:w-[25%]" />
            </div>
          </div>
          <Separator className="last:hidden my-space-4" />
        </Fragment>
      ))}
    </div>
  );
};

export default ListSkeleton;
