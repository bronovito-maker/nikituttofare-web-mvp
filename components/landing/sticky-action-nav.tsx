'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';

export function StickyActionNav() {
    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-[#fffdf8]/97 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(15,23,42,0.12)] backdrop-blur sm:hidden">
            <div className="pointer-events-auto mx-auto grid max-w-sm grid-cols-[1.35fr_1fr] gap-3">
                <Button
                    asChild
                    className="h-16 rounded-xl bg-blue-700 px-0 text-white shadow-lg active:scale-95 hover:bg-blue-800"
                >
                    <a href={GENERAL_PHONE_LINK} className="flex items-center justify-center gap-2">
                        <Phone className="h-6 w-6" />
                        <span className="text-base font-black">Chiama Niki</span>
                    </a>
                </Button>

                <Button
                    asChild
                    className="h-16 rounded-xl bg-[#25D366] px-0 text-slate-950 shadow-lg active:scale-95 hover:bg-[#20bd5c]"
                >
                    <a href={`${WHATSAPP_LINK}?text=Ciao%20Niki%2C%20avrei%20bisogno%20di%20un%20lavoro%20a%20%5BCOMUNE%5D.%20Si%20tratta%20di%3A%20%5BBREVE%20DESCRIZIONE%5D.%20Ti%20invio%20alcune%20foto.`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <MessageCircle className="h-6 w-6" />
                        <span className="text-base font-black">WhatsApp</span>
                    </a>
                </Button>
            </div>
        </div>
    );
}
