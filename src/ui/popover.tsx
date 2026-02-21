"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

const PopoverContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
} | null>(null);

const usePopover = () => {
  const ctx = React.useContext(PopoverContext);
  if (!ctx) throw new Error("Popover components must be used within Popover");
  return ctx;
};

export interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ open: controlledOpen, defaultOpen = false, onOpenChange, children, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = React.useState(defaultOpen);
    const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
    const setOpen = React.useCallback(
      (v: boolean) => {
        if (controlledOpen === undefined) setInternalOpen(v);
        onOpenChange?.(v);
      },
      [controlledOpen, onOpenChange]
    );
    return (
      <PopoverContext.Provider value={{ open, setOpen }}>
        <div ref={ref} className="relative inline-block" {...props}>
          {children}
        </div>
      </PopoverContext.Provider>
    );
  }
);
Popover.displayName = "Popover";

const PopoverTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ className, onClick, children, asChild, ...props }, ref) => {
  const { setOpen } = usePopover();
  const handleClick = (e: React.MouseEvent) => {
    setOpen(true);
    onClick?.(e);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>, {
      ref,
      "data-popover-trigger": true,
      onClick: (e: React.MouseEvent) => {
        handleClick(e);
        (children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>).props.onClick?.(e);
      },
    });
  }
  return (
    <button
      ref={ref}
      type="button"
      data-popover-trigger
      onClick={handleClick}
      className={cn(className)}
      {...props}
    >
      {children}
    </button>
  );
});
PopoverTrigger.displayName = "PopoverTrigger";

const PopoverContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { side?: "top" | "right" | "bottom" | "left" }
>(({ className, side = "bottom", children, ...props }, ref) => {
  const { open, setOpen } = usePopover();
  const contentRef = React.useRef<HTMLDivElement>(null);
  React.useImperativeHandle(ref, () => contentRef.current!);
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (contentRef.current && !contentRef.current.contains(e.target as Node)) {
        const trigger = (e.target as Element).closest("[data-popover-trigger]");
        if (!trigger) setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, setOpen]);
  if (!open) return null;
  return (
    <div
      ref={contentRef}
      className={cn(
        "absolute z-50 w-72 rounded-md border border-zinc-200 bg-white p-4 shadow-md outline-none dark:border-zinc-800 dark:bg-zinc-950",
        side === "top" && "bottom-full left-0 mb-2",
        side === "bottom" && "left-0 top-full mt-2",
        side === "left" && "right-full top-0 mr-2",
        side === "right" && "left-full top-0 ml-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});
PopoverContent.displayName = "PopoverContent";

export { Popover, PopoverTrigger, PopoverContent };
