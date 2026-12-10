import React, { useState } from 'react';
import Card from '../ui/Card';
import PodeaLogo from '../ui/PodeaLogo';
import { View, Role } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import {
    UserCircleIcon,
    ClipboardDocumentListIcon as ClipboardListIcon,
    DeviceTabletIcon,
    LockClosedIcon,
    CheckCircleIcon,
    ArrowRightIcon,
    ArrowLeftIcon,
} from '@heroicons/react/24/outline';
import PWAInstallButton from '../pwa/PWAInstallButton';
import LanguageToggle from '../ui/LanguageToggle';
import AuthModal from '../auth/AuthModal';

const translations = {
    eyebrow: { de: 'Interaktive Studio-Umgebung', en: 'Interactive Studio Workspace' },
    title: { de: 'Wählen Sie Ihren Arbeitsbereich', en: 'Choose Your Workspace' },
    admin: { de: 'Studio Admin', en: 'Studio Admin' },
    adminDesc: { de: 'Verwalten Sie Termine, Einstellungen und sehen Sie die Tagesübersicht.', en: 'Manage appointments, settings, and see the daily overview.' },
    adminTags: { de: 'Analytik · Abrechnung · RBAC', en: 'Analytics · Billing · RBAC' },
    practitioner: { de: 'Behandler/in', en: 'Practitioner' },
    practitionerDesc: { de: 'Sehen Sie Ihre ankommenden Kunden und deren Details.', en: 'See your arriving clients and their details.' },
    practitionerTags: { de: 'Triage · § 630f BGB · Timer', en: 'Triage · § 630f BGB · Timer' },
    tablet: { de: 'Check-in Tablet', en: 'Check-in Tablet' },
    tabletDesc: { de: 'Starten Sie den Selbst-Check-in-Modus für Kunden.', en: 'Start the self check-in mode for clients.' },
    tabletTags: { de: 'DSGVO · Biometrische Signatur', en: 'GDPR · Biometric Signature' },
    back: { de: 'Zurück zur Startseite', en: 'Back to Overview' },
    loginBtn: { de: 'Mitarbeiter Login', en: 'Staff Login' },
    activeBadge: { de: 'Aktiv', en: 'Active' },
};

