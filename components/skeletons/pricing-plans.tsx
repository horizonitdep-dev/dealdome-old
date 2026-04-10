import { Skeleton } from "@/components/ui/skeleton";

export default function PricingTableSkeleton() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-64 rounded-md" />
        <Skeleton className="h-4 w-48 rounded-md" />
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Basic Plan */}
        <div className="rounded-lg border p-6 shadow-xs">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-4 w-12 rounded-md" />
          </div>
          <div className="mt-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-32 rounded-md" />
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
        </div>

        {/* Silver Plan (Popular) */}
        <div className="relative rounded-lg border p-6 shadow-xs">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-4 w-12 rounded-md" />
          </div>
          <div className="mt-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-32 rounded-md" />
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
        </div>

        {/* Gold Plan */}
        <div className="rounded-lg border p-6 shadow-xs">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-4 w-12 rounded-md" />
          </div>
          <div className="mt-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-32 rounded-md" />
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
        </div>

        {/* Free Plan */}
        <div className="rounded-lg border p-6 shadow-xs">
          <div className="space-y-2">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-4 w-48 rounded-md" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-4 w-12 rounded-md" />
          </div>
          <div className="mt-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-32 rounded-md" />
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Skeleton className="h-10 w-full rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}
