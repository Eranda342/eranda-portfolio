import { ButtonHTMLAttributes, cloneElement, forwardRef, isValidElement, ReactElement } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, children, ...props }, ref) => {
    const classes = cn(
      'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] disabled:pointer-events-none disabled:opacity-50',
      {
        'bg-[var(--accent)] text-[var(--text-inverse)] hover:bg-[var(--accent-hover)]': variant === 'primary',
        'bg-[var(--text-primary)] text-[var(--text-inverse)] hover:bg-[var(--ink-1)]': variant === 'secondary',
        'bg-transparent border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--border-accent)] hover:bg-[var(--surface)]': variant === 'glass',
        'h-9 px-4 text-sm': size === 'sm',
        'h-10 px-5 text-sm': size === 'md',
        'h-11 px-8 text-base': size === 'lg',
        'h-10 w-10': size === 'icon',
      },
      className
    );

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<{ className?: string }>;
      return cloneElement(child, {
        ...props,
        className: cn(classes, child.props.className),
      } as Partial<{ className?: string }>);
    }

    return (
      <button
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
