import React, { useState } from "react";
import {
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  ImageOff,
  Loader,
} from "lucide-react";
import Image from "next/image";
import { formatTimestamp } from "@/lib/utils";
import { toast } from "sonner";
import MarkAdFeatured from "@/app/plan/components/mark-ad-featured";
import { AdStatus, LiveAD } from "@/types/ad";
import { useRouter } from "nextjs-toploader/app";

interface AdCardProps {
  ad: LiveAD;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

const AdCard: React.FC<AdCardProps> = ({ ad, onDelete, isDeleting }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();
  const getStatusBadge = (status: AdStatus) => {
    switch (status) {
      case "live":
        return (
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">
            Live
          </span>
        );
      case "drafted":
        return (
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800">
            Drafted
          </span>
        );
      case "pending":
        return (
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
            Pending
          </span>
        );
      case "rejected":
        return (
          <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
            Rejected
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 transition-all relative hover:shadow-lg">
      {/* <Link
        className="absolute w-full h-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-transparent z-10"
        href={`/categories/${ad.relatedCategories.join("/")}?id=${ad._id}`}
      ></Link> */}
      <div className="relative h-48 overflow-hidden">
        {ad.images[0] ? (
          <Image
            src={ad.images[0] as string}
            alt={ad.title}
            width={200}
            height={200}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col gap-gutter-condensed justify-center items-center">
            {" "}
            <span className="bg-primary-30 size-14 rounded-full flex justify-center items-center">
              <ImageOff className="text-primary" />
            </span>
            <h2 className="font-inter font-semibold text-primary text-lg">
              No Image
            </h2>
          </div>
        )}
        <div className="absolute top-2 right-2 flex gap-2">
          {getStatusBadge?.(ad?.status as AdStatus)}
        </div>
      </div>

      <div className="p-4 ">
        <h3 className="text-lg font-semibold text-gray-900 mb-1 truncate">
          {ad.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 text-ellipsis overflow-hidden h-[40px]">
          {ad.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            {formatTimestamp?.(ad?.createdAt)}
          </span>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="p-1 rounded-full hover:bg-gray-100 relative z-20"
            >
              <MoreVertical size={18} className="text-gray-500" />
            </button>

            {showDropdown && (
              <div
                className="absolute right-0 bottom-8 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-30"
                // onMouseLeave={() => setShowDropdown(false)}
              >
                <div className="py-1">
                  <button
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setShowDropdown(false);
                      if (ad.status !== "live") {
                        toast.warning("Ad is not live yet");
                      } else {
                        router.push(
                          `/categories/${ad.relatedCategories.join("/")}?id=${ad._id}`
                        );
                      }
                    }}
                  >
                    <Eye size={16} className="mr-2" />
                    View Details
                  </button>
                  {/* <button
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    onClick={() => {
                      if (ad.status !== "live") {
                        toast.warning("Ad is not live yet");
                      } else {
                        redirect(
                          `/categories/${ad.relatedCategories.join("/")}?id=${ad._id}`
                        );
                      }
                    }}
                  >
                    <Star size={16} className="mr-2" />
                    Make ad Featured
                  </button> */}
                  <button
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                    onClick={() => {
                      setShowDropdown(false);
                      if (ad.status !== "live") {
                        toast.warning("Ad is not live yet");
                      } else {
                        router.push(`/edit-ad/${ad._id}`);
                      }
                    }}
                  >
                    <Edit size={16} className="mr-2" />
                    Edit Ad
                  </button>
                  <MarkAdFeatured
                    onPaymentSuccess={() => setShowDropdown(false)}
                    isFeatured={ad.isFeatured}
                    adStatus={ad.status as AdStatus}
                    adId={ad._id}
                    adTitle={ad.title}
                  />
                  <button
                    onClick={() => {
                      onDelete(ad._id);
                      setShowDropdown(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 cursor-pointer"
                  >
                    {isDeleting && <Loader className="animate-spin" />}
                    {!isDeleting && (
                      <>
                        <Trash2 size={16} className="mr-2" />
                        Delete Ad
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdCard;
