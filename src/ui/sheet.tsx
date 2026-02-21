"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

const SheetContext = React.createContext<{
  open: boolean;
  setOpen: (open: boolean) => void;
  side: "top" | "right" | "bottom" | "left";
} | null>(null);

const useSheet = () => {
  const ctx = React.useContext(SheetContext);
  if (!ctx) throw new Error("Sheet components must be used within Sheet");
  return ctx;
};

export interface SheetProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "right" | "bottom" | "left";
}

const Sheet = React.forwardRef<HTMLDivElement, SheetProps>(
  ({
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    side = "right",
    children,
    ...props
  }, ref) => {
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
      <SheetContext.Provider value={{ open, setOpen, side }}>
        <div ref={ref} {...props}>
          {children}
        </div>
      </SheetContext.Provider>
    );
  }
);
Sheet.displayName = "Sheet";

const SheetTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ className, onClick, children, asChild, ...props }, ref) => {
  const { setOpen } = useSheet();
  const handleClick = (e: React.MouseEvent) => {
    setOpen(true);
    onClick?.(e);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>, {
      ref,
      onClick: (e: React.MouseEvent) => {
        handleClick(e);
        (children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>).props.onClick?.(e);
      },
    });
  }
  return (
    <button ref={ref} type="button" onClick={handleClick} className={cn(className)} {...props}>
      {children}
    </button>
  );
});
SheetTrigger.displayName = "SheetTrigger";

const SheetContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  const { open, setOpen, side } = useSheet();
  if (!open) return null;
  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/80"
        aria-hidden
        onClick={() => setOpen(false)}
      />
      <div
        ref={ref}
        className={cn(
          "fixed z-50 gap-4 bg-white p-6 shadow-lg transition ease-in-out dark:bg-zinc-950",
          side === "right" && "inset-y-0 right-0 h-full w-3/4 border-l border-zinc-200 dark:border-zinc-800 sm:max-w-sm",
          side === "left" && "inset-y-0 left-0 h-full w-3/4 border-r border-zinc-200 dark:border-zinc-800 sm:max-w-sm",
          side === "top" && "inset-x-0 top-0 h-auto border-b border-zinc-200 dark:border-zinc-800",
          side === "bottom" && "inset-x-0 bottom-0 h-auto border-t border-zinc-200 dark:border-zinc-800",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </>
  );
});
SheetContent.displayName = "SheetContent";

const SheetHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col gap-1.5 text-center sm:text-left", className)} {...props} />
));
SheetHeader.displayName = "SheetHeader";

const SheetTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2 ref={ref} className={cn("text-lg font-semibold leading-none", className)} {...props} />
));
SheetTitle.displayName = "SheetTitle";

const SheetDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-zinc-500 dark:text-zinc-400", className)} {...props} />
));
SheetDescription.displayName = "SheetDescription";

const SheetFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-2", className)} {...props} />
));
SheetFooter.displayName = "SheetFooter";

const SheetClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { asChild?: boolean }
>(({ className, onClick, children, asChild, ...props }, ref) => {
  const { setOpen } = useSheet();
  const handleClick = (e: React.MouseEvent) => {
    setOpen(false);
    onClick?.(e);
  };
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>, {
      ref,
      onClick: (e: React.MouseEvent) => {
        handleClick(e);
        (children as React.ReactElement<{ onClick?: (e: React.MouseEvent) => void }>).props.onClick?.(e);
      },
    });
  }
  return (
    <button ref={ref} type="button" onClick={handleClick} className={cn(className)} {...props}>
      {children}
    </button>
  );
});
SheetClose.displayName = "SheetClose";

export {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
};
