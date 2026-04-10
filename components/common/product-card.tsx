import { cn, formatCurrency } from "@/lib/utils";
import Image from "next/image";
import React from "react";
import { Badge } from "../ui/badge";
import Link from "next/link";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"; // adjust path as needed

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

const ProductCard: React.FC<ProductCardProps> = ({
  images,
  isFeatured,
  title,
  description,
  className = "",
  imageClassName = "",
  price,
  redirectUrl,
  minWidth = true,
}) => {
  const imageArray = Array.isArray(images) ? images : [images];

  return (
    <div
      className={cn(
        `w-full max-w-[226px] group shadow-md min-h-[300px] select-none border border-secondary-10 rounded-2xl p-space-3 mx-0 space-y-space-3 hover:shadow-xl transition-shadow duration-200 cursor-pointer relative`,
        className,
        minWidth && "sm:min-w-[250px]"
      )}
      role="button"
      tabIndex={0}
    >
      <Link
        href={redirectUrl ?? "/"}
        className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-transparent z-1000"
      ></Link>
      <div className={`relative ${imageClassName} bg-[#F5F5F5] rounded-lg`}>
        <Carousel className="w-full">
          <CarouselContent>
            {imageArray.map((img, index) => (
              <CarouselItem key={index}>
                <Image
                  unoptimized
                  src={img}
                  alt={`${title}-${index}`}
                  width={226}
                  height={180}
                  className="rounded-lg h-[180px] w-full max-w-[226px] object-cover"
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="bg-gray-700/50 text-white z-10000 lg:invisible group-hover:visible rounded-lg w-6" />
          <CarouselNext className="bg-gray-700/50 text-white z-1000 lg:invisible group-hover:visible rounded-lg w-6" />
        </Carousel>

        {/* Featured Badge */}
        <div className="font-sf-pro absolute right-2 top-2 flex flex-col gap-3">
          {isFeatured && (
            <Badge className="bg-[#E55355] text-[10px] tracking-widest w-fit bg-featured border-0 h-[24px]">
              Featured
            </Badge>
          )}
        </div>
      </div>

      <div className="font-normal space-y-space-1">
        <h2 className="font-bold text-h2 truncate capitalize">
          {price && formatCurrency(price)}
        </h2>
        <h2 className="font-sf-pro font-normal text-h2 truncate capitalize">
          {title}
        </h2>
        <p className="leading-5 truncate text-sm text-[#6f6f6f]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
