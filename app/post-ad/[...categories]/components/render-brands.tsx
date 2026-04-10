import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { usePostAdContext } from "@/contexts/post-ad";
import { Category } from "@/types/categories";
import { ChevronRight } from "lucide-react";
import React from "react";

const RenderBrands = React.memo(
  ({ currentCategory }: { currentCategory: Category }) => {
    const { setBrand } = usePostAdContext();

    return (
      <div>
        {currentCategory.brands.map((brand) => (
          <Label
            key={brand._id}
            className="flex justify-between cursor-pointer"
            onClick={() => setBrand(brand.name as string)} // Clicking anywhere selects the brand
          >
            <div className="w-full border-b p-space-3 relative hover:bg-gray-50">
              <h2 className="text-h3 font-inter font-semibold capitalize">
                {brand.name}
              </h2>
              {brand.description && (
                <p className="text-xs text-secondary-20">{brand.description}</p>
              )}
              <ChevronRight className="absolute right-2 top-5" />
            </div>
            {/* Hidden Button for Accessibility */}
            <Button className="sr-only" type="button">
              Select {brand.name}
            </Button>
          </Label>
        ))}
      </div>
    );
  }
);

// ✅ Set display name for better debugging
RenderBrands.displayName = "RenderBrands";

export default RenderBrands;
