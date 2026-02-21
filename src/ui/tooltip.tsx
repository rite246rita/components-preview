"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, content, side = "top", children, ...props }, ref) => {
    const [visible, setVisible] = React.useState(false);
    return (
      <div
        ref={ref}
        className={cn("relative inline-flex", className)}
        onMouseEnter={() => setVisible(true)}
        onMouseLeave={() => setVisible(false)}
        {...props}
      >
        {children}
        {visible && (
          <span
            role="tooltip"
            className={cn(
              "absolute z-50 overflow-hidden rounded-md border border-zinc-200 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-50 shadow-md dark:border-zinc-800 dark:bg-zinc-50 dark:text-zinc-950",
              side === "top" && "bottom-full left-1/2 mb-2 -translate-x-1/2",
              side === "bottom" && "left-1/2 top-full mt-2 -translate-x-1/2",
              side === "left" && "right-full top-1/2 mr-2 -translate-y-1/2",
              side === "right" && "left-full top-1/2 ml-2 -translate-y-1/2"
            )}
          >
            {content}
          </span>
        )}
      </div>
    );
  }
);
Tooltip.displayName = "Tooltip";

export { Tooltip };
