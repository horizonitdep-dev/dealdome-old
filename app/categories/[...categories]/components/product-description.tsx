import React from "react";

const ProductDescription = ({ description }: { description: string }) => {
  // Split description by newline characters and clean up
  const descriptionLines = description
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line !== "");

  return (
    <div className="space-y-4">
      <h2 className="font-sf-pro text-xl w-full font-bold tracking-wider">
        Description
      </h2>
      <div className="space-y-2">
        {descriptionLines.map((line, index) => (
          <p
            key={index}
            className="capitalize text-h2 text-left font-normal tracking-wide w-full"
          >
            {line.startsWith("✅") ? line : ` ${line}`}
          </p>
        ))}
      </div>
    </div>
  );
};

export default ProductDescription;
