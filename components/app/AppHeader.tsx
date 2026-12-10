import React, { useState } from 'react';
import { View } from '../../types';
import { ArrowLeftOnRectangleIcon as LogoutIcon, LockClosedIcon } from '@heroicons/react/24/outline';
import PWAInstallButton from '../pwa/PWAInstallButton';
import LanguageToggle from '../ui/LanguageToggle';
import PodeaLogo from '../ui/PodeaLogo';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import AuthModal from '../auth/AuthModal';

interface AppHeaderProps {
    title: string;
    role: string;
    setView: (view: View) => void;
    rightAction?: React.ReactNode;
}

const AppHeader: React.FC<AppHeaderProps> = ({ title, role, setView, rightAction }) => {
    const { t } = useLanguage();
    const { profile, signOut } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const handleSignOut = async () => {
        await signOut();
        setView('roleSelector');
    };

    return (
        <header className="bg-p-background/85 backdrop-blur-md sticky top-0 z-30 border-b border-p-stone/60 header-scroll-elevate print:hidden no-print">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex justify-between items-center gap-2 sm:gap-4">
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={() => setView('roleSelector')}
                        className="rounded-xl p-0.5 hover:opacity-85 transition-opacity flex-shrink-0"
                        title={t({ de: 'Arbeitsbereich wechseln', en: 'Switch workspace' })}
                        aria-label={t({ de: 'Zur Arbeitsbereich-Auswahl', en: 'Go to workspace selector' })}
                    >
                        <PodeaLogo size="sm" showWordmark={false} />
                    </button>

                    <div className="min-w-0">
                        <h1 className="text-lg sm:text-xl font-serif font-semibold text-p-primary truncate leading-tight">
                            {title}
                        </h1>
                        <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-[10px] sm:text-xs uppercase tracking-widest text-p-text/65 truncate">{role}</p>
                            {profile && (
                                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-p-primary bg-p-accent/15 px-2 py-0.5 rounded-full border border-p-accent/30">
                                    <span className="w-1.5 h-1.5 rounded-full bg-p-success" aria-hidden="true" />
                                    <span>{profile.fullName.split(' ')[0]}</span>
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
                    <LanguageToggle variant="compact" />
                    <PWAInstallButton variant="header" />
                    {rightAction}

                    {profile ? (
                        <button
                            type="button"
                            onClick={handleSignOut}
                            className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-p-text/75 hover:text-p-warning transition-colors px-2.5 py-2 rounded-xl hover:bg-p-warning/10 min-h-[38px] justify-center active:scale-[0.98]"
                            title={t({ de: 'Abmelden', en: 'Sign out' })}
                            aria-label={t({ de: 'Abmelden', en: 'Sign out' })}
                        >
                            <LogoutIcon className="w-4 h-4" aria-hidden="true" />
                            <span className="hidden sm:inline">{t({ de: 'Abmelden', en: 'Sign out' })}</span>
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setIsAuthModalOpen(true)}
                            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-p-primary text-white hover:bg-[#293748] transition shadow-xs active:scale-[0.98] min-h-[38px]"
                            title={t({ de: 'Mitarbeiter Login', en: 'Staff Login' })}
                        >
                            <LockClosedIcon className="w-3.5 h-3.5 text-p-accent" aria-hidden="true" />
                            <span className="hidden sm:inline">Login</span>
                        </button>
                    )}
                </div>
            </div>

            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
            />
        </header>
    );
};

export default AppHeader;
