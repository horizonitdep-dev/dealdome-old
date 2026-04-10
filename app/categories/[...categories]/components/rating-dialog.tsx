"use client";

import React, { useState } from "react";
import { Loader, Star, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ratingQueries } from "@/react-queries/rating";
import { getRatings, rateUser } from "@/app/api/ratings";
import { Badge } from "@/components/ui/badge";
import { AD } from "@/interfaces/ad";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useUserSessionStore } from "@/store/user-session";

// Star Rating Display Component
function StarRating({
  rating,
  size = "w-4 h-4",
}: {
  rating: number;
  size?: string;
}) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${size} ${star <= rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"}`}
        />
      ))}
    </div>
  );
}

// Interactive Star Rating Component
function StarRatingInput({
  rating,
  onRatingChange,
}: {
  rating: number;
  onRatingChange: (rating: number) => void;
}) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          className="p-1 hover:scale-110 transition-transform"
          onMouseEnter={() => setHoverRating(star)}
          onMouseLeave={() => setHoverRating(0)}
          onClick={() => onRatingChange(star)}
        >
          <Star
            className={`w-6 h-6 ${
              star <= (hoverRating || rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-gray-200 text-gray-200 hover:fill-yellow-200 hover:text-yellow-200"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

// Format date helper
function formatDate(date: Date): string {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export default function RatingDialog({
  children,
  average,
  owner,
}: {
  children?: React.ReactNode;
  average: number;
  owner: AD["owner"];
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState("");
  const { user } = useUserSessionStore((s) => s);

  const queryClient = useQueryClient();
  const { mutateAsync, isPending } = useMutation({
    mutationKey: [ratingQueries.rateUser.key],
    mutationFn: rateUser,
    onSuccess: () => {
      setIsOpen(false);
      queryClient.invalidateQueries({
        queryKey: [ratingQueries.getRatings.key],
      });
      setIsOpen(false);
      queryClient.invalidateQueries({
        queryKey: [ratingQueries.getAverage.key],
      });
      setNewRating(0);
      setNewComment("");
      setSelectedTag("");
    },
  });

  const [selectedTag, setSelectedTag] = useState("");

  const tags = [
    "Fast Response",
    "Rude",
    "Genuine Seller",
    "Helpful",
    "Unresponsive",
    "Polite",
    "Spam",
    "Verified Buyer",
    "Scammer Alert",
    "Needs Follow-up",
  ];

  const handleTagChange = (value: string) => {
    setSelectedTag(value);
  };

  const handleRatingChange = () => {
    mutateAsync({
      language: "en",
      rating: newRating,
      review: newComment,
      tag: selectedTag,
      reviewerId: user?._id || "",
      reviewObject: "User",
      reviewObjectId: owner._id,
    });
  };

  const { data: ratings, isFetching } = useQuery({
    queryKey: [ratingQueries.getRatings.key],
    queryFn: () => getRatings("User", owner._id),
    enabled: !!owner._id,
  });

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children ?? <Button variant="outline">Leave a Review</Button>}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col">
        <DialogHeader>
          <DialogTitle>Rate & Review</DialogTitle>
          <DialogDescription>
            Share your experience working with this user
          </DialogDescription>
        </DialogHeader>

        {/* User Profile Section */}
        <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
          <Avatar className="w-16 h-16">
            <AvatarImage
              src={owner.image || "/placeholder.svg"}
              alt={owner.name || "User"}
            />
            <AvatarFallback className="bg-primary text-white">
              <User className="w-8 h-8" />
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h3 className="text-lg font-semibold">
              {owner.name || owner.firstName || "Not Available"}
              {owner._id === user?._id && " (You)"}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <StarRating rating={average} />
              <span className="text-sm text-muted-foreground">
                {average ? average.toFixed(1) : "0"} ({ratings?.data?.length}{" "}
                reviews)
              </span>
            </div>
          </div>
        </div>

        {/* New Review Form */}
        {user?._id !== owner._id && (
          <div className="space-y-4 p-4 border rounded-lg">
            <h4 className="font-medium">Leave Your Review</h4>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Rating *</Label>
              <StarRatingInput
                rating={newRating}
                onRatingChange={setNewRating}
              />
            </div>
            <div className="space-y-4">
              <Label className="text-sm font-medium">Tag *</Label>
              <Select value={selectedTag} onValueChange={handleTagChange}>
                <SelectTrigger>
                  <SelectValue placeholder="Assign Tag" />
                </SelectTrigger>
                <SelectContent>
                  {tags.map((tag) => (
                    <SelectItem key={tag} value={tag}>
                      {tag}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment" className="text-sm font-medium">
                Comment (Optional)
              </Label>
              <Textarea
                id="comment"
                placeholder="Share your experience..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px]"
              />
            </div>

            <Button
              onClick={handleRatingChange}
              disabled={newRating === 0 || selectedTag === "" || isPending}
              className="w-full"
            >
              {isPending ? (
                <Loader className="animate-spin" />
              ) : (
                "Submit Review"
              )}
            </Button>
          </div>
        )}

        <Separator />

        {/* Existing Reviews */}
        <div className="flex-1 min-h-0">
          <h4 className="font-medium mb-3">
            Reviews ({ratings?.data?.length})
          </h4>
          <div className="space-y-4">
            {isFetching ? (
              <div className="space-y-space-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} className="h-18 w-full" />
                ))}
              </div>
            ) : (
              ratings?.data?.map((review) => (
                <div
                  key={review._id}
                  className="space-y-2 pb-4 border-b last:border-b-0"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex items-center gap-3 font-medium text-sm">
                          <Avatar className="w-8 h-8 border">
                            <AvatarImage
                              src={review.reviewerImage || "/placeholder.svg"}
                              alt={review.reviewerName || "User"}
                              className="size-full"
                            />
                            <AvatarFallback className="bg-primary text-white">
                              <User className="w-4 h-4" />
                            </AvatarFallback>
                          </Avatar>
                          {review.reviewerName || "Anonymous"}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <StarRating rating={review.rating} />
                        <p className="text-sm text-muted-foreground mb-2">
                          {formatDate(new Date(review.createdAt))}
                        </p>
                      </div>
                      <Badge variant={"outline"}>{review.tag}</Badge>
                      <p className="text-sm text-muted-foreground italic">
                        {review.review}
                      </p>
                    </div>
                  </div>
                  {review.review && (
                    <p className="text-sm leading-relaxed">{review.review}</p>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
