import React from "react";
import { AlertTriangle, CircleCheckBig } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface VerificationTooltipProps {
  verified: boolean;
  triggerElement?: React.ReactNode;
  className?: string;
  showIcon?: boolean;
  customMessage?: string;
}

export function VerificationTooltip({
  verified,
  triggerElement,
  className,
  showIcon = true,
  customMessage,
}: VerificationTooltipProps) {
  const statusText = customMessage || (verified ? "Verified" : "Not Verified");

  return (
    <TooltipProvider>
      <Tooltip delayDuration={300}>
        <TooltipTrigger asChild>
          <span
            className={cn("inline-flex items-center cursor-help", className)}
          >
            {triggerElement || (
              <>
                {showIcon &&
                  (verified ? (
                    <CircleCheckBig className="size-5 text-green-500" />
                  ) : (
                    <AlertTriangle className="size-5 text-yellow-500" />
                  ))}
                {/* {statusText} */}
              </>
            )}
          </span>
        </TooltipTrigger>
        <TooltipContent
          className={cn(
            "flex items-center gap-1.5 font-medium animate-in fade-in-50 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
            verified
              ? "bg-green-500 text-white border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800"
              : "bg-yellow-500 text-white border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800"
          )}
          sideOffset={5}
        >
          {showIcon &&
            (verified ? (
              <CircleCheckBig className="w-4 h-4" />
            ) : (
              <AlertTriangle className="w-4 h-4" />
            ))}
          <span>{statusText}</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
