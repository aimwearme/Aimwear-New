import React from "react";
import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import { cn } from "@/lib/utils";

export interface LinkProps extends NextLinkProps {
  className?: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
}

/**
 * Neutral Link component skeleton wrapping Next.js Link.
 */
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <NextLink
        ref={ref}
        className={cn(
          "inline-flex transition-colors focus:outline-none focus-visible:ring-1",
          className
        )}
        {...props}
      >
        {children}
      </NextLink>
    );
  }
);

Link.displayName = "Link";
