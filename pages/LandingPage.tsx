import React, { useState, useId } from 'react';
import Button from '../components/ui/Button';
import PodeaLogo from '../components/ui/PodeaLogo';
import ModalDialog from '../components/ui/ModalDialog';
import LanguageToggle from '../components/ui/LanguageToggle';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import {
    ShieldCheckIcon,
    CloudIcon,
    UserGroupIcon,
    DeviceTabletIcon,
    SparklesIcon,
    ChartBarIcon,
    LockClosedIcon,
    ArrowRightIcon,
    CheckCircleIcon,
    ExclamationTriangleIcon,
    XMarkIcon,
    HeartIcon,
    ScissorsIcon,
    SunIcon,
    ClockIcon,
} from '@heroicons/react/24/outline';
import PWAInstallButton from '../components/pwa/PWAInstallButton';
import AuthModal from '../components/auth/AuthModal';

const translations = {
    navFeatures: { de: 'Funktionen', en: 'Features' },
    navCompliance: { de: 'Compliance', en: 'Compliance' },
    navStudios: { de: 'Studios', en: 'Studios' },
    heroBadge: { de: '§ 630f BGB · DSGVO Art. 9 · ISO 27001', en: '§ 630f BGB · GDPR Art. 9 · ISO 27001' },
    heroTitle: { de: 'Wo Ankommen zur Fürsorge wird.', en: 'Where Arrival Becomes Care.' },
    heroSubtitle: {
        de: 'Podea ist die intelligente Check-in- und Compliance-Plattform für medizinische Fußpflege-, Wellness- und Beauty-Studios.',
        en: 'Podea is the intelligent check-in and compliance platform for medical foot care, wellness, and beauty studios.',
    },
    ctaDemo: { de: 'Demo erleben', en: 'Experience Demo' },
    ctaContact: { de: 'Kontakt aufnehmen', en: 'Get in Touch' },
    trustGDPR: { de: 'DSGVO-konform', en: 'GDPR Compliant' },
    trustHosting: { de: 'EU-Hosting', en: 'EU Hosting' },
    trustDeveloped: { de: 'Praxisnah entwickelt', en: 'Practitioner-Developed' },
    trustOptimized: { de: 'Tablet & Desktop optimiert', en: 'Tablet & Desktop Optimized' },
    problemEyebrow: { de: 'Der Standard am Empfang', en: 'The Reception Standard' },
    problemTitle: { de: 'Der erste Moment entscheidet.', en: 'The First Moment Matters.' },
    problemText: {
        de: 'Papierkram am Empfang, übersehene medizinische Hinweise und verpasste Chancen. Der Check-in-Prozess ist oft stressig und ineffizient – für Ihre Kunden und Ihr Team.',
        en: 'Paperwork at reception, overlooked medical notes, and missed opportunities. The check-in process is often stressful and inefficient—for your clients and your team.',
    },
    solutionEyebrow: { de: 'Plattform-Architektur', en: 'Platform Architecture' },
    solutionTitle: { de: 'Ein nahtloses Erlebnis, das Vertrauen schafft.', en: 'A Seamless Experience That Builds Trust.' },
    feature1Title: { de: 'Digitaler Check-in', en: 'Digital Check-in' },
    feature1Text: { de: 'Ein eleganter, papierloser Anmeldeprozess auf dem Tablet.', en: 'An elegant, paperless check-in process on a tablet.' },
    feature1Metric: { de: '< 45 Sek. Check-in', en: '< 45 sec check-in' },
    feature2Title: { de: 'Medizinische Sicherheit', en: 'Medical Safety' },
    feature2Text: { de: 'Wichtige Gesundheits-Updates werden digital erfasst und hervorgehoben.', en: 'Important health updates are captured and highlighted digitally.' },
    feature2Metric: { de: '100% Triage-Transparenz', en: '100% triage visibility' },
    feature3Title: { de: 'Intelligente Empfehlungen', en: 'Intelligent Recommendations' },
    feature3Text: { de: 'Passende Zusatzleistungen und Produkte dezent vorschlagen.', en: 'Subtly suggest suitable add-on services and products.' },
    feature3Metric: { de: '+24% Zusatzumsatz', en: '+24% add-on uplift' },
    feature4Title: { de: 'Professionelle Übersicht', en: 'Professional Overview' },
    feature4Text: { de: 'Alle wichtigen Tagesinformationen auf einen Blick im Dashboard.', en: 'All key daily information at a glance on the dashboard.' },
    feature4Metric: { de: 'Live Praxis-Cockpit', en: 'Live studio cockpit' },
    audienceTitle: { de: 'Für Profis, die Wert auf Qualität legen.', en: 'For Professionals Who Value Quality.' },
    audience1: { de: 'Medizinische Fußpflege', en: 'Medical Foot Care' },
    audience1Desc: { de: 'Podologie, Sterilgut-Protokolle & Anamnese', en: 'Podiatry, sterilization logs & clinical intake' },
    audience2: { de: 'Kosmetik & Hautpflege', en: 'Cosmetics & Skincare' },
    audience2Desc: { de: 'Allergie-Screening & Pflegeempfehlungen', en: 'Allergy screening & skincare regimens' },
    audience3: { de: 'Friseur & Barber', en: 'Hairdresser & Barber' },
    audience3Desc: { de: 'Stammdaten, Service-Historie & Kiosk', en: 'Client profiles, treatment history & kiosk' },
    audience4: { de: 'Wellness & Massage', en: 'Wellness & Massage' },
    audience4Desc: { de: 'Ruhiger Empfang & Kontraindikationen', en: 'Calm arrival & contraindication checks' },
    finalCtaTitle: { de: 'Erleben Sie Podea selbst.', en: 'Experience Podea for Yourself.' },
    finalCtaSubtitle: {
        de: 'Testen Sie Kiosk-Tablet, Behandler-Triage und Studio-Dashboard direkt im interaktiven Prototyp.',
        en: 'Explore the kiosk tablet, practitioner triage, and studio command center in our interactive workspace.',
    },
    finalCtaButton: { de: 'Demo starten', en: 'Start Demo' },
};

