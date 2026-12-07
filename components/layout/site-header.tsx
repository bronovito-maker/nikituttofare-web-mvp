'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Phone } from 'lucide-react';
import { PublicBrandLogo } from '@/components/layout/public-brand-logo';
import { MobileNav } from '@/components/layout/mobile-nav';
import { GENERAL_PHONE, GENERAL_PHONE_LINK } from '@/lib/constants';

export function SiteHeader({ branded = false }: Readonly<{ branded?: boolean }>) {
    return (
        <header className="site-header sticky top-0 z-[9999] w-full border-b border-slate-200/80 bg-[#fffdf8]/95 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-5">
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <Link href="/" className="flex items-center gap-2 sm:gap-3">
                        {branded ? <PublicBrandLogo /> : <>
                        <div className="relative h-9 sm:h-11 w-9 sm:w-11 overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow flex-shrink-0">
                            <Image src="/logo_ntf.svg" alt="Logo NikiTuttoFare" fill className="object-cover" priority />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm sm:text-base lg:text-lg font-black tracking-tight text-foreground leading-none">
                                Niki<span className="text-blue-700 dark:text-blue-400">TuttoFare</span>
                            </span>
                            <span className="hidden sm:block text-xs text-muted-foreground font-medium">Cartongesso, muratura e finiture</span>
                        </div>
                        </>}
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <nav className="hidden lg:flex items-center gap-5">
                        <Link href="/#services" className="text-sm font-bold text-slate-600 hover:text-blue-700 dark:text-slate-300">Servizi</Link>
                        <Link href="/#works" className="text-sm font-bold text-slate-600 hover:text-blue-700 dark:text-slate-300">Lavori realizzati</Link>
                        <Link href="/#about" className="text-sm font-bold text-slate-600 hover:text-blue-700 dark:text-slate-300">Chi sono</Link>
                        <Link href="/#contact" className="text-sm font-bold text-slate-600 hover:text-blue-700 dark:text-slate-300">Contatti</Link>
                    </nav>

                    <a
                        href={GENERAL_PHONE_LINK}
                        className={`hidden items-center gap-3 rounded-xl px-4 py-2.5 text-white shadow-lg transition-colors md:flex ${branded ? 'site-outline' : 'bg-blue-700 hover:bg-blue-800'}`}
                    >
                        <Phone className="h-5 w-5" />
                        <span>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-blue-100">Chiama Niki</span>
                            <span className="block text-base font-black leading-tight">+39 {GENERAL_PHONE}</span>
                        </span>
                    </a>

                    <div className={branded ? 'lg:hidden' : 'md:hidden'}>
                        <MobileNav branded={branded} />
                    </div>
                </div>
            </div>
        </header>
    );
}
