"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/primitives/Button/Button";

interface EnquiryPathButtonProps {
  href: string;
  enquiryType: "Technical Partnership" | "Direct Project";
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

export function EnquiryPathButton({
  href,
  enquiryType,
  variant = "primary",
  size = "lg",
  showArrow,
  className,
  children,
}: EnquiryPathButtonProps) {
  return (
    <Button
      href={href}
      variant={variant}
      size={size}
      showArrow={showArrow}
      className={className}
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("kara:enquiry-path", { detail: enquiryType })
        );
      }}
    >
      {children}
    </Button>
  );
}
