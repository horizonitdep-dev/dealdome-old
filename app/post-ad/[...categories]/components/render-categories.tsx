import { Category } from "@/types/categories";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const RenderCategories = React.memo(
  ({ currentCategory }: { currentCategory: Category }) => {
    const path = usePathname();
    const { children } = currentCategory;

    return (
      <div>
        {children.map(({ _id, name, desc }) => (
          <Link key={_id} href={`${path}/${name}`} prefetch>
            <div className="block w-full border-b p-space-3 relative hover:bg-gray-50 cursor-pointer">
              <h2 className="text-h3 font-inter font-semibold capitalize">
                {name}
              </h2>
              {desc && (
                <p className="text-sm w-[95%] font-inter text-secondary-20 truncate">
                  {desc}
                </p>
              )}
              <ChevronRight className="absolute right-2 top-5" />
            </div>
          </Link>
        ))}
      </div>
    );
  }
);

// Set display name
RenderCategories.displayName = "RenderCategories";

export default RenderCategories;
