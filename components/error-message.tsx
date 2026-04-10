import { cn } from "@/lib/utils";
import React from "react";

const ErrorMessage = ({
  errorTitle,
  message,
  className,
}: {
  errorTitle: string;
  message?: string;
  className?: string;
}) => {
  return (
    <div className="w-full h-[450px] flex flex-col items-center justify-center space-y-8">
      {/* Main 404 Header */}
      <div className="text-center space-y-6">
        <h1
          className={cn(
            "text-8xl font-bold text-slate-300 capitalize",
            className
          )}
        >
          {errorTitle}
        </h1>
        <h2 className="text-3xl font-semibold text-slate-700 capitalize">
          {message}
        </h2>
      </div>
    </div>
  );
};

export default ErrorMessage;
