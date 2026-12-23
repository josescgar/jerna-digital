import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/features/common/common.utils';

/**
 * Button component variants using class-variance-authority.
 * `.button` in global.css holds the shared look, so links can use it too.
 */
const buttonVariants = cva(
  'disabled:pointer-events-none disabled:opacity-60 focus-visible:outline-3',
  {
    variants: {
      variant: {
        primary: 'button',
        link: 'link',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  }
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * When true, the component renders its child as the button,
   * useful for composing with links or other components.
   */
  asChild?: boolean;
}

/**
 * Button component.
 *
 * @example
 * <Button type="submit">Send</Button>
 * <Button variant="link">Try again</Button>
 * <Button asChild><a href="/contact">Contact</a></Button>
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { className, variant, asChild = false, ...props },
    ref
  ): React.ReactElement {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);

export { buttonVariants };
