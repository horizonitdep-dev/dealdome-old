"use client";

import { useState } from "react";
import { toast } from "sonner";
import { FavoriteCard } from "./components/favourite-card";
import { LoadingSkeleton } from "./components/loading-skeleton";
import { EmptyState } from "./components/empty-state";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { favouriteQueries } from "@/react-queries/favourite";
import { deleteFavourite, getFavourite } from "../api/favourite";
import ErrorMessage from "@/components/error-message";
import { useUserSessionStore } from "@/store/user-session";

export default function FavoriteItems() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { user} = useUserSessionStore((s) => s);

  const { data, isFetching, error } = useQuery({
    queryKey: [favouriteQueries.favourite.key],
    queryFn: getFavourite,
    enabled: !!user,
  });

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [favouriteQueries.deleteFavourite.key],
    mutationFn: (id: string) => deleteFavourite(id),
    onSuccess: () => {
      toast.success("Removed from favorites");
      queryClient.invalidateQueries({
        queryKey: [favouriteQueries.favourite.key],
      });
    },
  });

  const handleRemoveFavorite = async (favoriteId: string) => {
    if (!user) return;
    setDeletingId(favoriteId);
    await mutateAsync(favoriteId);
    setDeletingId(null);
  };

  if (error) {
    return (
      <ErrorMessage errorTitle={"Opps"} message={"Could not load favorites"} />
    );
  }

  if (isFetching) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-blue-600">My Favorites</h1>
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  const favorites = data?.data || [];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-blue-600">My Favorites</h1>
        {favorites.length > 0 && (
          <p className="text-gray-600 mt-2">
            {favorites.length} {favorites.length === 1 ? "item" : "items"} saved
          </p>
        )}
      </div>

      {/* Content */}
      {favorites.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favorites.map((favorite) => (
            <FavoriteCard
              key={favorite._id}
              favorite={favorite}
              onRemove={handleRemoveFavorite}
              isRemoving={isPending && deletingId === favorite._id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
