import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface CodeProps extends React.HTMLAttributes<HTMLSpanElement> {}

const Code = React.forwardRef<HTMLSpanElement, CodeProps>(
  ({ className, ...props }, ref) => (
    <code
      ref={ref}
      className={cn(
        "relative rounded bg-zinc-100 px-[0.3rem] py-[0.2rem] font-mono text-sm text-zinc-900 dark:bg-zinc-800 dark:text-zinc-50",
        className
      )}
      {...props}
    />
  )
);
Code.displayName = "Code";

export interface PreProps extends React.HTMLAttributes<HTMLPreElement> {}

const Pre = React.forwardRef<HTMLPreElement, PreProps>(
  ({ className, ...props }, ref) => (
    <pre
      ref={ref}
      className={cn(
        "overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-100 p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50",
        className
      )}
      {...props}
    />
  )
);
Pre.displayName = "Pre";

export { Code, Pre };
