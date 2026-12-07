'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Blocks, Paintbrush, Grid2x2Check, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';

const RECENT_WORKS = [
    {
        id: "cartongesso-rimini-lavoro",
        location: "Rimini",
        title: "Ribassamento in cartongesso con faretti a Rimini",
        description: "Realizzazione e finitura di un ribassamento in cartongesso con predisposizione dei punti luce, rasatura, carteggiatura e tinteggiatura finale.",
        badge: "Cartongesso e finiture",
        icon: <Blocks className="w-5 h-5" />,
    },
    {
        id: "ripristino-pareti-riccione",
        location: "Riccione",
        title: "Ripristino pareti e finiture",
        description: "Chiusura di fori, ricostruzione delle superfici, preparazione con fissativo e tinteggiatura coordinata dell'ambiente per un risultato uniforme.",
        badge: "Muratura e tinteggiatura",
        icon: <Paintbrush className="w-5 h-5" />,
    },
    {
        id: "zoccolo-locale-tecnico-cattolica",
        location: "Cattolica",
        title: "Zoccolo piastrellato in locale tecnico",
        description: "Preparazione del supporto, posa delle piastrelle, fugatura e finitura dei raccordi per completare il locale in modo pulito e durevole.",
        badge: "Posa piastrelle",
        icon: <Grid2x2Check className="w-5 h-5" />,
    }
];

export function RecentWorks() {
    return (
        <section className="py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div className="space-y-2 text-center md:text-left">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
                            Ultimi lavori eseguiti a Rimini e dintorni
                        </h2>
                        <p className="text-muted-foreground text-lg">
                            Interventi di modifica, ripristino e finitura seguiti personalmente dall&apos;inizio alla consegna.
                        </p>
                    </div>
                    <div className="flex justify-center md:justify-end">
                        <Badge variant="outline" className="bg-card text-white border-border py-1.5 px-4 rounded-full font-bold text-sm">
                            Lavori recenti
                        </Badge>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {RECENT_WORKS.map((work) => (
                        <Card key={work.id} className="group relative bg-card border-border transition-all duration-300 hover:shadow-2xl rounded-3xl overflow-hidden p-6 flex flex-col">
                            <div className="flex items-start justify-between mb-6">
                                <div className="p-3 site-icon rounded-2xl group-hover:scale-110 transition-transform duration-500">
                                    {work.icon}
                                </div>
                                <Badge className="bg-card text-white border-none shadow-none font-bold tracking-tight uppercase text-[10px] flex items-center">
                                    <CheckCircle2 className="w-3 h-3 mr-1" />
                                    {work.badge}
                                </Badge>
                            </div>

                            <div>
                                <h3 id={work.id} className="scroll-mt-24 font-bold text-xl text-foreground mb-1">{work.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {work.description}
                                </p>
                            </div>

                            <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-between">
                                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                    NIKI TUTTOFARE • {work.location}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>
                <div className="mt-16 text-center">
                    <a
                        href={`${WHATSAPP_LINK}?text=Ciao%20Niki%2C%20ho%20un%20lavoro%20simile.%20Ti%20invio%20foto%20e%20misure.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-4 site-cta text-white rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105 active:scale-95 group"
                    >
                        Hai un lavoro simile? Invia foto e misure
                        <MessageCircle className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </section>
    );
}
