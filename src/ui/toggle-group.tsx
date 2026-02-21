"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

const ToggleGroupContext = React.createContext<{
  value: string | string[];
  type: "single" | "multiple";
  onValueChange: (value: string | string[]) => void;
} | null>(null);

const useToggleGroup = () => {
  const ctx = React.useContext(ToggleGroupContext);
  if (!ctx) throw new Error("ToggleGroupItem must be used within ToggleGroup");
  return ctx;
};

export interface ToggleGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  (
    {
      type = "single",
      value: controlledValue,
      defaultValue,
      onValueChange,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState<string | string[]>(
      type === "single" ? (defaultValue ?? "") : (defaultValue ?? [])
    );
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;
    const onValueChangeInternal = React.useCallback(
      (v: string | string[]) => {
        if (!isControlled) setInternalValue(v);
        onValueChange?.(v);
      },
      [isControlled, onValueChange]
    );
    return (
      <ToggleGroupContext.Provider
        value={{ value, type, onValueChange: onValueChangeInternal }}
      >
        <div
          ref={ref}
          role="group"
          className={cn("flex items-center justify-center gap-1", className)}
          {...props}
        >
          {children}
        </div>
      </ToggleGroupContext.Provider>
    );
  }
);
ToggleGroup.displayName = "ToggleGroup";

export interface ToggleGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
}

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ className, value, children, ...props }, ref) => {
    const { value: groupValue, type, onValueChange } = useToggleGroup();
    const isSelected =
      type === "single"
        ? groupValue === value
        : Array.isArray(groupValue) && groupValue.includes(value);
    const handleClick = () => {
      if (type === "single") {
        onValueChange(isSelected ? "" : value);
      } else {
        const arr = Array.isArray(groupValue) ? [...groupValue] : [];
        const idx = arr.indexOf(value);
        if (idx >= 0) arr.splice(idx, 1);
        else arr.push(value);
        onValueChange(arr);
      }
    };
    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-pressed={isSelected}
        data-state={isSelected ? "on" : "off"}
        onClick={handleClick}
        className={cn(
          "inline-flex h-10 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-50",
          isSelected && "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
ToggleGroupItem.displayName = "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };
