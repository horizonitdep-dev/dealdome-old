import React from "react";
import type { JSX } from "react";
import { cn } from "@/lib/utils"; // optional: for conditional classNames

type Variant =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "subtitle1"
  | "subtitle2"
  | "body1"
  | "body2";

interface TypographyProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

const variantStyles: Record<Variant, string> = {
  h1: "text-[18px] leading-[24px] font-semibold",
  h2: "text-[16px] leading-[24px] font-semibold",
  h3: "text-[14px] leading-[24px] font-semibold",
  h4: "text-[12px] leading-[24px] font-semibold",
  subtitle1: "text-[18px] leading-[24px] font-medium",
  subtitle2: "text-[16px] leading-[24px] font-normal",
  body1: "text-[14px] leading-[24px] font-normal",
  body2: "text-[12px] leading-[24px] font-normal",
};

export const Typography = ({
  children,
  variant = "body1",
  className = "",
}: TypographyProps) => {
  const Tag = ["h1", "h2", "h3", "h4"].includes(variant)
    ? (variant as keyof JSX.IntrinsicElements)
    : "p";

  return (
    <Tag className={cn(variantStyles[variant], className)}>{children}</Tag>
  );
};
