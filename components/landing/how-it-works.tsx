import { MessageSquare, Sparkles, Wrench, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function HowItWorks() {
    const steps = [
        {
            icon: MessageSquare,
            title: "Invia foto e informazioni",
            description: "Chiamami per spiegare il lavoro oppure invia su WhatsApp foto panoramiche e ravvicinate, indicando la zona.",
        },
        {
            icon: Sparkles,
            title: "Prima valutazione",
            description: "Verifico che l'intervento rientri nei servizi disponibili e raccolgo le informazioni utili per capire lavorazioni e fattibilità.",
        },
        {
            icon: Wrench,
            title: "Sopralluogo e preventivo",
            description: "Per i lavori che lo richiedono organizziamo un sopralluogo e definiamo materiali, tempi, costo e condizioni dell'intervento.",
        },
        {
            icon: CheckCircle,
            title: "Esecuzione programmata",
            description: "Concordiamo le date e porto a termine il lavoro con protezione degli ambienti, pulizia finale e finiture coordinate.",
        },
    ];

    return (
        <section className="py-16 sm:py-24 bg-card overflow-hidden">
            <div className="container max-w-6xl mx-auto px-4">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-center mb-16 tracking-tight text-foreground">
                    Come funziona
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {steps.map(step => {
                        const Icon = step.icon;
                        return (
                            <Card key={step.title}
                                className="h-full overflow-hidden rounded-3xl border-border bg-[var(--ntf-deep)]"
                            >

                                <CardHeader className="flex flex-col items-center pt-10 pb-6 relative z-10">
                                    <div className="site-icon mb-6 flex size-16 items-center justify-center rounded-full">
                                        <Icon className="w-9 h-9" />
                                    </div>
                                    <CardTitle className="text-2xl font-bold text-center text-foreground">
                                        {step.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="relative z-10 pb-10 px-8">
                                    <p className="text-center text-muted-foreground text-lg leading-relaxed font-medium">
                                        {step.description}
                                    </p>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
