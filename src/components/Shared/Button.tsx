import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    loadingText?: string;
    fullWidth?: boolean;
}

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    isLoading,
    loadingText = 'Loading...',
    fullWidth,
    disabled,
    className = '',
    ...props
}: ButtonProps) {
    return (
        <button
            className={`btn btn-${variant} btn-${size} ${isLoading ? 'btn-loading' : ''} ${className}`}
            disabled={disabled || isLoading}
            style={{ width: fullWidth ? '100%' : 'auto', ...props.style }}
            {...props}
        >
            {isLoading ? (
                <>
                    <div className="spinner-inline"></div>
                    {children && <span>{loadingText || children}</span>}
                </>
            ) : children}
        </button>
    );
}