const PREVIEW_BARS = [
    { day: 'Mo', base: 52, upsell: 15 },
    { day: 'Di', base: 60, upsell: 18 },
    { day: 'Mi', base: 48, upsell: 13 },
    { day: 'Do', base: 70, upsell: 24 },
    { day: 'Fr', base: 80, upsell: 28 },
    { day: 'Sa', base: 92, upsell: 34 },
    { day: 'Heute', base: 68, upsell: 22 },
];

const LandingPage: React.FC<{ onStartDemo: () => void }> = ({ onStartDemo }) => {
    const { t } = useLanguage();
    const { profile } = useAuth();
    const [authModalOpen, setAuthModalOpen] = useState(false);
    const [contactModalOpen, setContactModalOpen] = useState(false);
    const [contactSubmitted, setContactSubmitted] = useState(false);
    const [contactName, setContactName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [contactStudio, setContactStudio] = useState('');

    const contactTitleId = useId();
    const contactNameId = useId();
    const contactEmailId = useId();
    const contactStudioId = useId();

    const trustIndicators = [
        { icon: <ShieldCheckIcon className="h-5 w-5" aria-hidden="true" />, text: t(translations.trustGDPR) },
        { icon: <CloudIcon className="h-5 w-5" aria-hidden="true" />, text: t(translations.trustHosting) },
        { icon: <UserGroupIcon className="h-5 w-5" aria-hidden="true" />, text: t(translations.trustDeveloped) },
        { icon: <DeviceTabletIcon className="h-5 w-5" aria-hidden="true" />, text: t(translations.trustOptimized) },
    ];

    const features = [
        {
            icon: <DeviceTabletIcon className="h-6 w-6" aria-hidden="true" />,
            title: t(translations.feature1Title),
            text: t(translations.feature1Text),
            metric: t(translations.feature1Metric),
        },
        {
            icon: <ShieldCheckIcon className="h-6 w-6" aria-hidden="true" />,
            title: t(translations.feature2Title),
            text: t(translations.feature2Text),
            metric: t(translations.feature2Metric),
        },
        {
            icon: <SparklesIcon className="h-6 w-6" aria-hidden="true" />,
            title: t(translations.feature3Title),
            text: t(translations.feature3Text),
            metric: t(translations.feature3Metric),
        },
        {
            icon: <ChartBarIcon className="h-6 w-6" aria-hidden="true" />,
            title: t(translations.feature4Title),
            text: t(translations.feature4Text),
            metric: t(translations.feature4Metric),
        },
    ];

    const audiences = [
        { title: t(translations.audience1), desc: t(translations.audience1Desc), icon: <HeartIcon className="w-5 h-5" aria-hidden="true" /> },
        { title: t(translations.audience2), desc: t(translations.audience2Desc), icon: <SparklesIcon className="w-5 h-5" aria-hidden="true" /> },
        { title: t(translations.audience3), desc: t(translations.audience3Desc), icon: <ScissorsIcon className="w-5 h-5" aria-hidden="true" /> },
        { title: t(translations.audience4), desc: t(translations.audience4Desc), icon: <SunIcon className="w-5 h-5" aria-hidden="true" /> },
    ];

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setContactSubmitted(true);
    };

    const handleOpenContact = () => {
        setContactSubmitted(false);
        setContactModalOpen(true);
    };

    return (
        <div id="top" className="text-p-primary font-sans bg-p-background selection:bg-p-accent selection:text-white relative flex flex-col min-h-full">
            <header className="w-full z-30 px-4 sm:px-6 py-3 bg-p-background/85 backdrop-blur-md sticky top-0 border-b border-p-stone/60 header-scroll-elevate">
                <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
                    <a href="#top" className="rounded-xl py-0.5 pr-2 focus-visible:outline-p-primary">
                        <PodeaLogo size="md" showWordmark />
                    </a>

                    <nav aria-label={t({ de: 'Seitennavigation', en: 'Page navigation' })} className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-widest text-p-text/80">
                        <a href="#features" className="hover:text-p-primary transition-colors py-1">
                            {t(translations.navFeatures)}
                        </a>
                        <a href="#compliance" className="hover:text-p-primary transition-colors py-1">
                            {t(translations.navCompliance)}
                        </a>
                        <a href="#studios" className="hover:text-p-primary transition-colors py-1">
                            {t(translations.navStudios)}
                        </a>
                    </nav>

                    <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0">
                        <LanguageToggle variant="compact" />
                        <PWAInstallButton variant="header" />
                        {profile ? (
                            <button
                                type="button"
                                onClick={onStartDemo}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-p-stone hover:bg-p-surface text-xs font-semibold text-p-primary shadow-xs transition active:scale-[0.98] min-h-[38px]"
                            >
                                <span className="w-2 h-2 rounded-full bg-p-success" aria-hidden="true" />
                                <span className="hidden sm:inline">{profile.fullName.split(' ')[0]}</span>
                                <span className="text-[10px] text-p-text/70">({profile.role})</span>
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setAuthModalOpen(true)}
                                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-p-primary text-white hover:bg-[#293748] text-xs font-semibold shadow-xs transition active:scale-[0.98] min-h-[38px]"
                                title={t({ de: 'Mitarbeiter Login', en: 'Staff Login' })}
                            >
                                <LockClosedIcon className="w-3.5 h-3.5 text-p-accent" aria-hidden="true" />
                                <span className="hidden sm:inline">{t({ de: 'Mitarbeiter Login', en: 'Staff Login' })}</span>
                                <span className="sm:hidden">{t({ de: 'Login', en: 'Login' })}</span>
                            </button>
                        )}
                    </div>
                </div>
                {/* Pure CSS Scroll-Driven Reading Progress Hairline */}
                <div
                    aria-hidden="true"
                    className="scroll-progress-bar absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-p-primary via-p-accent to-p-success pointer-events-none"
                />
            </header>

            <main id="main-content" className="flex-1">
                {/* Hero Section */}
                <section className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 md:pt-20 md:pb-28">
                    {/* Atmospheric editorial grid & subtle ambient glow */}
                    <div aria-hidden="true" className="absolute inset-0 bg-editorial-grid opacity-70 pointer-events-none" />
                    <div
                        aria-hidden="true"
                        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[min(920px,95vw)] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(199,167,93,0.18)_0%,rgba(244,239,234,0)_70%)] pointer-events-none"
                    />

                    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
                        <div className="inline-flex items-center gap-2 py-1.5 px-3.5 rounded-full bg-white/85 backdrop-blur-sm border border-p-stone shadow-xs text-[11px] font-semibold tracking-widest uppercase mb-7 text-p-primary">
                            <span className="w-1.5 h-1.5 rounded-full bg-p-accent" aria-hidden="true" />
                            <span>{t(translations.heroBadge)}</span>
                        </div>

                        <h1 className="font-serif text-[clamp(2.5rem,1.4rem+3.8vw,4.75rem)] text-p-primary leading-[1.06] tracking-tight max-w-4xl mx-auto mb-6 font-medium">
                            {t(translations.heroTitle)}
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-p-text/90 max-w-2xl mx-auto font-light leading-relaxed mb-10">
                            {t(translations.heroSubtitle)}
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-14 sm:mb-16">
                            <Button
                                variant="primary"
                                size="lg"
                                className="w-full sm:w-auto min-w-[190px]"
                                onClick={onStartDemo}
                            >
                                <span>{t(translations.ctaDemo)}</span>
                                <ArrowRightIcon className="w-4 h-4 text-p-accent" aria-hidden="true" />
                            </Button>
                            <Button
                                variant="secondary"
                                size="lg"
                                className="w-full sm:w-auto min-w-[190px]"
                                onClick={handleOpenContact}
                            >
                                {t(translations.ctaContact)}
                            </Button>
                            <PWAInstallButton variant="hero" className="w-full sm:w-auto min-w-[170px]" />
                        </div>

                        {/* Interactive Studio Cockpit Showcase Card */}
                        <div className="max-w-5xl mx-auto rounded-3xl bg-white/95 border border-p-stone/90 shadow-elevated overflow-hidden text-left">
                            {/* Window Chrome */}
                            <div className="bg-p-primary px-4 sm:px-6 py-3 flex items-center justify-between border-b border-white/10">
                                <div className="flex items-center gap-2" aria-hidden="true">
                                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-p-accent" />
                                    <span className="ml-2 text-[11px] font-mono text-white/65 hidden sm:inline">
                                        podea.studio/cockpit
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-p-champagne-soft bg-white/10 px-2.5 py-1 rounded-full">
                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                                        {t({ de: 'Live Kiosk-Sync', en: 'Live Kiosk Sync' })}
                                    </span>
                                </div>
                            </div>

                            {/* Split Cockpit Preview */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-p-stone/70 bg-p-surface/60">
                                {/* Left: Live Patient Check-in Card */}
                                <div className="lg:col-span-5 p-5 sm:p-6 space-y-4 bg-white">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-p-accent">
                                            {t({ de: 'Eingehender Check-in', en: 'Incoming Check-in' })}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-p-text/70">
                                            <ClockIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                            09:00
                                        </span>
                                    </div>

                                    <div>
                                        <p className="font-serif text-xl font-semibold text-p-primary">Anna Schmidt</p>
                                        <p className="text-xs text-p-text/75 mt-0.5">
                                            {t({ de: 'Medizinische Fußpflege · Sabine Weber', en: 'Medical Foot Care · Sabine Weber' })}
                                        </p>
                                    </div>

                                    <div className="space-y-2 pt-1">
                                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-p-warning/10 border border-p-warning/25 text-xs">
                                            <ExclamationTriangleIcon className="w-4 h-4 text-p-warning flex-shrink-0" aria-hidden="true" />
                                            <span className="font-semibold text-p-primary">
                                                {t({ de: 'Triage-Hinweis: Diabetes Typ II', en: 'Triage Alert: Diabetes Type II' })}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between p-2.5 rounded-xl bg-p-success/10 border border-p-success/25 text-xs">
                                            <span className="inline-flex items-center gap-1.5 font-semibold text-p-success">
                                                <CheckCircleIcon className="w-4 h-4" aria-hidden="true" />
                                                {t({ de: 'DSGVO Art. 9 Signiert', en: 'GDPR Art. 9 Signed' })}
                                            </span>
                                            <span className="font-mono text-[10px] text-p-text/60">§ 630f BGB</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Right: Studio Revenue & AI Upsell Pulse */}
                                <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
                                    <div className="grid grid-cols-3 gap-3">
                                        <div className="p-3 rounded-xl bg-white border border-p-stone/70">
                                            <span className="text-[10px] uppercase tracking-wider text-p-text/60 block">
                                                {t({ de: 'Tagesumsatz', en: 'Today' })}
                                            </span>
                                            <span className="font-serif font-bold text-lg sm:text-xl text-p-primary font-mono tabular-nums">
                                                € 845,00
                                            </span>
                                        </div>
                                        <div className="p-3 rounded-xl bg-white border border-p-stone/70">
                                            <span className="text-[10px] uppercase tracking-wider text-p-text/60 block">
                                                {t({ de: 'KI-Upsell', en: 'AI Upsell' })}
                                            </span>
                                            <span className="font-serif font-bold text-lg sm:text-xl text-p-accent font-mono tabular-nums">
                                                +24%
                                            </span>
                                        </div>
                                        <div className="p-3 rounded-xl bg-white border border-p-stone/70">
                                            <span className="text-[10px] uppercase tracking-wider text-p-text/60 block">
                                                {t({ de: 'Hygiene', en: 'Hygiene' })}
                                            </span>
                                            <span className="font-serif font-bold text-lg sm:text-xl text-p-success font-mono tabular-nums">
                                                100%
                                            </span>
                                        </div>
                                    </div>

                                    {/* Mini 7-day stacked revenue bars */}
                                    <div className="bg-white rounded-2xl border border-p-stone/70 p-4 flex items-end justify-between gap-2 sm:gap-3 h-28">
                                        {PREVIEW_BARS.map((bar) => (
                                            <div key={bar.day} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
                                                <div className="w-full max-w-[28px] flex flex-col justify-end h-16 rounded-t-md overflow-hidden bg-p-background">
                                                    <div
                                                        className="w-full bg-p-accent"
                                                        style={{ height: `${Math.round(bar.upsell * 0.65)}%` }}
                                                    />
                                                    <div
                                                        className="w-full bg-p-primary"
                                                        style={{ height: `${Math.round(bar.base * 0.65)}%` }}
                                                    />
                                                </div>
                                                <span className="text-[10px] font-mono text-p-text/65">{bar.day}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between gap-3 pt-1">
                                        <p className="text-xs text-p-text/75">
                                            {t({
                                                de: 'Kiosk, Behandler-Triage & Admin Cockpit in einem System',
                                                en: 'Kiosk, practitioner triage & admin cockpit in one platform',
                                            })}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={onStartDemo}
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-p-primary hover:text-p-accent transition-colors flex-shrink-0"
                                        >
                                            <span>{t({ de: 'Live öffnen', en: 'Open Live' })}</span>
                                            <ArrowRightIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Indicators */}
                <section className="py-10 sm:py-12 border-y border-p-stone/70 bg-white/60 backdrop-blur-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
                            {trustIndicators.map((item, index) => (
                                <div key={index} className="flex flex-col items-center gap-2.5 text-p-primary/85 group">
                                    <div className="w-10 h-10 rounded-xl bg-p-background border border-p-stone/80 flex items-center justify-center text-p-primary/70 group-hover:text-p-accent group-hover:border-p-accent/40 transition-colors duration-200">
                                        {item.icon}
                                    </div>
                                    <span className="font-semibold text-[11px] tracking-widest uppercase text-p-primary/80">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Problem & Solution Section */}
                <section id="compliance" className="py-20 sm:py-28 md:py-32">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 lg:gap-16 items-center">
                        <div className="text-center md:text-left order-2 md:order-1 reveal-on-scroll">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-p-accent mb-3">
                                {t(translations.problemEyebrow)}
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-p-primary mb-6 leading-tight">
                                {t(translations.problemTitle)}
                            </h2>
                            <p className="text-base sm:text-lg text-p-text/85 leading-relaxed font-light mb-8">
                                {t(translations.problemText)}
                            </p>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-p-primary bg-white px-3.5 py-2 rounded-full border border-p-stone shadow-xs">
                                    <CheckCircleIcon className="w-4 h-4 text-p-success" aria-hidden="true" />
                                    {t({ de: 'Null Papierbögen', en: 'Zero Paper Forms' })}
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-p-primary bg-white px-3.5 py-2 rounded-full border border-p-stone shadow-xs">
                                    <CheckCircleIcon className="w-4 h-4 text-p-success" aria-hidden="true" />
                                    {t({ de: 'Revisionssichere Sterilgut-Logs', en: 'Audit-Proof Sterilization Logs' })}
                                </span>
                            </div>
                        </div>

                        <div className="order-1 md:order-2 reveal-on-scroll">
                            <div className="relative">
                                <div aria-hidden="true" className="absolute -inset-3 sm:-inset-4 bg-p-accent/15 rounded-3xl transform rotate-2" />
                                <img
                                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=800"
                                    alt={t({ de: 'Ruhiger und moderner Studioempfang', en: 'Calm and modern studio reception' })}
                                    width={800}
                                    height={533}
                                    loading="lazy"
                                    decoding="async"
                                    className="relative w-full aspect-[3/2] object-cover rounded-2xl shadow-elevated grayscale-[15%] sepia-[8%]"
                                />
                                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-white/95 backdrop-blur-md rounded-2xl p-3.5 border border-p-stone shadow-card flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-p-success/15 text-p-success flex items-center justify-center flex-shrink-0">
                                        <ShieldCheckIcon className="w-5 h-5" aria-hidden="true" />
                                    </div>
                                    <div className="text-xs">
                                        <p className="font-semibold text-p-primary">
                                            {t({ de: '§ 630f BGB Dokumentationsstandard', en: '§ 630f BGB Documentation Standard' })}
                                        </p>
                                        <p className="text-p-text/70 text-[11px]">
                                            {t({ de: 'Digitale Signatur & Zeitstempel', en: 'Digital signature & timestamp' })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Bento Grid */}
                <section id="features" className="py-20 sm:py-28 md:py-32 bg-white border-y border-p-stone/60">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6">
                        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-18 reveal-on-scroll">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-p-accent mb-3">
                                {t(translations.solutionEyebrow)}
                            </span>
                            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-p-primary leading-tight">
                                {t(translations.solutionTitle)}
                            </h2>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
                            {features.map((feature, index) => (
                                <article
                                    key={index}
                                    className="reveal-on-scroll group rounded-2xl bg-p-surface/70 hover:bg-white border border-p-stone/70 hover:border-p-accent/50 p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-card"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white border border-p-stone text-p-primary group-hover:text-p-accent group-hover:border-p-accent/40 shadow-xs transition-colors">
                                                {feature.icon}
                                            </div>
                                            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-p-background text-p-primary/80 border border-p-stone/70">
                                                {feature.metric}
                                            </span>
                                        </div>
                                        <h3 className="font-serif text-xl sm:text-2xl text-p-primary mb-2.5">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-p-text/85 leading-relaxed">
                                            {feature.text}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Target Audience */}
                <section id="studios" className="py-20 sm:py-28 bg-p-background">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
                        <h2 className="font-serif text-3xl sm:text-4xl text-p-primary mb-12 sm:mb-14 reveal-on-scroll">
                            {t(translations.audienceTitle)}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                            {audiences.map((audience, index) => (
                                <div
                                    key={index}
                                    className="reveal-on-scroll bg-white border border-p-stone/70 rounded-2xl p-6 sm:p-7 text-left shadow-xs hover:shadow-card hover:border-p-accent/40 transition-all duration-200 flex flex-col gap-3"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-p-background border border-p-stone/70 flex items-center justify-center text-p-accent">
                                        {audience.icon}
                                    </div>
                                    <h3 className="font-serif text-lg font-semibold text-p-primary">{audience.title}</h3>
                                    <p className="text-xs text-p-text/75 leading-relaxed">{audience.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="relative overflow-hidden py-20 sm:py-28 bg-p-primary text-white">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(199,167,93,0.22),transparent_55%)] pointer-events-none"
                    />
                    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
                        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl mb-5 leading-tight">
                            {t(translations.finalCtaTitle)}
                        </h2>
                        <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto mb-10 font-light leading-relaxed">
                            {t(translations.finalCtaSubtitle)}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                            <Button variant="accent" size="lg" onClick={onStartDemo} className="w-full sm:w-auto min-w-[200px]">
                                <span>{t(translations.finalCtaButton)}</span>
                                <ArrowRightIcon className="w-4 h-4" aria-hidden="true" />
                            </Button>
                            <button
                                type="button"
                                onClick={handleOpenContact}
                                className="w-full sm:w-auto min-w-[200px] px-7 py-3.5 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-medium transition min-h-[48px]"
                            >
                                {t(translations.ctaContact)}
                            </button>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="py-10 bg-p-background border-t border-p-stone/80">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-p-text/70">
                    <PodeaLogo size="sm" showWordmark />
                    <p className="tracking-widest uppercase text-[11px]">
                        &copy; {new Date().getFullYear()} Podea. Engineered in Germany.
                    </p>
                </div>
            </footer>

            {/* Contact / Demo Request Native Modal Dialog */}
            <ModalDialog
                isOpen={contactModalOpen}
                onClose={() => setContactModalOpen(false)}
                labelledBy={contactTitleId}
                maxWidthClass="max-w-md"
            >
                <div className="w-full rounded-2xl bg-p-surface p-6 sm:p-7 shadow-elevated border border-p-stone text-p-primary relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-p-primary via-p-accent to-p-primary" />

                    <button
                        type="button"
                        onClick={() => setContactModalOpen(false)}
                        className="absolute top-4 right-4 p-1.5 rounded-lg text-p-text/60 hover:text-p-primary hover:bg-p-stone/40 transition min-w-[36px] min-h-[36px] flex items-center justify-center"
                        aria-label={t({ de: 'Schließen', en: 'Close' })}
                    >
                        <XMarkIcon className="w-5 h-5" />
                    </button>

                    {contactSubmitted ? (
                        <div className="text-center py-6 space-y-4">
                            <div className="w-12 h-12 mx-auto rounded-full bg-p-success/15 text-p-success flex items-center justify-center">
                                <CheckCircleIcon className="w-7 h-7" />
                            </div>
                            <h1 id={contactTitleId} className="text-2xl font-serif font-bold text-p-primary">
                                {t({ de: 'Anfrage erhalten', en: 'Request Received' })}
                            </h1>
                            <p className="text-xs sm:text-sm text-p-text/80 leading-relaxed">
                                {t({
                                    de: `Vielen Dank, ${contactName || 'Studio-Team'}. Unser Onboarding-Team meldet sich innerhalb von 24 Stunden bei Ihnen.`,
                                    en: `Thank you, ${contactName || 'Studio Team'}. Our onboarding specialists will reach out within 24 hours.`,
                                })}
                            </p>
                            <div className="pt-2 flex flex-col sm:flex-row gap-2.5 justify-center">
                                <Button variant="primary" onClick={() => { setContactModalOpen(false); onStartDemo(); }}>
                                    {t(translations.ctaDemo)}
                                </Button>
                                <Button variant="secondary" onClick={() => setContactModalOpen(false)}>
                                    {t({ de: 'Schließen', en: 'Close' })}
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="mb-5 pt-1">
                                <h1 id={contactTitleId} className="text-2xl font-serif font-bold text-p-primary">
                                    {t({ de: 'Persönliche Studio-Demo', en: 'Request a Studio Demo' })}
                                </h1>
                                <p className="text-xs text-p-text/75 mt-1">
                                    {t({
                                        de: 'Wir zeigen Ihnen Podea live für Ihre Praxisgröße und Compliance-Anforderungen.',
                                        en: 'See Podea tailored to your studio workflows, kiosk setup, and compliance needs.',
                                    })}
                                </p>
                            </div>

                            <form onSubmit={handleContactSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor={contactNameId} className="block text-xs font-semibold text-p-primary mb-1.5">
                                        {t({ de: 'Ihr Name', en: 'Your Name' })}
                                    </label>
                                    <input
                                        id={contactNameId}
                                        name="name"
                                        type="text"
                                        required
                                        autoFocus
                                        data-autofocus
                                        autoComplete="name"
                                        enterKeyHint="next"
                                        value={contactName}
                                        onChange={(e) => setContactName(e.target.value)}
                                        placeholder="Sabine Weber"
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-p-stone text-p-primary placeholder:text-p-text/40"
                                    />
                                </div>

                                <div>
                                    <label htmlFor={contactEmailId} className="block text-xs font-semibold text-p-primary mb-1.5">
                                        {t({ de: 'Geschäftliche E-Mail', en: 'Work Email' })}
                                    </label>
                                    <input
                                        id={contactEmailId}
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        spellCheck={false}
                                        autoCapitalize="none"
                                        enterKeyHint="next"
                                        value={contactEmail}
                                        onChange={(e) => setContactEmail(e.target.value)}
                                        placeholder="praxis@beispiel.de"
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-p-stone text-p-primary placeholder:text-p-text/40"
                                    />
                                </div>

                                <div>
                                    <label htmlFor={contactStudioId} className="block text-xs font-semibold text-p-primary mb-1.5">
                                        {t({ de: 'Studio- / Praxisname', en: 'Studio / Practice Name' })}
                                    </label>
                                    <input
                                        id={contactStudioId}
                                        name="organization"
                                        type="text"
                                        autoComplete="organization"
                                        enterKeyHint="done"
                                        value={contactStudio}
                                        onChange={(e) => setContactStudio(e.target.value)}
                                        placeholder={t({ de: 'z.B. Podologie Zentrum München', en: 'e.g. Podea Foot Care Clinic' })}
                                        className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-white border border-p-stone text-p-primary placeholder:text-p-text/40"
                                    />
                                </div>

                                <div className="pt-2 flex items-center justify-end gap-2.5">
                                    <Button variant="ghost" onClick={() => setContactModalOpen(false)}>
                                        {t({ de: 'Abbrechen', en: 'Cancel' })}
                                    </Button>
                                    <Button type="submit" variant="primary">
                                        {t({ de: 'Demo anfragen', en: 'Request Demo' })}
                                    </Button>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </ModalDialog>

            <AuthModal
                isOpen={authModalOpen}
                onClose={() => setAuthModalOpen(false)}
                onSuccess={() => onStartDemo()}
            />
        </div>
    );
};

export default LandingPage;
