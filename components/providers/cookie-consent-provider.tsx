'use client';

// components/providers/cookie-consent-provider.tsx
// GDPR-compliant cookie consent context provider

import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react';

const COOKIE_CONSENT_KEY = 'ntf_cookie_consent';

export interface CookiePreferences {
    essential: boolean;  // Always true, required
    analytics: boolean;  // Vercel Analytics, Google Analytics, etc.
    marketing: boolean;  // Meta Pixel, Google Ads, etc.
}

export type ConsentStatus = 'pending' | 'accepted' | 'rejected' | 'custom';

interface ConsentData {
    status: ConsentStatus;
    preferences: CookiePreferences;
    timestamp: string;
    version: string;
}

interface CookieConsentContextType {
    /** Current consent status - null means not yet determined */
    consentGiven: boolean | null;
    /** Whether analytics cookies are allowed */
    analyticsAllowed: boolean;
    /** Whether marketing cookies are allowed */
    marketingAllowed: boolean;
    /** Full preferences object */
    preferences: CookiePreferences;
    /** Consent status ('pending', 'accepted', 'rejected', 'custom') */
    status: ConsentStatus;
    /** Whether the consent banner should be shown */
    showBanner: boolean;
    /** Accept all cookies */
    acceptAll: () => void;
    /** Reject optional cookies (keep only essential) */
    rejectOptional: () => void;
    /** Save custom preferences */
    savePreferences: (prefs: CookiePreferences) => void;
    /** Reset consent (show banner again) */
    resetConsent: () => void;
}

const defaultPreferences: CookiePreferences = {
    essential: true,
    analytics: false,
    marketing: false,
};

const CookieConsentContext = createContext<CookieConsentContextType | null>(null);

export function CookieConsentProvider({ children }: Readonly<{ children: ReactNode }>) {
    const [status, setStatus] = useState<ConsentStatus>('pending');
    const [preferences, setPreferences] = useState<CookiePreferences>(defaultPreferences);
    const [showBanner, setShowBanner] = useState(true);

    // Load consent from localStorage on mount
    useEffect(() => {
        const restore = () => {
            try {
                const raw = globalThis.localStorage?.getItem(COOKIE_CONSENT_KEY);
                const data = raw ? JSON.parse(raw) as ConsentData : null;
                const valid = data && ['accepted', 'rejected', 'custom'].includes(data.status)
                    && typeof data.preferences?.analytics === 'boolean'
                    && typeof data.preferences?.marketing === 'boolean';
                setStatus(valid ? data.status : 'pending');
                setPreferences(valid ? { ...data.preferences, essential: true } : defaultPreferences);
                setShowBanner(!valid);
            } catch {
                setStatus('pending');
                setPreferences(defaultPreferences);
                setShowBanner(true);
            }
        };
        restore();
        globalThis.addEventListener('cookie-consent-changed', restore);
        globalThis.addEventListener('storage', restore);
        return () => {
            globalThis.removeEventListener('cookie-consent-changed', restore);
            globalThis.removeEventListener('storage', restore);
        };
    }, []);

    const saveConsent = useCallback((newStatus: ConsentStatus, prefs: CookiePreferences) => {
        const data: ConsentData = {
            status: newStatus,
            preferences: prefs,
            timestamp: new Date().toISOString(),
            version: '1.0',
        };

        globalThis.localStorage?.setItem(COOKIE_CONSENT_KEY, JSON.stringify(data));
        setStatus(newStatus);
        setPreferences(prefs);
        setShowBanner(false);

        // Dispatch event for other components to react
        globalThis.dispatchEvent?.(new CustomEvent('cookie-consent-changed', { detail: data }));
    }, []);

    const acceptAll = useCallback(() => {
        saveConsent('accepted', { essential: true, analytics: true, marketing: true });
    }, [saveConsent]);

    const rejectOptional = useCallback(() => {
        saveConsent('rejected', { essential: true, analytics: false, marketing: false });
    }, [saveConsent]);

    const savePreferences = useCallback((prefs: CookiePreferences) => {
        saveConsent('custom', { ...prefs, essential: true }); // Essential always true
    }, [saveConsent]);

    const resetConsent = useCallback(() => {
        globalThis.localStorage?.removeItem(COOKIE_CONSENT_KEY);
        setStatus('pending');
        setPreferences(defaultPreferences);
        setShowBanner(true);
    }, []);

    const contextValue: CookieConsentContextType = useMemo(() => ({
        consentGiven: status === 'pending' ? null : status !== 'rejected',
        analyticsAllowed: preferences.analytics,
        marketingAllowed: preferences.marketing,
        preferences,
        status,
        showBanner,
        acceptAll,
        rejectOptional,
        savePreferences,
        resetConsent,
    }), [status, preferences, showBanner, acceptAll, rejectOptional, savePreferences, resetConsent]);

    return (
        <CookieConsentContext.Provider value={contextValue}>
            {children}
        </CookieConsentContext.Provider>
    );
}

/**
 * Hook to access cookie consent state
 * @throws Error if used outside CookieConsentProvider
 */
export function useCookieConsent(): CookieConsentContextType {
    const context = useContext(CookieConsentContext);

    if (!context) {
        throw new Error('useCookieConsent must be used within a CookieConsentProvider');
    }

    return context;
}

/**
 * Hook for conditional rendering based on consent
 * Safe to use outside provider (returns false if no provider)
 */
export function useConsentCheck(type: 'analytics' | 'marketing'): boolean {
    const context = useContext(CookieConsentContext);

    if (!context) {
        return false; // No consent = no tracking
    }

    return type === 'analytics' ? context.analyticsAllowed : context.marketingAllowed;
}
