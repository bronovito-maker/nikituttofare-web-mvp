'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCookieConsent } from '@/components/providers/cookie-consent-provider';
import { GENERAL_PHONE, GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';

export function SiteFooter({ branded = false }: Readonly<{ branded?: boolean }>) {
    const { resetConsent } = useCookieConsent();
    return (
        <footer className={`site-footer py-12 lg:py-16 border-t border-border text-center ${branded ? 'bg-background' : 'bg-card mb-20 sm:mb-0'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
                {branded && <Image src="/brand/ntf-logo.png" alt="NIKI TUTTOFARE" width={144} height={144} className="mx-auto" />}
                <div className="space-y-2">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.1em]">Contatto diretto</p>
                    <a
                        href={GENERAL_PHONE_LINK}
                        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-bold text-xl transition-colors"
                    >
                        Chiama Niki: +39 {GENERAL_PHONE}
                    </a>
                    <p className="mx-auto max-w-xl text-sm text-muted-foreground">
                        Se non riesco a rispondere mentre sono impegnato, ti richiamo appena possibile.
                    </p>
                </div>

                <div className="pt-8 border-t border-border flex flex-wrap justify-center gap-4 sm:gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
                    <Link href="/#services" className="hover:text-foreground transition-colors">Servizi</Link>
                    <Link href="/#works" className="hover:text-foreground transition-colors">Lavori realizzati</Link>
                    {branded && <Link href="/#recensioni" className="hover:text-foreground transition-colors">Recensioni</Link>}
                    <Link href="/#about" className="hover:text-foreground transition-colors">Chi sono</Link>
                    <Link href="/#contact" className="hover:text-foreground transition-colors">Contatti</Link>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-bold text-emerald-700 hover:text-emerald-800">WhatsApp</a>
                    <button type="button" onClick={resetConsent} className="hover:text-foreground transition-colors">Preferenze cookie</button>
                    <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
                    <Link href="/admin-access" className="text-xs text-muted-foreground/70 hover:text-foreground transition-colors" aria-label="Accedi all'area riservata">Accedi</Link>
                </div>

                <div className="pt-8 border-t border-border text-muted-foreground text-sm space-y-2">
                    <p>© 2026 NikiTuttoFare</p>
                    <p className="text-xs">
                        Rimini · Riccione · Coriano · Santarcangelo di Romagna · Misano Adriatico · Cattolica e località vicine
                    </p>
                </div>
            </div>
        </footer>
    );
}
