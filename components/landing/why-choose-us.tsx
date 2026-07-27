'use client';

import { ShieldCheck, FileCheck, Home, Layers3, Star as StarIcon } from 'lucide-react';
import { BenefitsGrid, type BenefitItem } from '@/components/ui/benefits-grid';

const BENEFITS: readonly BenefitItem[] = [
    {
        icon: FileCheck,
        title: 'Un unico referente',
        description: 'Parli direttamente con la persona che eseguirà il lavoro, dal primo contatto alla consegna finale.',
        color: 'text-emerald-500',
        bgColor: 'bg-emerald-500/10',
    },
    {
        icon: ShieldCheck,
        title: 'Preventivo comprensibile',
        description: 'Lavorazioni, materiali e condizioni vengono chiariti prima di iniziare, per evitare sorprese durante il lavoro.',
        color: 'text-blue-500',
        bgColor: 'bg-blue-500/10',
    },
    {
        icon: Home,
        title: 'Cura degli ambienti',
        description: 'Proteggo pavimenti e arredi, organizzo il cantiere e lascio gli spazi ordinati al termine dell’intervento.',
        color: 'text-orange-500',
        bgColor: 'bg-orange-500/10',
    },
    {
        icon: Layers3,
        title: 'Soluzione completa',
        description: 'Quando possibile coordino muratura, cartongesso e finiture per completare lo stesso lavoro con meno passaggi.',
        color: 'text-slate-700',
        bgColor: 'bg-slate-500/10',
    },
];

export function WhyChooseUs() {
    return (
        <div className="relative">
            <BenefitsGrid
                items={BENEFITS}
                title={
                    <div className="flex flex-col items-center gap-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-full">
                            <StarIcon className="w-3 h-3 text-blue-600 fill-blue-600" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-700 dark:text-blue-400">Perché scegliere Niki</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
                            Perché scegliere NikiTuttoFare
                        </h2>
                    </div>
                }
                subtitle="Un lavoro organizzato con chiarezza, attenzione agli ambienti e un contatto diretto."
            />
        </div>
    );
}
