import React from 'react';
const Input = React.forwardRef(({ variant = 'text', size = 'md', label, error = false, className = '', id, ...props }, ref) => {
    const baseClasses = 'border focus:outline-none focus:ring-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
    const sizeClasses = {
        sm: 'px-2 py-1 text-sm',
        md: 'px-3 py-2 text-base',
        lg: 'px-4 py-3 text-lg'
    };
    const errorClasses = error
        ? 'border-red-60 focus:ring-red-60'
        : 'border-semanticBorderDefault focus:border-semanticPrimary focus:ring-semanticPrimary';
    const classes = `${baseClasses} ${sizeClasses[size]} ${errorClasses} ${className}`;
    const inputElement = (React.createElement("input", { ref: ref, id: id, type: variant, className: classes, ...props }));
    if (label) {
        return (React.createElement("div", { className: "space-y-1" },
            React.createElement("label", { htmlFor: id, className: "text-sm font-medium text-semanticTextPrimary" }, label),
            inputElement));
    }
    return inputElement;
});
Input.displayName = 'Input';
export default Input;
