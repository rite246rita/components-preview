import * as React from "react";
import { cn } from "@/src/lib/utils";

export interface BlockquoteProps
  extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {}

const Blockquote = React.forwardRef<HTMLQuoteElement, BlockquoteProps>(
  ({ className, ...props }, ref) => (
    <blockquote
      ref={ref}
      className={cn(
        "mt-6 border-l-4 border-zinc-300 pl-6 italic text-zinc-700 dark:border-zinc-700 dark:text-zinc-300",
        className
      )}
      {...props}
    />
  )
);
Blockquote.displayName = "Blockquote";

export { Blockquote };
