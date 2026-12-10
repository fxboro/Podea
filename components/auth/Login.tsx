import React, { useState, useId } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { Role, View } from '../../types';
import LanguageToggle from '../ui/LanguageToggle';
import PodeaLogo from '../ui/PodeaLogo';
import {
    LockClosedIcon,
    EnvelopeIcon,
    UserIcon,
    ShieldExclamationIcon,
    SparklesIcon,
    ArrowRightIcon,
    EyeIcon,
    EyeSlashIcon,
    ArrowLeftOnRectangleIcon,
    ArrowLeftIcon,
    ShieldCheckIcon,
    ClipboardDocumentListIcon,
    DeviceTabletIcon,
} from '@heroicons/react/24/outline';

interface LoginProps {
    allowedRoles?: Role[];
    currentViewName?: string;
    setView?: (view: View) => void;
    onSuccess?: (role: Role) => void;
    className?: string;
    isStandalone?: boolean;
}

export const Login: React.FC<LoginProps> = ({
    allowedRoles = ['admin', 'practitioner'],
    currentViewName: rawViewName,
    setView,
    onSuccess,
    className = '',
}) => {
    const {
        profile,
        role: activeRole,
        signInWithEmail,
        signUpWithEmail,
        signInWithGoogle,
        signOut,
        demoLoginAs,
        isSecretKeyMisconfigured,
    } = useAuth();
    const { t } = useLanguage();
    const currentViewName = rawViewName || t({ de: 'Studio-Bereich', en: 'Studio Area' });

    const [mode, setMode] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [selectedSignupRole, setSelectedSignupRole] = useState<Role>(allowedRoles[0] || 'practitioner');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fullNameId = useId();
    const emailId = useId();
    const passwordId = useId();

    const isAuthorized = activeRole && (allowedRoles.includes(activeRole) || activeRole === 'admin');

    const handleRoleRedirect = (roleToRedirect: Role) => {
        if (onSuccess) {
            onSuccess(roleToRedirect);
            return;
        }
        if (setView) {
            if (roleToRedirect === 'admin') {
                setView('adminDashboard');
            } else if (roleToRedirect === 'practitioner') {
                setView('practitionerArrivals');
            } else {
                setView('tabletCheckin');
            }
        }
    };

    const handleEmailSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            if (mode === 'signin') {
                const res = await signInWithEmail(email, password);
                if (res.error) {
                    setError(res.error);
                } else {
                    const matchedRole = activeRole || allowedRoles[0] || 'practitioner';
                    handleRoleRedirect(matchedRole);
                }
            } else {
                if (!fullName.trim()) {
                    setError(t({ de: 'Bitte geben Sie Ihren vollständigen Namen ein.', en: 'Please enter your full name.' }));
                    setIsSubmitting(false);
                    return;
                }
                const res = await signUpWithEmail(email, password, fullName, selectedSignupRole);
                if (res.error) {
                    setError(res.error);
                } else {
                    handleRoleRedirect(selectedSignupRole);
                }
            }
        } catch (err: any) {
            setError(err.message || t({ de: 'Authentifizierungsfehler aufgetreten.', en: 'An authentication error occurred.' }));
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleGoogleAuth = async () => {
        setError(null);
        setIsSubmitting(true);
        try {
            const res = await signInWithGoogle();
            if (res.error) {
                setError(res.error);
            } else {
                handleRoleRedirect(allowedRoles[0] || 'admin');
            }
        } catch (err: any) {
            setError(err.message || 'Google OAuth Error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleQuickLogin = (role: Role) => {
        demoLoginAs(role);
        handleRoleRedirect(role);
    };

    return (
        <div className={`min-h-[100dvh] bg-p-background bg-editorial-grid flex flex-col justify-center items-center p-4 sm:p-6 md:p-8 animate-fade-in relative ${className}`}>
            <header className="absolute top-0 left-0 right-0 p-4 sm:p-6 flex justify-between items-center z-20 max-w-7xl mx-auto w-full">
                {setView ? (
                    <button
                        type="button"
                        onClick={() => setView('roleSelector')}
                        className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-p-text/75 hover:text-p-primary transition px-3 py-2 min-h-[40px] rounded-xl hover:bg-white/70 active:scale-[0.98]"
                    >
                        <ArrowLeftIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t({ de: 'Zurück', en: 'Back' })}</span>
                    </button>
                ) : (
                    <PodeaLogo size="sm" showWordmark />
                )}

                <div className="flex items-center gap-2">
                    <LanguageToggle variant="compact" />
                </div>
            </header>

            <main id="main-content" className="w-full max-w-md my-14">
                <div className="w-full bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-elevated border border-p-stone text-p-primary relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-p-primary via-p-accent to-p-primary" />

                    {profile && !isAuthorized ? (
                        <div className="mb-6 p-4 rounded-xl bg-p-warning/10 border border-p-warning/30 text-left">
                            <div className="flex items-start gap-3">
                                <ShieldExclamationIcon className="w-5 h-5 text-p-warning flex-shrink-0 mt-0.5" aria-hidden="true" />
                                <div className="text-xs">
                                    <h1 className="font-semibold text-p-primary text-sm">
                                        {t({ de: 'Eingeschränkter Zugriff (RoleGate)', en: 'Restricted Access (RoleGate)' })}
                                    </h1>
                                    <p className="text-p-text/80 mt-1 leading-relaxed">
                                        {t({
                                            de: `Aktuell angemeldet als ${profile.fullName} mit Rolle "${activeRole}". ${currentViewName} erfordert Administrator- oder Behandler-Rechte.`,
                                            en: `Currently logged in as ${profile.fullName} with role "${activeRole}". ${currentViewName} requires appropriate permissions.`,
                                        })}
                                    </p>
                                    <div className="mt-2.5 flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={async () => {
                                                await signOut();
                                            }}
                                            className="inline-flex items-center gap-1 text-[11px] font-bold text-p-warning hover:underline"
                                        >
                                            <ArrowLeftOnRectangleIcon className="w-3.5 h-3.5" aria-hidden="true" />
                                            <span>{t({ de: 'Jetzt abmelden & neu einloggen', en: 'Sign out & switch account' })}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center mb-6">
                            <div className="flex justify-center mb-3">
                                <PodeaLogo size="md" showWordmark={false} />
                            </div>
                            <h1 className="text-2xl font-serif font-bold text-p-primary tracking-tight">
                                {mode === 'signin' ? t({ de: 'Mitarbeiter Login', en: 'Staff Login' }) : t({ de: 'Neues Konto anlegen', en: 'Create Account' })}
                            </h1>
                            <div className="flex items-center justify-center gap-1.5 mt-1.5">
                                <span className="text-xs text-p-text/75">{currentViewName}</span>
                                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-p-background text-p-primary/80 border border-p-stone">
                                    Supabase Auth
                                </span>
                            </div>
                        </div>
                    )}

                    {isSecretKeyMisconfigured && (
                        <div role="alert" className="mb-5 p-3.5 rounded-xl bg-p-warning/15 border border-p-warning/40 text-left text-xs">
                            <div className="flex items-start gap-2.5">
                                <ShieldExclamationIcon className="w-5 h-5 text-p-warning flex-shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                    <p className="font-serif font-bold text-p-primary text-xs tracking-wide leading-tight">
                                        {t({ de: 'Konfigurationsfehler: Geheimer API-Key im Frontend', en: 'Configuration Error: Secret API Key in Frontend' })}
                                    </p>
                                    <p className="text-p-text/75 text-[11px] mt-1.5 leading-relaxed font-sans">
                                        {t({
                                            de: 'In VITE_SUPABASE_ANON_KEY wurde der geheime "service_role" / "secret" Schlüssel eingetragen. Bitte ersetzen Sie ihn durch den öffentlichen "anon" Key.',
                                            en: 'The secret "service_role" key was placed in VITE_SUPABASE_ANON_KEY. Please replace it with the public "anon" key.',
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex rounded-xl bg-p-stone/45 p-1 mb-5 border border-p-stone/70" role="tablist">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'signin'}
                            onClick={() => { setMode('signin'); setError(null); }}
                            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all min-h-[36px] ${
                                mode === 'signin'
                                    ? 'bg-white text-p-primary shadow-xs font-bold'
                                    : 'text-p-text/70 hover:text-p-primary'
                            }`}
                        >
                            {t({ de: 'Anmelden', en: 'Sign In' })}
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={mode === 'signup'}
                            onClick={() => { setMode('signup'); setError(null); }}
                            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all min-h-[36px] ${
                                mode === 'signup'
                                    ? 'bg-white text-p-primary shadow-xs font-bold'
                                    : 'text-p-text/70 hover:text-p-primary'
                            }`}
                        >
                            {t({ de: 'Registrieren', en: 'Sign Up' })}
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={handleGoogleAuth}
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-p-stone/90 bg-white hover:bg-p-background/60 text-p-primary text-xs font-semibold shadow-xs transition active:scale-[0.98] mb-4 disabled:opacity-50 min-h-[42px]"
                        title={t({ de: 'Mit Google Account via Supabase anmelden', en: 'Sign in with Google via Supabase' })}
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                        </svg>
                        <span>{t({ de: 'Mit Google fortfahren', en: 'Continue with Google' })}</span>
                    </button>

                    <div className="relative flex items-center justify-center my-4">
                        <div className="border-t border-p-stone w-full" />
                        <span className="bg-white px-2.5 text-[10px] uppercase tracking-widest text-p-text/60 font-medium whitespace-nowrap">
                            {t({ de: 'Oder mit E-Mail / Passwort', en: 'Or with Email / Password' })}
                        </span>
                        <div className="border-t border-p-stone w-full" />
                    </div>

                    <form onSubmit={handleEmailSubmit} className="space-y-3.5">
                        {mode === 'signup' && (
                            <div>
                                <label htmlFor={fullNameId} className="block text-[11px] font-semibold text-p-primary mb-1">
                                    {t({ de: 'Vollständiger Name', en: 'Full Name' })}
                                </label>
                                <div className="relative">
                                    <UserIcon className="w-4 h-4 text-p-text/45 absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
                                    <input
                                        id={fullNameId}
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        enterKeyHint="next"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        placeholder="z.B. Sabine Weber"
                                        className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-p-background/40 border border-p-stone/80 text-p-primary shadow-inner placeholder:text-p-text/35 min-h-[40px]"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label htmlFor={emailId} className="block text-[11px] font-semibold text-p-primary mb-1">
                                {t({ de: 'E-Mail-Adresse', en: 'Email Address' })}
                            </label>
                            <div className="relative">
                                <EnvelopeIcon className="w-4 h-4 text-p-text/45 absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
                                <input
                                    id={emailId}
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="username"
                                    spellCheck={false}
                                    autoCapitalize="none"
                                    enterKeyHint="next"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@podea-studio.de"
                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-p-background/40 border border-p-stone/80 text-p-primary shadow-inner placeholder:text-p-text/35 min-h-[40px]"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor={passwordId} className="block text-[11px] font-semibold text-p-primary mb-1">
                                {t({ de: 'Passwort', en: 'Password' })}
                            </label>
                            <div className="relative">
                                <LockClosedIcon className="w-4 h-4 text-p-text/45 absolute left-3 top-3 pointer-events-none" aria-hidden="true" />
                                <input
                                    id={passwordId}
                                    name="password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    minLength={6}
                                    autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                                    enterKeyHint="done"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full pl-9 pr-10 py-2 text-xs rounded-xl bg-p-background/40 border border-p-stone/80 text-p-primary shadow-inner placeholder:text-p-text/35 min-h-[40px]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-pressed={showPassword}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-p-text/50 hover:text-p-primary rounded-lg"
                                    aria-label={showPassword ? t({ de: 'Passwort verbergen', en: 'Hide password' }) : t({ de: 'Passwort anzeigen', en: 'Show password' })}
                                >
                                    {showPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        {mode === 'signup' && (
                            <div>
                                <span className="block text-[11px] font-semibold text-p-primary mb-1">
                                    {t({ de: 'Zugewiesene Rolle', en: 'Assigned Role' })}
                                </span>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        type="button"
                                        aria-pressed={selectedSignupRole === 'admin'}
                                        onClick={() => setSelectedSignupRole('admin')}
                                        className={`py-2 px-3 text-xs rounded-xl border text-center transition min-h-[38px] ${
                                            selectedSignupRole === 'admin'
                                                ? 'bg-p-primary text-white border-p-primary font-semibold shadow-xs'
                                                : 'bg-white border-p-stone text-p-text/75 hover:bg-p-background'
                                        }`}
                                    >
                                        Studio Admin
                                    </button>
                                    <button
                                        type="button"
                                        aria-pressed={selectedSignupRole === 'practitioner'}
                                        onClick={() => setSelectedSignupRole('practitioner')}
                                        className={`py-2 px-3 text-xs rounded-xl border text-center transition min-h-[38px] ${
                                            selectedSignupRole === 'practitioner'
                                                ? 'bg-p-primary text-white border-p-primary font-semibold shadow-xs'
                                                : 'bg-white border-p-stone text-p-text/75 hover:bg-p-background'
                                        }`}
                                    >
                                        {t({ de: 'Behandler/in', en: 'Practitioner' })}
                                    </button>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div role="alert" className="p-2.5 rounded-xl bg-p-warning/10 border border-p-warning/30 text-[11px] text-p-warning font-medium">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-p-primary text-white hover:bg-[#293748] text-xs font-semibold shadow-soft transition active:scale-[0.98] disabled:opacity-50 min-h-[42px]"
                        >
                            <span>{mode === 'signin' ? t({ de: 'Jetzt Anmelden', en: 'Sign In Now' }) : t({ de: 'Konto Erstellen', en: 'Create Account' })}</span>
                            <ArrowRightIcon className="w-3.5 h-3.5 text-p-accent" aria-hidden="true" />
                        </button>
                    </form>

                    {/* Beta Test Fast-Switch Bar */}
                    <div className="mt-5 pt-4 border-t border-p-stone/80">
                        <p className="text-[10px] uppercase tracking-wider text-p-text/60 font-semibold mb-2 flex items-center gap-1">
                            <SparklesIcon className="w-3.5 h-3.5 text-p-accent" aria-hidden="true" />
                            <span>{t({ de: 'Beta Test Schnell-Login:', en: 'Beta Test Quick-Login:' })}</span>
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                            <button
                                type="button"
                                onClick={() => handleQuickLogin('admin')}
                                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-p-background border border-p-stone hover:bg-white text-[11px] font-medium text-p-primary transition hover:border-p-accent active:scale-[0.98] min-h-[36px]"
                                title={t({ de: 'Als Studioleitung einloggen', en: 'Log in as Studio Admin' })}
                            >
                                <ShieldCheckIcon className="w-3.5 h-3.5 text-p-accent flex-shrink-0" aria-hidden="true" />
                                <span>Admin</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleQuickLogin('practitioner')}
                                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-p-background border border-p-stone hover:bg-white text-[11px] font-medium text-p-primary transition hover:border-p-accent active:scale-[0.98] min-h-[36px]"
                                title={t({ de: 'Als Behandlerin (Sabine Weber) einloggen', en: 'Log in as Practitioner (Sabine Weber)' })}
                            >
                                <ClipboardDocumentListIcon className="w-3.5 h-3.5 text-p-accent flex-shrink-0" aria-hidden="true" />
                                <span>{t({ de: 'Behandler', en: 'Practitioner' })}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleQuickLogin('tablet')}
                                className="flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-p-background border border-p-stone hover:bg-white text-[11px] font-medium text-p-primary transition hover:border-p-accent active:scale-[0.98] min-h-[36px]"
                                title={t({ de: 'Als Kiosk Terminal einloggen', en: 'Log in as Kiosk Terminal' })}
                            >
                                <DeviceTabletIcon className="w-3.5 h-3.5 text-p-accent flex-shrink-0" aria-hidden="true" />
                                <span>Kiosk</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Login;
