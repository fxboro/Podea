import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'subtle';
    size?: 'sm' | 'md' | 'lg';
    children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({
    variant = 'primary',
    size = 'md',
    type = 'button',
    children,
    className = '',
    ...props
}) => {
    const baseStyles =
        'inline-flex items-center justify-center gap-2 font-sans font-medium tracking-wide rounded-full transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 select-none';

    const sizeStyles = {
        sm: 'px-4 py-2 text-xs min-h-[40px]',
        md: 'px-7 py-3 text-sm min-h-[44px]',
        lg: 'px-8 py-3.5 text-base min-h-[48px]',
    };

    const variantStyles = {
        primary:
            'bg-p-primary text-white hover:bg-[#293748] shadow-soft hover:shadow-card border border-white/10',
        secondary:
            'bg-white/80 text-p-primary border border-p-primary/20 hover:border-p-primary/50 hover:bg-white shadow-xs',
        accent:
            'bg-p-accent text-p-ink font-semibold hover:bg-[#B8974B] shadow-soft hover:shadow-glow border border-p-accent/40',
        ghost:
            'bg-transparent text-p-primary/80 hover:text-p-primary hover:bg-p-primary/5',
        subtle:
            'bg-p-background text-p-primary border border-p-stone hover:bg-white hover:border-p-accent/50 shadow-xs',
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
