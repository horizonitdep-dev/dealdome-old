import HorizontalProductCard from "@/components/common/horizontal-card";
import ListSkeleton from "@/components/skeletons/list-loading";
import { LiveAD } from "@/types/ad";
import React, { memo, useMemo } from "react";

const ListView = memo(
  ({ data, isLoading }: { data: LiveAD[]; isLoading?: boolean }) => {
    const memoizedItems = useMemo(
      () =>
        isLoading ? (
          <ListSkeleton />
        ) : (
          data.map((product) => (
            <HorizontalProductCard
              userName={product.owner.firstName}
              adDetails={product}
              className="w-full"
              key={product._id}
              adID={product._id}
              redirectUrl={getRedirectUrl(product)}
              {...product}
            />
          ))
        ),
      [data, isLoading]
    );

    return <div className="space-y-gutter-condensed">{memoizedItems}</div>;
  }
);

const getRedirectUrl = (product: LiveAD) => {
  const categories = product.relatedCategories
    .map((category) => decodeURIComponent(category))
    .join("/");

  return `/categories/${categories}/${encodeURIComponent(product.title)}?id=${
    product._id
  }`;
};

ListView.displayName = "ListView";
export default ListView;
