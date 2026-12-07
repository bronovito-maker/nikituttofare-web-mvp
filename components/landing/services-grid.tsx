'use client';

import { Blocks, Hammer, Paintbrush, Settings2, Grid2x2Check, Home } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { SEO_SERVICES } from '@/lib/seo-data';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
    cartongesso: Blocks,
    muratura: Hammer,
    piastrelle: Grid2x2Check,
    tinteggiatura: Paintbrush,
    tapparelle: Settings2,
    manutenzioni: Home,
};

export function ServicesGrid() {
    return (
        <section className="py-20 px-4 sm:px-6 bg-[var(--ntf-deep)]">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground">
                        Servizi per modificare e completare i tuoi ambienti
                    </h2>
                    <p className="text-lg text-muted-foreground font-light">
                        Mi occupo di interventi programmati per abitazioni, seconde case e piccoli locali,
                        con lavorazioni valutate in base a finiture, accessibilità e condizioni esistenti.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SEO_SERVICES.map((service) => {
                        const Icon = SERVICE_ICONS[service.slug] || Blocks;
                        return (
                            <div key={service.slug} className="group h-full">
                                <Card className="h-full p-8 border-border hover:bg-[var(--ntf-deep)] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col">
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="w-14 h-14 rounded-2xl site-icon flex items-center justify-center transition-colors duration-300">
                                            <Icon className="size-7" aria-hidden="true" />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold text-foreground mb-3 transition-colors">
                                        {service.name}
                                    </h3>

                                    <p className="text-muted-foreground leading-relaxed text-base flex-1">
                                        {service.examples}
                                    </p>
                                    {service.slug === 'cartongesso' && (
                                        <a
                                            href="#cartongesso-rimini-lavoro"
                                            className="mt-4 inline-flex self-start font-semibold text-white underline underline-offset-4"
                                        >
                                            Guarda il lavoro in cartongesso a Rimini
                                        </a>
                                    )}
                                </Card>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
