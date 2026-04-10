import { cn } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import { Separator } from "../ui/separator";
import { Badge } from "../ui/badge";
import Link from "next/link";

interface ProductCardProps {
  images: string | string[];
  title: string;
  description: string;
  className?: string;
  imageClassName?: string;
  width?: number;
  height?: number;
  onClick?: () => void;
  minWidth?: boolean;
  discount?: number;
  price?: number;
  deal?: boolean;
  isFeatured?: boolean;
  redirectUrl?: string;
}

const DealProductCard: React.FC<ProductCardProps> = ({
  images,
  isFeatured,
  title,
  className = "",
  imageClassName = "",
  width = 226,
  height = 180,
  price,
  deal,
  discount,
  redirectUrl,
  minWidth = true,
}) => {
  return (
    <Link href={redirectUrl ? redirectUrl : "/"}>
      <div
        // href={redirectUrl ?? "/"}
        className={cn(
          `w-full shadow-md min-h-[300px] select-none border border-secondary-10 rounded-2xl p-space-3 mx-0 space-y-space-3 hover:shadow-xl transition-shadow duration-200 cursor-pointer`,
          className,
          minWidth && "sm:min-w-[250px]"
        )}
        role="button"
        tabIndex={0}
      >
        <div className={`relative ${imageClassName} bg-[#F5F5F5] rounded-lg`}>
          <Image
            unoptimized
            src={typeof images === "string" ? images : images?.[0]}
            alt={title}
            width={width}
            height={height}
            className="rounded-lg h-[180px] w-full object-cover"
          />

          {/* //? Badges for featured amd discount */}
          <div className="font-sf-pro absolute right-2 top-2 flex flex-col gap-3">
            {deal && discount && (
              <Badge className="bg-[#E55355] w-fit rounded-full italic ">
                {" "}
                {discount}% OFF
              </Badge>
            )}
            {isFeatured && (
              <Badge className="bg-[#E55355] text-[10px] tracking-widest w-fit bg-featured border-0 h-[24px]">
                Featured
              </Badge>
            )}
          </div>
        </div>

        <div className="font-normal space-y-space-1">
          <h2 className="font-sf-pro font-normal text-h2 truncate capitalize">
            {title}
          </h2>
          {deal && discount && price && (
            <h2 className="font-bold text-h2 truncate capitalize">
              AED{" "}
              {Number.isInteger(price * (1 - discount / 100))
                ? price * (1 - discount / 100)
                : (price * (1 - discount / 100)).toFixed(2)}
            </h2>
          )}
          {/* {!deal && (
          <div
            className={`text-h2 font-normal ${
              truncateLines > 1 ? `line-clamp-${truncateLines}` : "truncate"
            }`}
          >
            {description}
          </div>
        )} */}

          {deal && discount && (
            <div className="w-full font-sf-pro flex items-center text-sm font-normal gap-2">
              <p className="line-through text-secondary-20">
                AED {Number.isInteger(price) ? price : price?.toFixed(2)}
              </p>
              <Separator
                orientation="vertical"
                className="bg-secondary-10 h-4"
              />
              <span className="text-secondary-30 font-medium">
                {discount} % OFF
              </span>
            </div>
          )}
        </div>
        {/* {redirectUrl && <Link className="sr-only" href={redirectUrl}></Link>} */}
      </div>
    </Link>
  );
};

export default DealProductCard;
