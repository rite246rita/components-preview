"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface HoverCardProps extends React.HTMLAttributes<HTMLDivElement> {
  content: React.ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  openDelay?: number;
  closeDelay?: number;
}

const HoverCard = React.forwardRef<HTMLDivElement, HoverCardProps>(
  (
    { className, content, side = "top", openDelay = 200, closeDelay = 100, children, ...props },
    ref
  ) => {
    const [open, setOpen] = React.useState(false);
    const openTimer = React.useRef<ReturnType<typeof setTimeout>>();
    const closeTimer = React.useRef<ReturnType<typeof setTimeout>>();
    const clearTimers = () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
    const handleMouseEnter = () => {
      clearTimers();
      closeTimer.current = undefined;
      openTimer.current = setTimeout(() => setOpen(true), openDelay);
    };
    const handleMouseLeave = () => {
      clearTimers();
      openTimer.current = undefined;
      closeTimer.current = setTimeout(() => setOpen(false), closeDelay);
    };
    React.useEffect(() => () => clearTimers(), []);
    return (
      <div
        ref={ref}
        className={cn("relative inline-flex", className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        {children}
        {open && (
          <div
            className={cn(
              "absolute z-50 w-64 rounded-md border border-zinc-200 bg-white p-4 shadow-md dark:border-zinc-800 dark:bg-zinc-950",
              side === "top" && "bottom-full left-0 mb-2",
              side === "bottom" && "left-0 top-full mt-2",
              side === "left" && "right-full top-0 mr-2",
              side === "right" && "left-full top-0 ml-2"
            )}
          >
            {content}
          </div>
        )}
      </div>
    );
  }
);
HoverCard.displayName = "HoverCard";

export { HoverCard };
