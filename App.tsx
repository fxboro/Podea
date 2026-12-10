import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import DemoApp from './pages/DemoApp';
import { View } from './types';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';
import { PWAInstallBanner } from './components/pwa/PWAInstallBanner';

const AppShell: React.FC = () => {
    const [view, setView] = useState<View>('landing');
    const { t } = useLanguage();

    useEffect(() => {
        if (view === 'landing') {
            document.title = t({
                de: 'Podea — Intelligenter Studio Check-in & Klinische Compliance',
                en: 'Podea — Intelligent Studio Check-in & Clinical Compliance',
            });
        }
    }, [view, t]);

    const renderView = () => {
        switch (view) {
            case 'landing':
                return <LandingPage onStartDemo={() => setView('roleSelector')} />;
            case 'roleSelector':
            case 'login':
            case 'adminDashboard':
            case 'adminSettings':
            case 'practitionerArrivals':
            case 'practitionerClient':
            case 'tabletCheckin':
                return <DemoApp initialView={view} setView={setView} />;
            default:
                return <LandingPage onStartDemo={() => setView('roleSelector')} />;
        }
    };

    return (
        <div className="min-h-[100dvh] bg-p-background flex flex-col">
            <a href="#main-content" className="skip-link visually-hidden">
                {t({ de: 'Zum Hauptinhalt springen', en: 'Skip to main content' })}
            </a>
            <PWAInstallBanner />
            <div className="flex-1 flex flex-col">
                {renderView()}
            </div>
            <OfflineIndicator />
        </div>
    );
};

export default function App() {
    return (
        <MotionConfig reducedMotion="user">
            <LanguageProvider>
                <AuthProvider>
                    <AppShell />
                </AuthProvider>
            </LanguageProvider>
        </MotionConfig>
    );
}
