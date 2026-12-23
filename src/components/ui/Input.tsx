import * as React from 'react';
import { cn } from '@/features/common/common.utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /**
   * When true, displays error styling.
   */
  error?: boolean;
}

/**
 * Input component with consistent styling and error states.
 *
 * @example
 * <Input placeholder="Your email" type="email" />
 * <Input error={!!errors.email} {...register('email')} />
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    { className, type, error, ...props },
    ref
  ): React.ReactElement {
    return (
      <input
        type={type}
        className={cn(
          'bg-background-subtle text-foreground placeholder:text-foreground-subtle',
          'block w-full rounded-2xl border-3 px-5 py-3.5',
          'transition-colors focus-visible:rounded-2xl focus-visible:outline-3',
          'disabled:cursor-not-allowed disabled:opacity-60',
          error ? 'border-foreground' : 'border-transparent',
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
