import React, { useState, useEffect, useRef, useId } from 'react';
import { View, Client } from '../../../types';
import Button from '../../ui/Button';
import PodeaLogo from '../../ui/PodeaLogo';
import { CheckCircleIcon, PencilIcon, ShieldCheckIcon, LockClosedIcon } from '@heroicons/react/24/solid';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import SignatureCanvas from 'react-signature-canvas';
import { analyzeHealthNotes } from '../../../services/geminiService';
import LanguageToggle from '../../ui/LanguageToggle';
import { useLanguage } from '../../../context/LanguageContext';

const FooterSecurity: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-p-text/60 uppercase tracking-widest">
            <LockClosedIcon className="w-3 h-3 text-p-accent" aria-hidden="true" />
            <span>{t({ de: 'End-to-End Verschlüsselung | ISO 27001 Zertifiziert', en: 'End-to-End Encryption | ISO 27001 Certified' })}</span>
        </div>
    );
};

const WelcomeScreen: React.FC<{ onNext: () => void }> = ({ onNext }) => {
    const { t } = useLanguage();
    return (
        <div className="text-center animate-fade-in max-w-md mx-auto">
            <div className="flex justify-center mb-6">
                <PodeaLogo size="lg" showWordmark={false} />
            </div>
            <h1 tabIndex={-1} className="text-4xl md:text-5xl font-serif text-p-primary mb-3 tracking-tight focus:outline-none">
                {t({ de: 'Willkommen bei', en: 'Welcome to' })}
            </h1>
            <p className="text-xl md:text-2xl font-light text-p-accent mb-10 tracking-widest uppercase">
                &lsquo;Schwesterherz&rsquo;
            </p>
            <Button onClick={onNext} variant="primary" size="lg" className="px-12 py-4 text-base shadow-elevated">
                {t({ de: 'Check-in starten', en: 'Start Check-in' })}
            </Button>
            <FooterSecurity />
        </div>
    );
};

