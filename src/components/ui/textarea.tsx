import * as React from 'react';
import { cn } from '../../lib/utils';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "px-3 py-2 rounded-md border bg-transparent outline-none transition focus:ring-2 focus:ring-white/20",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
