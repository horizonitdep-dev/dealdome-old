"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Images } from "lucide-react";

interface ImageGridProps {
  images: string[];
  alt?: string;
  className?: string;
  aspectRatio?: "square" | "video" | "wide";
  onClick?: (index: number) => void;
  openImageDialog?: () => void;
}

export default function ProductGallery({
  images,
  alt = "Image",
  className = "",
  aspectRatio = "square",
  onClick,
  openImageDialog,
}: ImageGridProps) {
  const [imageCount, setImageCount] = useState(images?.length);
  const hasImages = images?.length > 0;
  const extraImages = images?.length > 3 ? images?.length - 3 : 0;

  // Set aspect ratio class based on prop
  const getAspectRatioClass = () => {
    switch (aspectRatio) {
      case "square":
        return "aspect-square";
      case "video":
        return "aspect-video";
      case "wide":
        return "aspect-video";
      default:
        return "aspect-square";
    }
  };

  // Update image count if images array changes
  useEffect(() => {
    setImageCount(images?.length);
  }, [images]);

  // If no images, return null
  if (!hasImages) return null;

  return (
    <div
      className={`w-full overflow-hidden rounded-lg ${className}`}
      onClick={openImageDialog}
    >
      {/* Single image layout */}
      {imageCount === 1 && (
        <div className="relative h-full w-full">
          <Image
            src={images[0] || "/placeholder.svg"}
            alt={`${alt} 1`}
            unoptimized
            fill
            className={`object-contain ${getAspectRatioClass()}`}
            onClick={() => onClick && onClick(0)}
          />
        </div>
      )}

      {/* Two images layout */}
      {imageCount === 2 && (
        <div className="grid h-full w-full grid-cols-1 gap-1 md:grid-cols-2">
          <div className="relative">
            <Image
              src={images[0] || "/placeholder.svg"}
              alt={`${alt} 1`}
              fill
              unoptimized
              className={`object-contain ${getAspectRatioClass()}`}
              onClick={() => onClick && onClick(0)}
            />
          </div>
          <div className="relative">
            <Image
              src={images[1] || "/placeholder.svg"}
              alt={`${alt} 2`}
              fill
              unoptimized
              className={`object-contain md:object-cover ${getAspectRatioClass()}`}
              onClick={() => onClick && onClick(1)}
            />
          </div>
        </div>
      )}

      {/* Three or more images layout */}
      {imageCount >= 3 && (
        <div className="grid h-full w-full grid-cols-1 gap-space-5 md:grid-cols-2 relative">
          {/* Left image (full height) */}
          <div className="relative row-span-2">
            <Image
              unoptimized
              src={images[0] || "/placeholder.svg"}
              alt={`${alt} 1`}
              fill
              className={`object-cover ${getAspectRatioClass()}`}
              onClick={() => onClick && onClick(0)}
            />
          </div>

          {/* Right top image */}
          <div className="relative hidden md:block">
            <Image
              unoptimized
              src={images[1] || "/placeholder.svg"}
              alt={`${alt} 2`}
              fill
              className={`object-cover ${getAspectRatioClass()}`}
              onClick={() => onClick && onClick(1)}
            />
          </div>

          {/* Right bottom image with potential overlay */}
          <div className="relative hidden md:block">
            <Image
              unoptimized
              src={images[2] || "/placeholder.svg"}
              alt={`${alt} 3`}
              fill
              className={`object-cover ${getAspectRatioClass()}`}
              onClick={() => onClick && onClick(2)}
            />

            {/* Overlay for extra images indicator */}
            {extraImages > 0 && (
              <div
                className="absolute inset-0 flex items-center justify-center bg-black/50 text-white"
                onClick={() => onClick && onClick(2)}
              >
                <span className="text-xl font-bold">+{extraImages}</span>
              </div>
            )}
          </div>
          <Button
            variant={"tertiary"}
            className="bg-white absolute bottom-2 right-2 text-secondary-30 hover:bg-white"
          >
            <Images />
            Show all photos
          </Button>
        </div>
      )}
    </div>
  );
}
