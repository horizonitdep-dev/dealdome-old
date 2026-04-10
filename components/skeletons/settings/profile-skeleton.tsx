import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function ProfileSkeleton() {
  return (
    <div className="space-y-6 animate-in fade-in-50">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-[200px]" />
        <Skeleton className="h-4 w-[300px]" />
      </div>

      {/* Profile Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          {/* Avatar Skeleton */}
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-[120px]" />
            <Skeleton className="h-4 w-[160px]" />
          </div>
        </div>

        {/* Verification Badge Box */}
        <div className="rounded-lg border p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Skeleton className="h-5 w-5 rounded-full" />
              <Skeleton className="h-5 w-[100px]" />
            </div>
            <Skeleton className="h-9 w-[100px]" />
          </div>
          <Skeleton className="h-4 w-full" />
        </div>

        <Separator />

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Display Name Field */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-[100px]" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Bio Field */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-[60px]" />
            <Skeleton className="h-10 w-full" />
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <Skeleton className="h-5 w-[80px]" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Skeleton className="h-10 w-[120px]" />
        </div>
      </div>
    </div>
  );
}
