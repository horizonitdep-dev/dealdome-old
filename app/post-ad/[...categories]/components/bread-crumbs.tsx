import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { usePostAdContext } from "@/contexts/post-ad";
import { cn } from "@/lib/utils";
import { Home } from "lucide-react";
import Link from "next/link";
import React from "react";

const BreadCrumbs = () => {
  const { pathSegments, setShowStaticForm, resetAllForms, currentCategory } =
    usePostAdContext();
  // value to render number of nested categories
  const MAX_VISIBLE_CATEGORIES = 3;

  // Determine segments to show
  const segmentsToShow =
    pathSegments && pathSegments.length > MAX_VISIBLE_CATEGORIES
      ? pathSegments.slice(-MAX_VISIBLE_CATEGORIES)
      : pathSegments;

  const showEllipsis =
    pathSegments && pathSegments.length > MAX_VISIBLE_CATEGORIES;

  return (
    <Breadcrumb className="max-w-fit px-2">
      <BreadcrumbList>
        <BreadcrumbItem>
          <Link href="/post-ad/select-category">
            <Home
              className="hover:text-primary transition-all"
              size={18}
              strokeWidth={2}
            />
          </Link>
        </BreadcrumbItem>

        {showEllipsis && (
          <>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <span className="text-gray-500 ">...</span>
            </BreadcrumbItem>
          </>
        )}

        {segmentsToShow?.map((segment, i) => {
          // Calculate correct index in the original pathSegments
          const originalIndex =
            pathSegments && pathSegments.length - segmentsToShow.length + i;

          return (
            <BreadcrumbItem key={originalIndex}>
              <BreadcrumbSeparator />
              <Link
                onClick={() => {
                  if (currentCategory?.name === segment) {
                    setShowStaticForm(true);
                    resetAllForms();
                  }
                }}
                href={`/post-ad/${pathSegments
                  ?.slice(0, (originalIndex ?? 0) + 1)
                  .join("/")}`}
                className="w-full max-w-[130px] truncate"
              >
                <BreadcrumbPage
                  className={cn(
                    "font-semibold font-inter capitalize",
                    pathSegments &&
                      pathSegments.length - 1 === originalIndex &&
                      "text-primary"
                  )}
                >
                  {segment}
                </BreadcrumbPage>
              </Link>
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default BreadCrumbs;
