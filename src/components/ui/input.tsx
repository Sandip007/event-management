import * as React from 'react';
import { cn } from '../../lib/utils';

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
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

Input.displayName = 'Input';
