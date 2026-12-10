import React from 'react';

interface PodeaLogoProps {
    size?: 'sm' | 'md' | 'lg';
    showWordmark?: boolean;
    inverted?: boolean;
    className?: string;
}

const SIZE_MAP = {
    sm: { box: 'w-7 h-7', text: 'text-xl', gap: 'gap-2' },
    md: { box: 'w-8 h-8', text: 'text-2xl sm:text-[26px]', gap: 'gap-2.5' },
    lg: { box: 'w-11 h-11', text: 'text-3xl sm:text-4xl', gap: 'gap-3' },
};

export const PodeaLogo: React.FC<PodeaLogoProps> = ({
    size = 'md',
    showWordmark = true,
    inverted = false,
    className = '',
}) => {
    const dims = SIZE_MAP[size];
    const primaryStroke = inverted ? '#FCFAF8' : '#1F2A37';
    const boxBg = inverted
        ? 'bg-white/10 border-white/20'
        : 'bg-white border-p-stone/80 shadow-xs';
    const wordmarkColor = inverted ? 'text-white' : 'text-p-primary';

    return (
        <span className={`inline-flex items-center ${dims.gap} select-none ${className}`}>
            <span
                className={`${dims.box} rounded-xl border flex items-center justify-center flex-shrink-0 ${boxBg}`}
                aria-hidden="true"
            >
                <svg
                    viewBox="0 0 32 32"
                    fill="none"
                    className="w-5 h-5"
                    aria-hidden="true"
                >
                    <path
                        d="M9 24V14.5C9 10.358 12.134 7 16 7C19.866 7 23 10.358 23 14.5V24"
                        stroke={primaryStroke}
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    <path
                        d="M13 24V15.5C13 13.567 14.343 12 16 12C17.657 12 19 13.567 19 15.5V19.5"
                        stroke="#C7A75D"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    <circle cx="19" cy="23.2" r="1.7" fill="#C7A75D" />
                </svg>
            </span>
            {showWordmark && (
                <span className={`${dims.text} font-serif font-semibold tracking-tight ${wordmarkColor}`}>
                    Podea
                </span>
            )}
        </span>
    );
};

export default PodeaLogo;
