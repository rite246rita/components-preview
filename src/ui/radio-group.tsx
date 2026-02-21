"use client";

import { cn } from "@/src/lib/utils";
import * as React from "react";

const RadioGroupContext = React.createContext<string | undefined>(undefined);

export interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  name?: string;
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, name, children, ...props }, ref) => (
    <RadioGroupContext.Provider value={name}>
      <div ref={ref} role="radiogroup" className={cn("grid gap-2", className)} {...props}>
        {children}
      </div>
    </RadioGroupContext.Provider>
  ),
);
RadioGroup.displayName = "RadioGroup";

export interface RadioItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  value: string;
  label?: React.ReactNode;
}

const RadioItem = React.forwardRef<HTMLInputElement, RadioItemProps>(
  ({ className, value, label, name: nameProp, id: idProp, ...props }, ref) => {
    const nameFromContext = React.useContext(RadioGroupContext);
    const name = nameProp ?? nameFromContext ?? "radio-group";
    const generatedId = React.useId();
    const id = idProp ?? `radio-${value}-${generatedId.replace(/:/g, "")}`;
    return (
      <div className="flex items-center gap-2">
        <input
          ref={ref}
          type="radio"
          id={id}
          name={name}
          value={value}
          className={cn(
            "h-4 w-4 rounded-full border border-zinc-300 bg-white accent-zinc-900 focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-950 dark:accent-zinc-50 dark:focus-visible:ring-zinc-300",
            className,
          )}
          {...props}
        />
        {label != null && (
          <label htmlFor={id} className="cursor-pointer text-sm leading-none font-medium">
            {label}
          </label>
        )}
      </div>
    );
  },
);
RadioItem.displayName = "RadioItem";

export { RadioGroup, RadioItem };