const PhoneInputScreen: React.FC<{ onNext: (phone: string) => void; onBack: () => void }> = ({ onNext, onBack }) => {
    const { t } = useLanguage();
    const [phone, setPhone] = useState('');

    const handleKeyClick = (key: string) => {
        if (key === 'del') {
            setPhone((p) => p.slice(0, -1));
        } else if (phone.length < 11) {
            setPhone((p) => p + key);
        }
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (/^[0-9]$/.test(e.key)) {
                e.preventDefault();
                setPhone((p) => (p.length < 11 ? p + e.key : p));
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                setPhone((p) => p.slice(0, -1));
            } else if (e.key === 'Enter' && phone.length >= 4) {
                e.preventDefault();
                onNext(phone);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [phone, onNext]);

    return (
        <div className="text-center w-full max-w-sm animate-fade-in">
            <h1 tabIndex={-1} className="text-2xl font-serif text-p-primary mb-2 focus:outline-none">
                {t({ de: 'Ihre Mobilfunknummer', en: 'Your Mobile Phone Number' })}
            </h1>
            <p className="text-p-text/70 mb-6 font-light text-sm">
                {t({ de: 'Bitte geben Sie Ihre Nummer zur Identifizierung ein.', en: 'Please enter your number for check-in identification.' })}
            </p>

            <div
                aria-live="polite"
                aria-label={t({ de: 'Eingegebene Telefonnummer', en: 'Entered phone number' })}
                className="h-14 sm:h-16 w-full border-b-2 border-p-primary/15 flex items-center justify-center text-3xl sm:text-4xl tracking-[0.2em] font-serif text-p-primary mb-6 sm:mb-8 font-mono tabular-nums"
            >
                {phone}
                <span className="animate-pulse text-p-accent" aria-hidden="true">|</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mb-6 sm:mb-8">
                {'123456789'.split('').map((k) => (
                    <button
                        type="button"
                        key={k}
                        onClick={() => handleKeyClick(k)}
                        className="h-14 w-14 sm:h-16 sm:w-16 mx-auto rounded-full border border-p-primary/15 bg-p-surface/60 text-xl sm:text-2xl font-light text-p-primary hover:bg-p-primary hover:text-white hover:border-transparent transition-all duration-200 active:scale-95 flex items-center justify-center select-none shadow-xs"
                    >
                        {k}
                    </button>
                ))}
                <div />
                <button
                    type="button"
                    onClick={() => handleKeyClick('0')}
                    className="h-14 w-14 sm:h-16 sm:w-16 mx-auto rounded-full border border-p-primary/15 bg-p-surface/60 text-xl sm:text-2xl font-light text-p-primary hover:bg-p-primary hover:text-white hover:border-transparent transition-all duration-200 active:scale-95 flex items-center justify-center select-none shadow-xs"
                >
                    0
                </button>
                <button
                    type="button"
                    onClick={() => handleKeyClick('del')}
                    className="h-14 w-14 sm:h-16 sm:w-16 mx-auto rounded-full text-lg sm:text-xl font-medium text-p-warning/80 hover:text-p-warning hover:bg-p-warning/10 transition-all duration-200 flex items-center justify-center select-none active:scale-95"
                    aria-label={t({ de: 'Letzte Ziffer löschen', en: 'Delete last digit' })}
                >
                    &larr;
                </button>
            </div>

            <div className="flex gap-2.5">
                <Button variant="secondary" onClick={onBack} className="px-4 py-3.5">
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="visually-hidden">{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button disabled={phone.length < 4} onClick={() => onNext(phone)} variant="primary" className="flex-1 text-base py-3.5 shadow-card">
                    {t({ de: 'Weiter', en: 'Continue' })}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const RegistrationScreen: React.FC<{ onNext: (name: string) => void; onBack: () => void }> = ({ onNext, onBack }) => {
    const { t } = useLanguage();
    const [name, setName] = useState('');
    const nameInputId = useId();

    return (
        <div className="text-center w-full max-w-sm animate-fade-in">
            <h1 tabIndex={-1} className="text-2xl font-serif text-p-primary mb-2 focus:outline-none">
                {t({ de: 'Neu bei uns?', en: 'First time with us?' })}
            </h1>
            <p className="text-p-text/70 mb-8 font-light text-sm">
                {t({
                    de: 'Wir konnten Ihre Nummer nicht finden. Bitte geben Sie Ihren Namen ein.',
                    en: "We couldn't find your number. Please enter your name to register.",
                })}
            </p>

            <div className="mb-10 text-left">
                <label htmlFor={nameInputId} className="visually-hidden">
                    {t({ de: 'Ihr Vor- und Nachname', en: 'First and Last Name' })}
                </label>
                <input
                    id={nameInputId}
                    name="name"
                    type="text"
                    autoFocus
                    autoComplete="name"
                    enterKeyHint="done"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ de: 'Ihr Vor- und Nachname', en: 'First and Last Name' })}
                    className="w-full h-16 bg-white border-b-2 border-p-primary/20 text-center text-2xl font-serif text-p-primary focus:border-p-accent placeholder:text-p-text/25"
                />
            </div>

            <div className="flex gap-2.5">
                <Button variant="secondary" onClick={onBack} className="px-4">
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="visually-hidden">{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button disabled={name.length < 2} onClick={() => onNext(name)} variant="primary" className="flex-1 text-base py-4 shadow-card">
                    {t({ de: 'Registrieren & Weiter', en: 'Register & Continue' })}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const ConfirmationScreen: React.FC<{ title: string; subtitle: string; onNext: () => void; onBack: () => void; buttonText: string }> = ({
    title,
    subtitle,
    onNext,
    onBack,
    buttonText,
}) => {
    const { t } = useLanguage();
    return (
        <div className="text-center max-w-lg animate-fade-in">
            <h1 tabIndex={-1} className="text-3xl md:text-4xl font-serif text-p-primary mb-5 focus:outline-none">{title}</h1>
            <p className="text-p-text/75 mb-10 text-base sm:text-lg font-light leading-relaxed">{subtitle}</p>
            <div className="flex items-center justify-center gap-3">
                <Button variant="secondary" onClick={onBack}>
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span>{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button onClick={onNext} variant="primary" size="lg" className="px-10 shadow-elevated">
                    {buttonText}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const ConsentScreen: React.FC<{ onNext: () => void; onBack: () => void }> = ({ onNext, onBack }) => {
    const { t } = useLanguage();
    const [consents, setConsents] = useState({
        dataPrivacy: false,
        medicalData: false,
    });
    const privacyId = useId();
    const medicalId = useId();

    const allChecked = consents.dataPrivacy && consents.medicalData;

    return (
        <div className="text-center max-w-lg animate-fade-in w-full">
            <h1 tabIndex={-1} className="text-3xl font-serif text-p-primary mb-2 focus:outline-none">
                {t({ de: 'Datenschutz & Einwilligung', en: 'Privacy & Consent' })}
            </h1>
            <p className="text-p-text/75 mb-8 font-light text-sm">
                {t({ de: 'Bitte bestätigen Sie die rechtlichen Grundlagen für Ihre Behandlung.', en: 'Please confirm the legal frameworks for your treatment.' })}
            </p>

            <div className="space-y-4 mb-10 text-left">
                <label
                    htmlFor={privacyId}
                    className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                        consents.dataPrivacy
                            ? 'border-p-primary/40 bg-p-surface shadow-xs'
                            : 'border-p-stone/70 hover:border-p-primary/30 hover:bg-p-surface/60'
                    }`}
                >
                    <input
                        id={privacyId}
                        type="checkbox"
                        checked={consents.dataPrivacy}
                        onChange={() => setConsents((prev) => ({ ...prev, dataPrivacy: !prev.dataPrivacy }))}
                        className="mt-1 w-5 h-5 text-p-primary border-p-stone rounded"
                    />
                    <div className="text-sm text-p-primary">
                        <span className="font-bold block mb-1">
                            {t({ de: 'Datenschutzerklärung (DSGVO)', en: 'Privacy Policy (GDPR)' })}
                        </span>
                        <span className="text-p-text/75 font-light text-xs sm:text-sm">
                            {t({
                                de: 'Ich stimme der Verarbeitung meiner personenbezogenen Daten gemäß der Datenschutzerklärung zu.',
                                en: 'I agree to the processing of my personal data in accordance with the privacy policy.',
                            })}
                        </span>
                    </div>
                </label>

                <label
                    htmlFor={medicalId}
                    className={`flex items-start gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                        consents.medicalData
                            ? 'border-p-primary/40 bg-p-surface shadow-xs'
                            : 'border-p-stone/70 hover:border-p-primary/30 hover:bg-p-surface/60'
                    }`}
                >
                    <input
                        id={medicalId}
                        type="checkbox"
                        checked={consents.medicalData}
                        onChange={() => setConsents((prev) => ({ ...prev, medicalData: !prev.medicalData }))}
                        className="mt-1 w-5 h-5 text-p-primary border-p-stone rounded"
                    />
                    <div className="text-sm text-p-primary">
                        <span className="font-bold block mb-1">
                            {t({ de: 'Gesundheitsdaten & Schweigepflicht', en: 'Health Data & Confidentiality' })}
                        </span>
                        <span className="text-p-text/75 font-light text-xs sm:text-sm">
                            {t({
                                de: 'Ich willige ein, dass gesundheitsbezogene Daten für meine Behandlung dokumentiert werden.',
                                en: 'I consent to the recording of health-related data for my podiatric treatment.',
                            })}
                        </span>
                    </div>
                </label>
            </div>

            <div className="flex gap-2.5">
                <Button variant="secondary" onClick={onBack} className="px-4">
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="visually-hidden">{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button disabled={!allChecked} onClick={onNext} variant="primary" size="lg" className="flex-1 shadow-card">
                    {t({ de: 'Zur Unterschrift', en: 'Proceed to Signature' })}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const SignatureScreen: React.FC<{
    clientName: string;
    onNext: (signatureDataUrl: string) => void;
    onBack: () => void;
    isProcessing?: boolean;
}> = ({ clientName, onNext, onBack, isProcessing }) => {
    const { t, language } = useLanguage();
    const isEnglish = language === 'en';
    const [signed, setSigned] = useState(false);
    const sigPad = useRef<SignatureCanvas>(null);
    const currentDate = new Date().toLocaleDateString(isEnglish ? 'en-US' : 'de-DE', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });

    const handleClear = () => {
        sigPad.current?.clear();
        setSigned(false);
    };

    const handleConfirm = () => {
        if (!sigPad.current || sigPad.current.isEmpty()) return;
        const dataUrl = sigPad.current.getTrimmedCanvas().toDataURL('image/png');
        onNext(dataUrl);
    };

    return (
        <div className="text-center max-w-lg animate-fade-in w-full">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-p-accent/15 text-p-primary text-xs font-semibold uppercase tracking-wider mb-3">
                <ShieldCheckIcon className="w-4 h-4 text-p-accent" aria-hidden="true" />
                <span>{t({ de: 'Rechtsgültige Bestätigung', en: 'Legally Binding Confirmation' })}</span>
            </div>

            <h1 tabIndex={-1} className="text-3xl font-serif text-p-primary mb-2 focus:outline-none">
                {t({ de: 'Digitale Einwilligung', en: 'Digital Consent' })}
            </h1>
            <p className="text-p-text/75 mb-6 font-light text-sm">
                {t({
                    de: 'Bitte bestätigen Sie die DSGVO- und Behandlungsvereinbarung mit Ihrer Unterschrift.',
                    en: 'Please confirm the GDPR and treatment agreement with your digital signature.',
                })}
            </p>

            {/* Document summary preview box */}
            <div className="bg-p-surface border border-p-stone/70 rounded-xl p-4 mb-5 text-left text-xs space-y-2 shadow-xs">
                <div className="flex items-center justify-between text-p-primary font-semibold border-b border-p-stone/60 pb-1.5">
                    <span className="font-serif">
                        {t({ de: 'Einwilligung & Behandlungsvertrag', en: 'Consent & Treatment Agreement' })}
                    </span>
                    <span className="font-mono text-[10px] text-p-text/65">DSGVO / GDPR Art. 7 & 9</span>
                </div>
                <p className="text-p-text/85 text-[11px] leading-relaxed">
                    {t({
                        de: `Hiermit willige ich (${clientName}) in die Verarbeitung meiner personenbezogenen Daten sowie gesundheitlicher Angaben zum Zweck der fachgerechten Behandlung und Dokumentation ein.`,
                        en: `I hereby (${clientName}) consent to the processing of my personal and health-related data for professional podiatric treatment and clinical documentation.`,
                    })}
                </p>
                <div className="flex items-center justify-between pt-1 border-t border-p-stone/40 text-[10px] text-p-text/65 font-mono">
                    <span>{t({ de: 'Unterzeichner/in', en: 'Signer' })}: <strong>{clientName}</strong></span>
                    <span>{t({ de: 'Datum', en: 'Date' })}: <strong>{currentDate}</strong></span>
                </div>
            </div>

            {/* Signature Canvas Box */}
            <div className="relative w-full h-44 sm:h-52 rounded-2xl border-2 mb-4 bg-white border-p-primary/20 overflow-hidden shadow-inner focus-within:border-p-primary transition-all">
                <SignatureCanvas
                    ref={sigPad}
                    penColor="#1F2A37"
                    minWidth={1.5}
                    maxWidth={3.2}
                    velocityFilterWeight={0.7}
                    canvasProps={{
                        className: 'w-full h-full cursor-crosshair touch-none select-none',
                    }}
                    onEnd={() => setSigned(true)}
                />

                {!signed ? (
                    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center text-p-text/45 p-2">
                        <PencilIcon className="w-6 h-6 sm:w-7 sm:h-7 mb-1.5 opacity-50 text-p-accent" aria-hidden="true" />
                        <span className="text-[11px] sm:text-xs uppercase tracking-widest font-medium text-center">
                            {t({ de: 'Hier mit Finger oder Stift unterschreiben', en: 'Sign here with finger or stylus' })}
                        </span>
                        <div className="absolute bottom-4 left-6 right-6 sm:left-10 sm:right-10 flex items-center gap-2 border-b border-dashed border-p-stone text-p-text/40 pb-0.5">
                            <span className="text-xs font-bold text-p-primary/35">✕</span>
                            <span className="text-[9px] sm:text-[10px]">
                                {t({ de: 'Unterschrift des Kunden / der Kundin', en: 'Client Signature' })}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="absolute top-2.5 right-2.5 pointer-events-none flex items-center gap-1.5 bg-p-success/10 text-p-success border border-p-success/20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        <CheckCircleIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        {t({ de: 'Unterschrift erfasst', en: 'Signature Captured' })}
                    </div>
                )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between text-[10px] text-p-text/60 font-mono mb-6 px-1 gap-1">
                <span className="flex items-center gap-1">
                    <LockClosedIcon className="w-3 h-3 text-p-success" aria-hidden="true" />
                    {t({ de: 'eIDAS konform • 256-bit SSL', en: 'eIDAS compliant • 256-bit SSL' })}
                </span>
                <span>{t({ de: 'Zeitstempel revisionssicher', en: 'Audit-proof timestamp' })}</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <Button variant="secondary" onClick={onBack} disabled={isProcessing} className="sm:w-auto px-4">
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="sm:hidden">{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button
                    disabled={!signed || isProcessing}
                    onClick={handleClear}
                    variant="subtle"
                    className="w-full sm:w-1/3"
                >
                    {t({ de: 'Löschen', en: 'Clear' })}
                </Button>
                <Button
                    disabled={!signed || isProcessing}
                    onClick={handleConfirm}
                    variant="primary"
                    className="w-full sm:flex-1 shadow-card"
                >
                    {isProcessing
                        ? t({ de: 'Wird verarbeitet...', en: 'Processing...' })
                        : t({ de: 'Einwilligung bestätigen', en: 'Confirm Consent' })}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const HealthInputScreen: React.FC<{ onNext: (details: string) => void; onBack: () => void }> = ({ onNext, onBack }) => {
    const { t } = useLanguage();
    const [details, setDetails] = useState('');
    const textareaId = useId();

    return (
        <div className="text-center max-w-lg animate-fade-in w-full">
            <h1 tabIndex={-1} className="text-3xl font-serif text-p-primary mb-2 focus:outline-none">
                {t({ de: 'Änderungen erfassen', en: 'Record Health Updates' })}
            </h1>
            <p className="text-p-text/75 mb-6 font-light text-sm">
                {t({
                    de: 'Bitte beschreiben Sie kurz die gesundheitlichen Änderungen.',
                    en: 'Please briefly describe any health changes or new medications.',
                })}
            </p>

            <div className="mb-8 text-left">
                <label htmlFor={textareaId} className="visually-hidden">
                    {t({ de: 'Gesundheitliche Änderungen beschreiben', en: 'Describe health changes' })}
                </label>
                <textarea
                    id={textareaId}
                    autoFocus
                    className="w-full h-40 bg-white border border-p-stone rounded-2xl p-5 text-base sm:text-lg text-p-primary outline-none resize-y shadow-inner"
                    placeholder={t({
                        de: 'z.B. Neue Medikamente, Schwangerschaft, OP...',
                        en: 'e.g. New medications, blood thinners, surgery, pregnancy...',
                    })}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                />
            </div>

            <div className="flex gap-2.5">
                <Button variant="secondary" onClick={onBack} className="px-4">
                    <ArrowLeftIcon className="w-4 h-4" aria-hidden="true" />
                    <span className="visually-hidden">{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
                <Button disabled={details.length < 3} onClick={() => onNext(details)} variant="primary" size="lg" className="flex-1 shadow-card">
                    {t({ de: 'Speichern & Weiter', en: 'Save & Continue' })}
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const HealthQuestionScreen: React.FC<{ onNext: () => void; onYes: () => void; onBack: () => void }> = ({
    onNext,
    onYes,
    onBack,
}) => {
    const { t } = useLanguage();
    return (
        <div className="text-center max-w-lg animate-fade-in">
            <h1 tabIndex={-1} className="text-3xl font-serif text-p-primary mb-5 focus:outline-none">
                {t({ de: 'Gesundheits-Update', en: 'Health Update' })}
            </h1>
            <p className="text-p-text/75 mb-10 text-base sm:text-lg font-light leading-relaxed">
                {t({
                    de: 'Haben sich seit Ihrem letzten Besuch relevante gesundheitliche Änderungen ergeben (z.B. neue Medikamente, Allergien, Operationen)?',
                    en: 'Have there been any relevant health changes since your last visit (e.g., new medications, blood thinners, surgeries)?',
                })}
            </p>
            <div className="flex flex-col gap-3.5">
                <Button onClick={onNext} variant="secondary" size="lg" className="w-full">
                    {t({ de: 'Nein, keine Änderungen', en: 'No, no changes' })}
                </Button>
                <Button onClick={onYes} variant="primary" size="lg" className="w-full">
                    {t({ de: 'Ja, es gibt Änderungen', en: 'Yes, there are updates' })}
                </Button>
                <Button onClick={onBack} variant="ghost" size="sm" className="mt-2 self-center">
                    <ArrowLeftIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t({ de: 'Zurück', en: 'Back' })}</span>
                </Button>
            </div>
            <FooterSecurity />
        </div>
    );
};

const ArrivalScreen: React.FC = () => {
    const { t } = useLanguage();
    return (
        <div className="text-center max-w-lg animate-fade-in" role="status" aria-live="polite">
            <div className="inline-block p-6 rounded-full bg-p-success/10 text-p-success mb-8">
                <CheckCircleIcon className="w-20 h-20" aria-hidden="true" />
            </div>
            <h1 tabIndex={-1} className="text-4xl font-serif text-p-primary mb-6 focus:outline-none">
                {t({ de: 'Vielen Dank', en: 'Thank You' })}
            </h1>
            <p className="text-p-text/75 text-lg font-light leading-relaxed">
                {t({
                    de: 'Sie sind erfolgreich angemeldet.',
                    en: 'You are checked in successfully.',
                })}{' '}
                <br />
                {t({
                    de: 'Bitte nehmen Sie kurz Platz.',
                    en: 'Please take a seat in the waiting area.',
                })}{' '}
                <br />
                {t({
                    de: 'Ihr/e Behandler/in ist informiert.',
                    en: 'Your practitioner has been notified.',
                })}
            </p>
            <FooterSecurity />
        </div>
    );
};

type Step = 'welcome' | 'phone' | 'registration' | 'recognition' | 'consent' | 'signature' | 'health' | 'healthInput' | 'arrival';

const STEP_STAGE_INDEX: Record<Step, number> = {
    welcome: 0,
    phone: 1,
    registration: 1,
    recognition: 1,
    health: 2,
    healthInput: 2,
    consent: 3,
    signature: 4,
    arrival: 5,
};

const TabletCheckinFlow: React.FC<{ setView: (view: View) => void; onCompleteCheckin: (client: Partial<Client>) => void }> = ({
    setView,
    onCompleteCheckin,
}) => {
    const { t } = useLanguage();
    const [step, setStep] = useState<Step>('welcome');
    const [clientData, setClientData] = useState<{ phone: string; name: string; notes: string[] }>({
        phone: '',
        name: 'Anna Schmidt',
        notes: [],
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (step === 'arrival') {
            const timer = setTimeout(() => {
                setStep('welcome');
                setClientData({ phone: '', name: 'Anna Schmidt', notes: [] });
            }, 6000);
            return () => clearTimeout(timer);
        }
    }, [step]);

    // Move focus to step heading when transitioning steps
    useEffect(() => {
        if (step !== 'welcome') {
            const heading = cardRef.current?.querySelector('h1');
            heading?.focus({ preventScroll: true });
        }
    }, [step]);

    const handlePhoneNext = (phone: string) => {
        setClientData((prev) => ({ ...prev, phone }));
        if (phone.endsWith('0000')) {
            setStep('registration');
        } else {
            setStep('recognition');
        }
    };

    const handleRegistrationNext = (name: string) => {
        setClientData((prev) => ({ ...prev, name }));
        setStep('recognition');
    };

    const handleHealthInputNext = (details: string) => {
        setClientData((prev) => ({
            ...prev,
            notes: [...prev.notes, t({ de: `Gesundheits-Update: ${details}`, en: `Health update: ${details}` })],
        }));
        setStep('consent');
    };

    const handleSignatureNext = async (signatureDataUrl: string) => {
        setIsProcessing(true);
        const timestamp = new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        try {
            const medicalFlags = await analyzeHealthNotes(clientData.notes);

            onCompleteCheckin({
                name: clientData.name,
                phone: clientData.phone,
                notes: clientData.notes,
                medicalFlags,
                signature: signatureDataUrl,
                signatureTimestamp: timestamp,
                consentGiven: true,
            });
            setStep('arrival');
        } catch (error) {
            console.error('Error during check-in processing:', error);
            onCompleteCheckin({
                name: clientData.name,
                phone: clientData.phone,
                notes: clientData.notes,
                medicalFlags: [],
                signature: signatureDataUrl,
                signatureTimestamp: timestamp,
                consentGiven: true,
            });
            setStep('arrival');
        } finally {
            setIsProcessing(false);
        }
    };

    const stage = STEP_STAGE_INDEX[step];
    const progressSteps = [
        { id: 1, label: t({ de: 'Anmeldung', en: 'Identify' }) },
        { id: 2, label: t({ de: 'Gesundheit', en: 'Health' }) },
        { id: 3, label: t({ de: 'DSGVO', en: 'GDPR' }) },
        { id: 4, label: t({ de: 'Signatur', en: 'Sign' }) },
    ];

    const renderStep = () => {
        switch (step) {
            case 'welcome':
                return <WelcomeScreen onNext={() => setStep('phone')} />;
            case 'phone':
                return <PhoneInputScreen onNext={handlePhoneNext} onBack={() => setStep('welcome')} />;
            case 'registration':
                return <RegistrationScreen onNext={handleRegistrationNext} onBack={() => setStep('phone')} />;
            case 'recognition':
                return (
                    <ConfirmationScreen
                        title={t({
                            de: `Willkommen, ${clientData.name.split(' ')[0]}.`,
                            en: `Welcome, ${clientData.name.split(' ')[0]}.`,
                        })}
                        subtitle={t({
                            de: 'Wir haben Ihren Termin für 09:00 Uhr vorbereitet.',
                            en: 'We have prepared your appointment for 09:00 AM.',
                        })}
                        onBack={() => setStep('phone')}
                        onNext={() => setStep('health')}
                        buttonText={t({ de: 'Check-in fortsetzen', en: 'Continue Check-in' })}
                    />
                );
            case 'health':
                return (
                    <HealthQuestionScreen
                        onNext={() => setStep('consent')}
                        onYes={() => setStep('healthInput')}
                        onBack={() => setStep('recognition')}
                    />
                );
            case 'healthInput':
                return <HealthInputScreen onNext={handleHealthInputNext} onBack={() => setStep('health')} />;
            case 'consent':
                return <ConsentScreen onNext={() => setStep('signature')} onBack={() => setStep('health')} />;
            case 'signature':
                return (
                    <SignatureScreen
                        clientName={clientData.name}
                        onNext={handleSignatureNext}
                        onBack={() => setStep('consent')}
                        isProcessing={isProcessing}
                    />
                );
            case 'arrival':
                return <ArrivalScreen />;
            default:
                return null;
        }
    };

    return (
        <div className="fixed inset-0 bg-p-background bg-editorial-grid overflow-y-auto">
            <div className="min-h-[100dvh] flex flex-col items-center justify-center p-3 sm:p-6 md:p-8 relative">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-p-primary via-p-accent to-p-primary opacity-40" />

                <header className="w-full max-w-4xl flex items-center justify-between gap-3 mb-3 sm:mb-4 px-1 z-20">
                    <button
                        type="button"
                        onClick={() => setView('roleSelector')}
                        className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-p-text/75 hover:text-p-primary transition px-3 py-2 rounded-xl hover:bg-white/75 min-h-[40px]"
                    >
                        <ArrowLeftIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t({ de: 'Demo beenden', en: 'Exit Demo' })}</span>
                    </button>

                    <LanguageToggle variant="compact" />
                </header>

                <main id="main-content" className="w-full max-w-4xl flex flex-col items-center">
                    {stage >= 1 && stage <= 4 && (
                        <nav aria-label={t({ de: 'Check-in Fortschritt', en: 'Check-in progress' })} className="w-full max-w-xl mb-4 sm:mb-5 px-2">
                            <ol className="grid grid-cols-4 gap-2">
                                {progressSteps.map((s) => {
                                    const isDone = stage > s.id;
                                    const isCurrent = stage === s.id;
                                    return (
                                        <li
                                            key={s.id}
                                            aria-current={isCurrent ? 'step' : undefined}
                                            className="flex flex-col items-center gap-1.5"
                                        >
                                            <div
                                                className={`h-1.5 w-full rounded-full transition-colors ${
                                                    isDone
                                                        ? 'bg-p-success'
                                                        : isCurrent
                                                        ? 'bg-p-accent'
                                                        : 'bg-p-stone'
                                                }`}
                                            />
                                            <span
                                                className={`text-[10px] uppercase tracking-wider font-semibold ${
                                                    isCurrent
                                                        ? 'text-p-primary'
                                                        : isDone
                                                        ? 'text-p-success'
                                                        : 'text-p-text/50'
                                                }`}
                                            >
                                                {s.label}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ol>
                        </nav>
                    )}

                    <div
                        ref={cardRef}
                        className="w-full flex items-center justify-center min-h-0 sm:min-h-[540px] bg-white/95 backdrop-blur-md rounded-3xl shadow-elevated border border-p-stone/80 p-5 sm:p-10 my-2"
                    >
                        {renderStep()}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default TabletCheckinFlow;
