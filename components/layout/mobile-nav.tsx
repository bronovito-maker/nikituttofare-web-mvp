'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { m, AnimatePresence } from 'framer-motion';
import { Menu, Home, Info, MessageCircle, HardHat, FolderKanban, Phone, X } from 'lucide-react';
import { PublicBrandLogo } from '@/components/layout/public-brand-logo';
import { Button } from '@/components/ui/button';
import { GENERAL_PHONE, GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';

export function MobileNav({ branded = false }: Readonly<{ branded?: boolean }>) {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (!isOpen) return;
        const before = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const closeOnEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', closeOnEscape);
        return () => {
            document.body.style.overflow = before;
            document.removeEventListener('keydown', closeOnEscape);
        };
    }, [isOpen]);

    const baseMenuItems = [
        { href: '/', label: 'Home', icon: Home },
        { href: '/#services', label: 'Servizi', icon: HardHat },
        { href: '/#works', label: 'Lavori realizzati', icon: FolderKanban },
        { href: '/#about', label: 'Chi sono', icon: Info },
        { href: '/#contact', label: 'Contatti', icon: MessageCircle },
    ];

    return (
        <>
            <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(true)}
                className={`relative z-50 h-11 w-11 hover:bg-transparent ${branded ? 'text-white hover:text-white' : ''}`}
                aria-label="Apri menu"
                aria-expanded={isOpen}
                aria-controls="site-mobile-panel"
            >
                <Menu className="w-8 h-8" />
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop - z-[10000] to be above Header (z-9999) */}
                        <m.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-[10000] bg-black/60 backdrop-blur-sm"
                        />

                        {/* Drawer - z-[10001] to be above Backdrop */}
                        <m.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            id="site-mobile-panel"
                            className="site-mobile-menu fixed right-0 top-0 bottom-0 z-[10001] w-[85%] max-w-[320px] bg-background border-l border-border shadow-2xl flex flex-col h-[100dvh]"
                        >
                            <div className="flex items-center justify-between p-6 border-b border-border/50">
                                {branded ? <PublicBrandLogo /> : <span className="font-bold text-2xl text-foreground tracking-tight">Menu</span>}
                                <button type="button" onClick={() => setIsOpen(false)} aria-label="Chiudi menu" className="rounded-md p-2 text-foreground">
                                    <X className="size-6" aria-hidden="true" />
                                </button>
                            </div>

                            <nav className="flex-1 px-6 py-4 space-y-4 overflow-y-auto">
                                {baseMenuItems.map((item) => {
                                    const Icon = item.icon;
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => setIsOpen(false)}
                                            className="flex items-center gap-4 rounded-2xl px-4 py-4 text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground"
                                        >
                                            <Icon className="h-6 w-6 text-blue-700" />
                                            <span className="text-lg font-bold">{item.label}</span>
                                        </Link>
                                    );
                                })}
                            </nav>

                            <div className="p-6 mt-auto space-y-3">
                                <a href={GENERAL_PHONE_LINK} className={`flex h-14 items-center justify-center gap-2 rounded-xl text-lg font-black text-white ${branded ? 'site-outline' : 'bg-blue-700'}`}>
                                    <Phone className="h-5 w-5" />
                                    Chiama +39 {GENERAL_PHONE}
                                </a>
                                <a href={`${WHATSAPP_LINK}?text=Ciao%20Niki%2C%20avrei%20bisogno%20di%20un%20lavoro%20a%20%5BCOMUNE%5D.%20Si%20tratta%20di%3A%20%5BBREVE%20DESCRIZIONE%5D.%20Ti%20invio%20alcune%20foto.`} target="_blank" rel="noopener noreferrer" className={`flex h-14 items-center justify-center gap-2 rounded-xl text-lg font-black ${branded ? 'site-cta' : 'bg-[#25D366] text-slate-950'}`}>
                                    <MessageCircle className="h-5 w-5" />
                                    WhatsApp
                                </a>
                                <p className="text-xs text-center text-muted-foreground">
                                    © {new Date().getFullYear()} NikiTuttoFare
                                </p>
                            </div>
                        </m.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
