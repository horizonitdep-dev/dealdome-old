"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Trash2, Eye } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { FavouriteItem } from "@/interfaces/favourite";

interface FavoriteCardProps {
  favorite: FavouriteItem;
  onRemove: (id: string) => void;
  isRemoving: boolean;
}

export function FavoriteCard({
  favorite,
  onRemove,
  isRemoving,
}: FavoriteCardProps) {
  return (
    <div className="group bg-white rounded-xl border border-gray-100 overflow-hidden transition-all duration-200 hover:shadow-lg hover:border-gray-200">
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-50">
        {favorite.ads.images[0] ? (
          <Image
            src={favorite.ads.images[0] || "/placeholder.svg"}
            alt={favorite.ads.title}
            fill
            className="object-cover transition-transform duration-200 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-gray-400 font-medium">No Image</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title and Price */}
        <div className="space-y-1">
          <h3 className="font-semibold text-gray-900 line-clamp-1 capitalize">
            {favorite.ads.title}
          </h3>
          <p>{favorite.ads.category?.name}</p>
          <p className="text-lg font-bold text-gray-900">
            AED {favorite.ads.price.toLocaleString()}
          </p>
        </div>

        {/* Category and Brand */}
        {/* <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 capitalize">
            {favorite.ads.category?.name}
          </span>
          {favorite.ads.brand?.logo && (
            <div className="size-16 relative">
              <Image
                src={favorite.ads.brand.logo || "/placeholder.svg"}
                alt={favorite.ads.brand.name}
                fill
                className="object-contain"
              />
            </div>
          )}
        </div> */}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="w-1/2 h-9 bg-transparent"
          >
            <Link
              href={`/categories/${favorite.ads.category?.name}/${favorite.ads.title}?id=${favorite.ads._id}`}
            >
              <Eye className="h-4 w-4" />
              View
            </Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                variant="destructive"
                size="sm"
                disabled={isRemoving}
                className=" w-1/2 h-9"
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {isRemoving ? "Removing..." : "Remove"}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Remove from favorites?</AlertDialogTitle>
                <AlertDialogDescription>
                  This item will be removed from your favorites list. You can
                  always add it back later.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  onClick={() => onRemove(favorite._id)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  Remove
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
