import { Button } from "@/components/ui/button";
import { formatCurrency, formatTimestamp } from "@/lib/utils";
import { Heart, Loader } from "lucide-react";
import React from "react";
import { toast } from "sonner";
import ShareDialog from "./share-dialog";
import { favouriteQueries } from "@/react-queries/favourite";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addFavourite,
  deleteFavourite,
  getFavourite,
} from "@/app/api/favourite";
import { useUserSessionStore } from "@/store/user-session";

const ProductHeader = ({
  price,
  title,
  postedOn,
  itemID,
}: {
  price: number;
  title: string;
  postedOn: string;
  itemID: string;
}) => {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const { data } = useQuery({
    queryKey: [favouriteQueries.favourite.key],
    queryFn: getFavourite,
    enabled: !!user,
  });

  const queryClient = useQueryClient();

  const isFavAlready = data?.data.some((item) => item.itemId === itemID);

  const { mutateAsync: addFav, isPending: isAdding } = useMutation({
    mutationKey: [favouriteQueries.addFavourite.key],
    mutationFn: addFavourite,
    onSuccess: () => {
      toast.success("Added To Favorites");
      queryClient.invalidateQueries({
        queryKey: [favouriteQueries.favourite.key],
      });
    },
  });

  const { mutateAsync: deleteFav, isPending: isDeleting } = useMutation({
    mutationKey: [favouriteQueries.deleteFavourite.key],
    mutationFn: deleteFavourite,
    onSuccess: () => {
      toast.success("Removed From Favorites");
      queryClient.invalidateQueries({
        queryKey: [favouriteQueries.favourite.key],
      });
    },
  });

  const handleFavToggle = async () => {
    if (!accessToken) {
      return toast.error("You need to be logged in to save a search.");
    }

    if (isFavAlready) {
      const favId = data?.data.find((item) => item.itemId === itemID)?._id;
      if (!favId) return toast.error("Favorite ID not found.");
      await deleteFav(favId);
    } else {
      if (!user?._id) return toast.error("User ID not found.");
      await addFav({
        itemId: itemID,
        userId: user?._id,
        itemType: "ad",
      });
    }
  };

  return (
    <div className="flex justify-between">
      {/* Product Name and Price Section */}
      <div className="space-y-space-2">
        <h1 className="font-sf-pro text-xl w-full font-bold tracking-wide">
          {formatCurrency(price)}
        </h1>
        <h2 className="text-lg font-normal capitalize">{title}</h2>
      </div>

      <div className="space-y-space-2">
        <div className="flex w-full gap-space-4 items-center">
          <Button
            onClick={handleFavToggle}
            variant={"outline"}
            className="text-h3 h-8 font-normal w-full text-[#6F6F6F]"
          >
            {isAdding || isDeleting ? (
              <Loader size={18} className="animate-spin" />
            ) : (
              <Heart
                strokeWidth={isFavAlready ? 0 : 1}
                fill={isFavAlready ? "#b9314f" : "none"}
              />
            )}
            <span className="hidden sm:block">Favorite</span>
          </Button>

          <ShareDialog />
        </div>
        <h2 className="text-h3 font-semibold italic">
          <span className="font-normal not-italic">Posted on: </span>
          {formatTimestamp(postedOn)}
        </h2>
      </div>
    </div>
  );
};

export default ProductHeader;
