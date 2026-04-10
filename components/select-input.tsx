"use client";
import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface LocationSelectProps {
  options: string[];
  value: string;
  onValueChange?: (value: string) => void;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  loading?: boolean;
  inValid?: boolean;
  isDependOn?: boolean;
}

export function LocationSelect({
  options,
  value,
  onValueChange,
  onChange,
  placeholder = "Select...",
  disabled = false,
  loading = false,
  inValid = false,
}: LocationSelectProps) {
  const [open, setOpen] = React.useState(false);

  const selectedLabel = React.useMemo(() => {
    return options.find((option) => option == value)?.toString() || placeholder;
  }, [value, options, placeholder]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        asChild
        className={cn(inValid && "border-destructive border")}
      >
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "w-full justify-between",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          disabled={disabled || loading}
        >
          {loading ? (
            <span className="flex items-center">
              <span className="animate-pulse">Loading...</span>
            </span>
          ) : (
            <>
              <span
                className={cn(
                  "truncate text-secondary-20 font-medium",
                  value && "text-secondary-30"
                )}
              >
                {selectedLabel}
              </span>
              <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
            </>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="font-inter w-(--radix-popover-trigger-width) p-0">
        <Command>
          <CommandInput
            className="text-secondary-20"
            placeholder={`Search ${placeholder.toLowerCase()}...`}
          />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option}
                  value={option}
                  onSelect={(currentValue) => {
                    onValueChange?.(currentValue === value ? "" : currentValue);
                    onChange?.(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                  className={cn(
                    "truncate font-medium cursor-pointer capitalize ",
                    value == option && "bg-primary-20 text-primary"
                  )}
                >
                  {option}
                  <Check
                    className={cn(
                      "ml-auto h-4 w-4",
                      value === option ? "opacity-100" : "opacity-0"
                    )}
                  />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