const RoleSelector: React.FC<{ setView: (view: View) => void }> = ({ setView }) => {
    const { t } = useLanguage();
    const { role: activeRole, profile } = useAuth();
    const [authModalOpen, setAuthModalOpen] = useState(false);

    const handleRoleClick = (view: View) => {
        setView(view);
    };

    const roles = [
        {
            name: t(translations.admin),
            role: 'admin' as Role,
            description: t(translations.adminDesc),
            tags: t(translations.adminTags),
            icon: <UserCircleIcon className="w-9 h-9 text-p-primary" aria-hidden="true" />,
            view: 'adminDashboard' as View,
            requiresAuth: true,
        },
        {
            name: t(translations.practitioner),
            role: 'practitioner' as Role,
            description: t(translations.practitionerDesc),
            tags: t(translations.practitionerTags),
            icon: <ClipboardListIcon className="w-9 h-9 text-p-primary" aria-hidden="true" />,
            view: 'practitionerArrivals' as View,
            requiresAuth: true,
        },
        {
            name: t(translations.tablet),
            role: 'tablet' as Role,
            description: t(translations.tabletDesc),
            tags: t(translations.tabletTags),
            icon: <DeviceTabletIcon className="w-9 h-9 text-p-primary" aria-hidden="true" />,
            view: 'tabletCheckin' as View,
            requiresAuth: false,
        },
    ];

    return (
        <div className="relative flex flex-col min-h-[100dvh] bg-p-background bg-editorial-grid">
            <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3 z-10">
                <button
                    type="button"
                    onClick={() => setView('landing')}
                    className="flex items-center gap-2 text-xs font-medium text-p-text/75 hover:text-p-primary px-3 py-2 rounded-xl hover:bg-white/75 transition min-h-[40px]"
                >
                    <ArrowLeftIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t(translations.back)}</span>
                </button>

                <div className="flex items-center gap-2 sm:gap-3">
                    <LanguageToggle variant="compact" />
                    {profile ? (
                        <div className="flex items-center gap-2 bg-white/95 border border-p-stone rounded-xl py-1.5 px-3 shadow-xs text-xs">
                            <span className="w-2 h-2 rounded-full bg-p-success" aria-hidden="true" />
                            <span className="font-semibold text-p-primary truncate max-w-[120px]">{profile.fullName.split(' ')[0]}</span>
                            <span className="text-[10px] text-p-text/65 uppercase">({profile.role})</span>
                        </div>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setView('login')}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-p-stone hover:bg-p-surface text-xs font-semibold text-p-primary shadow-xs transition active:scale-[0.98] min-h-[38px]"
                        >
                            <LockClosedIcon className="w-3.5 h-3.5 text-p-accent" aria-hidden="true" />
                            <span>{t(translations.loginBtn)}</span>
                        </button>
                    )}
                </div>
            </header>

            <main id="main-content" className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12">
                <div className="text-center max-w-2xl mb-10 sm:mb-12">
                    <div className="flex justify-center mb-4">
                        <PodeaLogo size="lg" showWordmark />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-p-accent mb-2">
                        {t(translations.eyebrow)}
                    </p>
                    <h1 className="font-serif text-3xl sm:text-4xl text-p-primary tracking-tight">
                        {t(translations.title)}
                    </h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-5xl">
                    {roles.map((r) => {
                        const isRoleActive = activeRole === r.role;
                        return (
                            <Card
                                key={r.view}
                                onClick={() => handleRoleClick(r.view)}
                                variant="elevated"
                                className={`text-center group py-7 sm:py-10 px-6 flex flex-col items-center justify-between h-full hover:bg-white relative ${
                                    isRoleActive ? 'ring-2 ring-p-accent border-p-accent/60' : ''
                                }`}
                            >
                                {isRoleActive && (
                                    <div className="absolute top-3.5 right-3.5 flex items-center gap-1 bg-p-accent/15 text-p-primary border border-p-accent/40 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">
                                        <CheckCircleIcon className="w-3 h-3 text-p-accent" aria-hidden="true" />
                                        <span>{t(translations.activeBadge)}</span>
                                    </div>
                                )}

                                <div className="flex flex-col items-center">
                                    <div className="mb-5 p-4 rounded-2xl bg-p-background border border-p-stone/70 group-hover:bg-p-accent/15 group-hover:border-p-accent/40 transition-colors duration-200">
                                        {r.icon}
                                    </div>
                                    <h2 className="text-xl sm:text-2xl font-serif text-p-primary mb-2">{r.name}</h2>
                                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-p-surface border border-p-stone/70 text-p-text/75 mb-4">
                                        {r.tags}
                                    </span>
                                    <p className="text-p-text/80 leading-relaxed font-light text-xs sm:text-sm mb-6">
                                        {r.description}
                                    </p>
                                </div>

                                <div className="mt-auto pt-3 w-full border-t border-p-stone/50 text-xs font-semibold text-p-primary group-hover:text-p-accent flex items-center justify-center gap-1.5 transition-colors">
                                    <span>
                                        {r.requiresAuth && !isRoleActive
                                            ? t({ de: 'Mit Supabase Auth starten', en: 'Start with Supabase Auth' })
                                            : t({ de: 'Arbeitsbereich öffnen', en: 'Open Workspace' })}
                                    </span>
                                    <ArrowRightIcon className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                </div>
                            </Card>
                        );
                    })}
                </div>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                    <PWAInstallButton variant="header" className="!px-4 !py-2 !text-xs font-semibold" />
                </div>
            </main>

            <AuthModal
                isOpen={authModalOpen}
                onClose={() => setAuthModalOpen(false)}
                onSuccess={(chosenRole) => {
                    if (chosenRole === 'admin') {
                        setView('adminDashboard');
                    } else if (chosenRole === 'practitioner') {
                        setView('practitionerArrivals');
                    } else {
                        setView('tabletCheckin');
                    }
                }}
            />
        </div>
    );
};

export default RoleSelector;
