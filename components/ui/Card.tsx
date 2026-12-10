import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'elevated' | 'glass' | 'muted';
    as?: 'div' | 'article' | 'section' | 'button';
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
    children,
    className = '',
    variant = 'default',
    as,
    onClick,
}) => {
    const variantStyles = {
        default: 'bg-white border border-p-stone/70 shadow-xs',
        elevated: 'bg-white border border-p-stone/80 shadow-card',
        glass: 'bg-white/85 backdrop-blur-md border border-white/70 shadow-soft',
        muted: 'bg-p-surface border border-p-stone/60 shadow-xs',
    };

    const interactiveStyles = onClick
        ? 'cursor-pointer hover:shadow-card hover:border-p-accent/50 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] transition-all duration-200'
        : '';

    const Tag = as || (onClick ? 'button' : 'div');
    const buttonProps = Tag === 'button' ? { type: 'button' as const } : {};
    const buttonReset = Tag === 'button' ? 'text-left w-full' : '';

    return (
        <Tag
            {...buttonProps}
            onClick={onClick}
            className={`rounded-2xl p-4 sm:p-6 md:p-7 ${variantStyles[variant]} ${interactiveStyles} ${buttonReset} ${className}`}
        >
            {children}
        </Tag>
    );
};

export default Card;
