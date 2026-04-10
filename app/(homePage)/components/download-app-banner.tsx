import { getBanner } from "@/app/api/banner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React from "react";

const DownloadAppBanner = () => {
  const { data: banner, isFetching } = useQuery({
    queryKey: ["download-app-banner"],
    queryFn: () => getBanner("download-app"),
  });

  if (isFetching) {
    return (
      <Skeleton className="w-full h-[200px] md:h-[360px] container mx-auto  max-w-[1280px] my-4" />
    );
  }

  return (
    <div className="h-[200px] md:h-[300px] container max-w-[1280px] mx-auto  px-space-4 min-[1300px]:px-0 my-space-10 relative w-full">
      {/* <h1 className="text-center">
        Download Deal Dome App to get notified quickly
      </h1> */}
      <Image
        unoptimized
        src={
          banner?.data.banners[0]?.image ??
          "https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/banners%2FGroup%20633899.png?alt=media&token=46048ecd-b9fa-4de7-9cdc-dc91dff4c01c"
        }
        width={900}
        height={600}
        className="h-full w-full 
          rounded-lg object-center sm:object-right
          object-cover"
        alt="download banner"
      />
      <div className="absolute top-1/2 -translate-y-1/2  left-6 font-semibold md:left-12 space-y-space-3 md:space-y-gutter-condensed">
        <h1 className="songMyung md:text-4xl md:font-medium capitalize">
          Download Our App
        </h1>
        <p className="text-h2 font-normal">
          Get real-time job updates only on our App
        </p>
        <Button
          onClick={() =>
            window.open(
              "https://play.google.com/store/apps/details?id=com.yourpackage",
              "_blank"
            )
          }
          className="bg-black px-3 text-h2 font-medium text-white hover:bg-black/70 py-space-5 text-left capitalize mr-gutter-default"
        >
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/icons%2FGroup.svg?alt=media&token=08d8b0d5-e352-4d63-9ead-4824478c6065"
            alt="google play"
            width={25}
            height={25}
            className="size-[20px] sm:size-[25px]"
          />
          <span className="flex flex-col gap-0 justify-start relative songMyung pt-2 text-sm sm:text-lg">
            <span className="text-[8px] sm:text-[10px] tracking-wider absolute top-[-3px] font-inter">
              GET IT ON
            </span>
            Google play
          </span>
        </Button>

        <Button
          onClick={() =>
            window.open(`https://apps.apple.com/app/idXXXXXXXXX`, "_blank")
          }
          className="bg-black px-3 pr-6 text-h2 font-medium text-white hover:bg-black/70 py-space-5 text-left capitalize"
        >
          <Image
            src="https://firebasestorage.googleapis.com/v0/b/dealdome-12a90.firebasestorage.app/o/icons%2FGroup%20(1).svg?alt=media&token=697b0ca8-67bf-44d9-bc5d-ee12e36822a7"
            alt="google play"
            width={25}
            height={25}
            className="size-[20px] sm:size-[25px]"
          />
          <span className="flex flex-col gap-0 justify-start relative songMyung pt-2 text-sm sm:text-lg">
            <span className="text-[8px] sm:text-[10px] tracking-wider absolute top-[-3px] font-inter">
              Available on the
            </span>
            App Store
          </span>
        </Button>
      </div>
    </div>
  );
};

export default DownloadAppBanner;
