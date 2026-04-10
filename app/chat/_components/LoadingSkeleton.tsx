"use client";

import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  type: "chatList" | "messages" | "chatHeader";
  className?: string;
}

export function LoadingSkeleton({ type, className }: LoadingSkeletonProps) {
  if (type === "chatList") {
    return (
      <div className={cn("p-4 space-y-4", className)}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
                <div className="h-3 bg-gray-200 rounded animate-pulse w-12" />
              </div>
              <div className="h-3 bg-gray-200 rounded animate-pulse w-16" />
              <div className="h-3 bg-gray-200 rounded animate-pulse w-32" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "messages") {
    return (
      <div className={cn("space-y-4", className)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "flex gap-3 max-w-[80%]",
              i % 3 === 0 ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            {i % 3 !== 0 && (
              <div className="w-8 h-8 bg-gray-200 rounded-full animate-pulse mt-1" />
            )}
            <div
              className={cn(
                "flex flex-col gap-1",
                i % 3 === 0 ? "items-end" : "items-start"
              )}
            >
              <div
                className={cn(
                  "px-4 py-2 rounded-2xl animate-pulse",
                  i % 3 === 0
                    ? "bg-blue-200 rounded-br-md"
                    : "bg-gray-200 rounded-bl-md",
                  i % 2 === 0 ? "w-32 h-10" : "w-48 h-16"
                )}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === "chatHeader") {
    return (
      <div className={cn("flex items-center justify-between", className)}>
        <div className="space-y-2">
          <div className="h-5 bg-gray-200 rounded animate-pulse w-32" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
        </div>
        <div className="w-8 h-8 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  return null;
}
