"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2, Link } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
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
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toReadableFormat } from "@/lib/utils";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { interestsQueries } from "@/react-queries/interests";
import { deleteInterest, getInterests } from "../api/interests";
import ErrorMessage from "@/components/error-message";
import { useUserSessionStore } from "@/store/user-session";

export default function SavedSearches() {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data, isFetching, error } = useQuery({
    queryKey: [interestsQueries.interests.key],
    queryFn: getInterests,
    enabled: !!user,
  });

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [interestsQueries.deleteInterest.key],
    mutationFn: (id: string) => deleteInterest(id),
    onSuccess: () => {
      toast.success("Recently Viewed deleted successfully");
      queryClient.invalidateQueries({
        queryKey: [interestsQueries.interests.key],
      });
    },
  });
  const handleDelete = async (id: string) => {
    if (!accessToken) return;
    setDeletingId(id);
    await mutateAsync(id);
    setDeletingId(null);
  };

  if (isFetching) return <LoadingSkeleton />;

  if (error)
    return (
      <ErrorMessage
        errorTitle="Opps"
        message="Error Loading your Recently Viewed"
      />
    );

  return (
    <div className="container mx-auto max-w-[1280px] px-space-4 py-8 xl:px-0">
      <h1 className="text-2xl font-semibold font-inter mb-8 text-secondary-30">
        Saved Searches
      </h1>

      <div className="bg-card rounded-md border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Search Term</TableHead>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Created At</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data?.data?.map((search) => (
              <TableRow key={search._id}>
                <TableCell className="font-medium capitalize">
                  {toReadableFormat(search.category)}
                </TableCell>
                <TableCell className="font-medium capitalize">
                  {search.ads.images[0]?.startsWith("http") && (
                    <Image
                      src={search.ads.images[0]}
                      alt="Image"
                      width={50}
                      className="object-contain size-[50px] rounded-md border border-gray-200 "
                      height={50}
                    />
                  )}
                </TableCell>
                <TableCell className="font-medium capitalize truncate">
                  {search.ads.title}
                </TableCell>
                <TableCell>
                  {format(new Date(search.updatedAt), "PPp")}
                </TableCell>
                <TableCell className="text-right space-x-2">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      router.push(`/categories/${search.category}`)
                    }
                  >
                    <Link className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        disabled={isPending && deletingId === search._id}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Saved Search</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete this saved search?
                          This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(search._id)}
                          disabled={isPending && deletingId === search._id}
                        >
                          {isPending && deletingId === search._id
                            ? "Deleting..."
                            : "Delete"}
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="p-4 container mx-auto max-w-[1280px]">
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    </div>
  );
}
