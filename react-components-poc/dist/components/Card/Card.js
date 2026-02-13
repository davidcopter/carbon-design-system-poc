import React from 'react';
const Card = React.forwardRef(({ elevation = 'base', padding = 'md', children, className = '', ...props }, ref) => {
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
    return (React.createElement("div", { ref: ref, className: classes, ...props }, children));
});
Card.displayName = 'Card';
export default Card;
