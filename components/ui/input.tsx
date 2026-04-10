import * as React from "react";

import { cn } from "@/lib/utils";
import { AlertTriangle } from "lucide-react";

interface InputProps extends React.ComponentProps<"input"> {
  isInvalid?: boolean;
  isVerified?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ isVerified, isInvalid, className, type, ...props }, ref) => {
    return (
      <div className="relative w-full">
        <input
          type={type}
          className={cn(
            "flex h-11 invalid:border-destructive w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-secondary-20 focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            className,
            isInvalid && "border-destructive",
            isVerified && "border-yellow-500"
          )}
          ref={ref}
          {...props}
        />
        {isInvalid && (
          <AlertTriangle
            className={cn(
              "absolute right-3 top-3",
              isInvalid && "text-destructive"
            )}
            size={18}
          />
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
