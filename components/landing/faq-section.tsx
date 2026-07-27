'use client';

import { FAQAccordion, type FAQItem } from '@/components/ui/faq-accordion';

const FAQ_ITEMS: FAQItem[] = [
    {
        question: 'Come funziona la richiesta iniziale?',
        answer: "Puoi inviare una descrizione del lavoro, la zona e alcune foto. Le uso per capire se l'intervento rientra nei servizi disponibili e per impostare la valutazione iniziale.",
    },
    {
        question: 'Come viene definito il preventivo?',
        answer: 'Il preventivo dipende da lavorazioni, materiali, accessibilità e finiture richieste. Quando serve organizzo un sopralluogo per definire in modo chiaro costo, tempi e condizioni.',
    },
    {
        question: 'Chi segue il lavoro?',
        answer: 'Parli direttamente con la persona che segue il lavoro dal primo contatto fino alla consegna. Quando una parte richiede abilitazioni specifiche, viene coinvolto un professionista abilitato.',
    },
    {
        question: 'Quali zone servi?',
        answer: 'Opero principalmente su Riccione, Rimini, Misano Adriatico, Coriano, Cattolica e località vicine. Valuto anche trasferte più ampie quando il lavoro è adeguato.',
    },
    {
        question: 'Accetti anche piccoli interventi urgenti?',
        answer: 'Il sito è dedicato soprattutto a lavori programmati di modifica, ripristino e completamento degli ambienti, organizzati con sopralluogo o valutazione preliminare.',
    },
    {
        question: 'La tinteggiatura è un servizio autonomo?',
        answer: 'La tinteggiatura viene proposta principalmente come completamento di opere in cartongesso, muratura o ripristino, per consegnare un risultato uniforme.',
    },
];

export function FAQSection() {
    const faqJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQ_ITEMS.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.answer,
            },
        })),
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />
            <FAQAccordion
                items={FAQ_ITEMS}
                title="Domande Frequenti"
                subtitle="Informazioni utili prima di richiedere un sopralluogo o una valutazione"
                sectionClassName="bg-background"
            />
        </>
    );
}
