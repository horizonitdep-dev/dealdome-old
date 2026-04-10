"use client";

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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { searchHistoryQueries } from "@/react-queries/search-history";
import { deleteSearchHistory, getSearchHistory } from "../api/search-history";
import { toast } from "sonner";
import ErrorMessage from "@/components/error-message";
import { useUserSessionStore } from "@/store/user-session";

export default function SavedSearches() {
  const { user, accessToken } = useUserSessionStore((s) => s);

  const router = useRouter();
  const queryClient = useQueryClient();
  const { data, error, isFetching } = useQuery({
    queryKey: [searchHistoryQueries.searchHistory.key],
    queryFn: () => getSearchHistory(user?._id),
    enabled: !!user,
  });

  const { mutateAsync, isPending } = useMutation({
    mutationKey: [searchHistoryQueries.deleteSearchHistory.key],
    mutationFn: (id: string) => deleteSearchHistory(id),
    onSuccess: () => {
      toast.success("Search deleted successfully");
      queryClient.invalidateQueries({
        queryKey: [searchHistoryQueries.searchHistory.key],
      });
    },
  });

  const handleDelete = async (id: string) => {
    if (!accessToken) return;
    mutateAsync(id);
  };

  if (error)
    return (
      <ErrorMessage errorTitle="Opps" message="Error Loading your History" />
    );

  if (isFetching) return <LoadingSkeleton />;

  return (
    <div className="container mx-auto max-w-[1280px] px-space-4 py-8 xl:px-0">
      <h1 className="text-2xl font-semibold font-inter mb-8 text-secondary-30">
        Saved Searches
      </h1>

      <div className="bg-card rounded-md border overflow-hidden">
        {data?.data?.length !== 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Search Term</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>Updated At</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.data?.map((search) => (
                <TableRow key={search._id}>
                  <TableCell className="font-medium capitalize">
                    {search.searchTerm}
                  </TableCell>
                  <TableCell>
                    {format(new Date(search.timestamp), "PPp")}
                  </TableCell>
                  <TableCell>
                    {format(new Date(search.createdAt), "PPp")}
                  </TableCell>
                  <TableCell>
                    {format(new Date(search.updatedAt), "PPp")}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        router.push(`/categories/${search.searchTerm}`)
                      }
                    >
                      <Link className="h-4 w-4" />
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="icon"
                          disabled={isPending}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            Delete Saved Search
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this saved search?
                            This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDelete(search._id)}
                            // disabled={deletingId === search._id}
                          >
                            {isPending ? "Deleting..." : "Delete"}
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}

        {data?.data?.length === 0 && (
          <div className="text-center p-8">
            <h3 className="text-lg font-semibold">No saved searches found</h3>
            <p className="text-muted-foreground">
              Your saved searches will appear here
            </p>
          </div>
        )}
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
