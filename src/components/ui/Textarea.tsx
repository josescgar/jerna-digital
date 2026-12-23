import * as React from 'react';
import { cn } from '@/features/common/common.utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * When true, displays error styling.
   */
  error?: boolean;
}

/**
 * Textarea component with consistent styling and error states.
 *
 * @example
 * <Textarea placeholder="Your message" rows={4} />
 * <Textarea error={!!errors.message} {...register('message')} />
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, error, ...props }, ref): React.ReactElement {
    return (
      <textarea
        className={cn(
          'bg-background-subtle text-foreground placeholder:text-foreground-subtle',
          'block min-h-40 w-full resize-y rounded-2xl border-3 px-5 py-3.5',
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
