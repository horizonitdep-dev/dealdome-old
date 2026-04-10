import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

const MessagesLoading: React.FC = () => {
  return (
    <div className="flex flex-col space-y-4 p-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-start space-x-3">
          {/* Avatar Skeleton */}
          <Skeleton className="h-8 w-8 rounded-full" />

          {/* Message bubble skeleton */}
          <div className="flex flex-col space-y-2">
            <Skeleton className="h-3 w-32 rounded" />
            <Skeleton className="h-3 w-24 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default MessagesLoading;
