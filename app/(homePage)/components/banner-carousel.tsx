"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Banner } from "@/types/banner";
import { useRouter } from "nextjs-toploader/app";

export function BannerCarousel({ banners }: { banners: Banner[] }) {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const router = useRouter();
  const previousSlide = React.useCallback(() => {
    setCurrentSlide((curr) =>
      curr === 0
        ? (banners?.length || 1) - 1 // Fallback to 0 if length is undefined
        : curr - 1
    );
  }, [banners?.length]);

  const nextSlide = React.useCallback(() => {
    setCurrentSlide((curr) =>
      curr === (banners?.length || 1) - 1 ? 0 : curr + 1
    );
  }, [banners?.length]);

  React.useEffect(() => {
    if (isPlaying) {
      const timer = setInterval(nextSlide, 5000);
      return () => clearInterval(timer);
    }
  }, [isPlaying, nextSlide]);

  return (
    <div className="relative z-10 h-[200px] md:h-[360px] w-full overflow-hidden bg-gray-100 rounded-lg">
      <div
        className="flex h-[200px] md:h-full transition-transform duration-500 ease-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {banners?.map((slide) => (
          <div
            key={slide._id}
            className="h-[200px] md:h-full w-full flex bg-grey-100 flex-col shrink-0 relative"
          >
            <Image
              src={slide.image}
              alt={slide.title}
              width={1200}
              height={400}
              placeholder={slide.blurDataUrl ? "blur" : undefined} // Only apply placeholder if blurDataUrl existssts
              blurDataURL={slide.blurDataUrl} // Fallback to a placeholder
              className="h-full w-full object-cover object-right md:object-center"
            />
            <div className="absolute top-1/2 -translate-y-1/2  left-6 font-semibold md:left-12 space-y-space-1 md:space-y-gutter-condensed">
              <h1 className="songMyung font-semibold md:text-4xl md:font-medium capitalize">
                {slide.title}
              </h1>
              <p className="max-w-[470px] text-body2 md:text-h2 font-medium">
                {slide.content}
              </p>
              <Button
                className="bg-black h-8 md:h-fit text-xs  px-5 md:px-7 md:text-h2 font-medium text-white hover:bg-black/70"
                onClick={() =>
                  router.push(`/categories/${slide.callToAction}` as string)
                }
              >
                Explore More
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Indicators and Controls */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 space-x-2">
        {banners?.map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full ${
              index === currentSlide
                ? "bg-(--secondary-30)"
                : "bg-(--secondary-20)"
            }`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
      <div className="absolute bottom-5 -right-7 flex -translate-x-1/2 space-x-2">
        <Button
          variant="ghost"
          className="backdrop-blur-xs opacity-50 bg-white rounded-full size-[32px] border-(--secondary-10) hover:bg-(--primary-60) hover:text-white"
          size="icon"
          onClick={previousSlide}
        >
          <ChevronLeft className="size-6" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="backdrop-blur-xs opacity-50 bg-white rounded-full size-[32px] border-(--secondary-10) hover:bg-(--primary-60) hover:text-white"
          onClick={nextSlide}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "rounded-full size-[32px] text-black backdrop-blur-xs opacity-50 bg-white border-(--secondary-10)",
            !isPlaying && "hover:bg-(--primary-60) bg-(--primary-70) text-white"
          )}
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? (
            <Pause fill="#000" stroke="1" />
          ) : (
            <Play fill={!isPlaying && "#fff"} stroke="1" />
          )}
        </Button>
      </div>
    </div>
  );
}
