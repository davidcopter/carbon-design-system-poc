import React from 'react';

export type CardElevation = 'none' | 'sm' | 'base' | 'md' | 'lg' | 'xl';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevation?: CardElevation;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ elevation = 'base', padding = 'md', children, className = '', ...props }, ref) => {
    const baseClasses = 'rounded-lg border bg-semanticBackgroundDefault';

    const elevationClasses = {
      none: 'shadow-none',
      sm: 'shadow-sm',
      base: 'shadow-default',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl'
    };

    const paddingClasses = {
      none: 'p-0',
      sm: 'p-sm',
      md: 'p-4',
      lg: 'p-6'
    };

    const classes = `${baseClasses} ${elevationClasses[elevation]} ${paddingClasses[padding]} ${className}`;

    return (
      <div
        ref={ref}
        className={classes}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
