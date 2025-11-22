import React from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'ghost' | 'icon';
    size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mac-yellow disabled:pointer-events-none disabled:opacity-50',
                    {
                        'bg-transparent hover:bg-black/5 text-mac-text': variant === 'ghost',
                        'bg-white border border-mac-border shadow-sm hover:bg-gray-50': variant === 'primary',
                        'p-1 hover:bg-black/5 rounded-md': variant === 'icon',
                        'h-8 px-3 text-sm': size === 'sm' && variant !== 'icon',
                        'h-10 px-4': size === 'md' && variant !== 'icon',
                    },
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
