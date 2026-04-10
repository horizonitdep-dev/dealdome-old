"use client";
import React from "react";
import ProductCard from "./product-card";
import { ElectricProducts } from "@/constants/categories";

const List = () => {
  return (
    <div className="grid grid-flow-col grid-rows-2 gap-4">
      {ElectricProducts?.map(
        (product, index) => (
          // view === "grid" ? (
          <ProductCard
            key={index}
            redirectUrl="/"
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            {...product}
          />
        )
        // ) : (
        //   <ListCard key={index} {...product} />
        // )
      )}
    </div>
  );
};

export default List;
