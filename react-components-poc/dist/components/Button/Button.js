import React from 'react';
const Button = React.forwardRef(({ variant = 'primary', size = 'md', children, className = '', ...props }, ref) => {
    const baseClasses = 'font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    const sizeClasses = {
        sm: 'px-3 py-1 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg'
    };
    const variantClasses = {
        primary: 'bg-semanticPrimary text-white hover:bg-blue-70 focus:ring-blue-60',
        secondary: 'bg-gray-20 text-gray-90 hover:bg-gray-30 focus:ring-gray-60',
        ghost: 'text-semanticPrimary hover:bg-blue-10 focus:ring-blue-60',
        danger: 'bg-red-60 text-white hover:bg-red-70 focus:ring-red-60'
    };
    const classes = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;
    return (React.createElement("button", { ref: ref, className: classes, ...props }, children));
});
Button.displayName = 'Button';
export default Button;
