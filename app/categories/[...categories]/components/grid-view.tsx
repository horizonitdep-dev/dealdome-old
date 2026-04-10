import ProductCard from "@/components/common/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import { AD } from "@/interfaces/ad";
import React, { memo, useMemo } from "react";

const GridView = memo(
  ({ data, isLoading }: { data: AD[]; isLoading?: boolean }) => {
    const skeletonItems = useMemo(
      () =>
        Array.from({ length: 8 }).map((_, index) => (
          <div
            className="border w-full max-w-[250px] p-space-3 space-y-space-3 rounded-lg"
            key={`skeleton-${index}`}
          >
            <Skeleton className="max-w-[226px] h-[180px]" />
            <Skeleton className="w-1/2 h-6" />
            <Skeleton className="w-3/4 h-6" />
            <Skeleton className="w-5/6 h-6" />
          </div>
        )),
      []
    );

    const productItems = useMemo(
      () =>
        data?.map((product) => (
          <ProductCard
            key={product._id}
            redirectUrl={getRedirectUrl(product)}
            minWidth={false}
            className=""
            description={product?.description}
            images={product?.images}
            title={product?.title}
            price={product?.price}
            isFeatured={product.extraFields?.isFeatured}
            deal={product.extraFields?.deal || product?.deal}
          />
        )),
      [data]
    );

    return (
      <div className="grid sm:grid-rows-[repeat(auto-fit,minmax(0,1fr))] grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-gutter-condensed">
        {isLoading ? skeletonItems : productItems}
      </div>
    );
  }
);

const getRedirectUrl = (product: AD) => {
  const categories = product.relatedCategories
    .map((category) => decodeURIComponent(category))
    .join("/");

  return `/categories/${categories}/${encodeURIComponent(product.title)}?id=${
    product._id
  }`;
};

GridView.displayName = "GridView";
export default GridView;
