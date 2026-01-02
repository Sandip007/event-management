import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'ghost';
  size?: 'default' | 'sm';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const variantClasses =
      variant === 'ghost'
        ? 'bg-transparent border-transparent text-white/70 hover:bg-white/10'
        : 'bg-white/10 text-white hover:bg-white/20 border border-white/20';

    const sizeClasses = size === 'sm' ? 'px-2 py-1 text-xs rounded-md' : 'px-3 py-2 text-sm rounded-lg';

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center transition focus:outline-none focus:ring-2 focus:ring-white/20",
          variantClasses,
          sizeClasses,
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
