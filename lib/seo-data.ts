export interface City {
    name: string;
    slug: string;
    province: string;
    priority: number; // 0.1 to 1.0
    neighborhoods: string[];
}

export interface Service {
    name: string;
    slug: string;
    priority: number;
    examples: string;
    variants: string[];
    schemaType: string;
}

// Phase 1: Core Cities (Romagna)
export const SEO_CITIES: City[] = [
    { name: 'Rimini', slug: 'rimini', province: 'RN', priority: 0.9, neighborhoods: ['Marina Centro', 'Viserba', 'Marebello', 'San Giuliano', 'Gros Rimini'] },
    { name: 'Riccione', slug: 'riccione', province: 'RN', priority: 0.9, neighborhoods: ['Viale Ceccarini', 'Abissinia', 'Alba', 'San Lorenzo', 'Fontanelle'] },
    { name: 'Cattolica', slug: 'cattolica', province: 'RN', priority: 0.8, neighborhoods: ['Porto', 'Via Dante', 'Torconca'] },
    { name: 'Misano Adriatico', slug: 'misano-adriatico', province: 'RN', priority: 0.8, neighborhoods: ['Misano Monte', 'Porto Verde', 'Brasile'] },
    { name: 'Santarcangelo di Romagna', slug: 'santarcangelo', province: 'RN', priority: 0.8, neighborhoods: ['Centro Storico', 'San Vito', 'Stazione'] },
    { name: 'Bellaria-Igea Marina', slug: 'bellaria', province: 'RN', priority: 0.8, neighborhoods: ['Igea Marina', 'Cagnona', 'Bordonchio'] },
    { name: 'San Marino', slug: 'san-marino', province: 'RSM', priority: 0.8, neighborhoods: ['Dogana', 'Serravalle', 'Borgo Maggiore'] },
    { name: 'Coriano', slug: 'coriano', province: 'RN', priority: 0.6, neighborhoods: ['Ospedaletto', 'Passano', 'Cerasolo'] },
    { name: 'Verucchio', slug: 'verucchio', province: 'RN', priority: 0.6, neighborhoods: ['Villa Verucchio', 'Ponte Verucchio'] },
    { name: 'Morciano di Romagna', slug: 'morciano', province: 'RN', priority: 0.6, neighborhoods: ['Centro', 'Zona Artigianale'] },
];

// Phase 1: Core Services
export const SEO_SERVICES: Service[] = [
    {
        name: 'Cartongesso e controsoffitti a Rimini e Riccione',
        slug: 'cartongesso',
        priority: 0.9,
        examples: 'Realizzo pareti divisorie, controsoffitti, velette e nicchie su misura. Negli interventi di ristrutturazione interna mi occupo anche di chiudere vani e ripristinare superfici, dalla posa alla rasatura e alla tinteggiatura.',
        variants: [
            'Soluzioni su misura per modificare gli spazi e integrare predisposizioni già realizzate da professionisti abilitati.',
            'Mi occupo di chiusure, velette, nicchie e finiture complete con stuccatura, rasatura e tinteggiatura finale.',
            'Ogni lavorazione viene studiata per adattarsi a misure, volumi e risultato estetico richiesto.'
        ],
        schemaType: 'Service'
    },
    {
        name: 'Opere murarie e ripristini',
        slug: 'muratura',
        priority: 0.9,
        examples: 'Apertura e ripristino di tracce, chiusura di fori, ricostruzione di spigoli, sistemazione di intonaci e opere murarie di completamento.',
        variants: [
            'Apro e chiudo tracce, ricostruisco superfici e preparo le basi corrette per le finiture.',
            'Intervengo su demolizioni localizzate, ripristino di intonaci e sistemazione di spigoli e passaggi.',
            'Il lavoro viene organizzato per consegnare un risultato ordinato e pronto per le fasi successive.'
        ],
        schemaType: 'Service'
    },
    {
        name: 'Posa piastrelle e rivestimenti',
        slug: 'piastrelle',
        priority: 0.8,
        examples: 'Posa su superfici contenute, locali tecnici, paraschizzi, zoccoli e ripristini localizzati, con taglio, fugatura e sigillatura.',
        variants: [
            'Posa, taglio, fugatura e sigillatura finale su superfici contenute e lavorazioni localizzate.',
            'Ideale per completare locali tecnici, zoccoli, rivestimenti cucina e piccoli ripristini coordinati.',
            'Valuto ogni supporto per garantire planarità, raccordi puliti e finitura coerente con l’ambiente.'
        ],
        schemaType: 'Service'
    },
    {
        name: 'Tinteggiatura e finiture',
        slug: 'tinteggiatura',
        priority: 0.7,
        examples: 'Preparazione delle superfici, protezione degli ambienti, fissativo, tinteggiatura e ritocchi finali come completamento del lavoro.',
        variants: [
            'Completo cartongesso e muratura con preparazione delle superfici, stuccatura e tinteggiatura coordinata.',
            'Organizzo protezioni, carteggiatura e ritocchi per consegnare un ambiente uniforme e ordinato.',
            'La tinteggiatura viene proposta soprattutto come parte di un intervento completo.'
        ],
        schemaType: 'Service'
    },
    {
        name: 'Automazione e manutenzione tapparelle',
        slug: 'tapparelle',
        priority: 0.8,
        examples: 'Motorizzazione, sostituzione motori, adattamento del rullo, componenti meccanici e regolazione dei finecorsa. Le eventuali modifiche all’impianto elettrico e le lavorazioni soggette a certificazione vengono affidate a un professionista abilitato.',
        variants: [
            'Motorizzo tapparelle esistenti e ripristino scorrimento, meccanica e regolazioni.',
            'Quando servono lavorazioni soggette a certificazione elettrica, vengono affidate a un professionista abilitato.',
            'Ogni intervento viene valutato in base a accessibilità, componenti e adattamenti necessari.'
        ],
        schemaType: 'Service'
    },
    {
        name: 'Manutenzioni programmate',
        slug: 'manutenzioni',
        priority: 0.8,
        examples: 'Interventi coordinati per appartamenti, seconde case, piccoli locali e strutture ricettive, raggruppati in un’unica uscita programmata.',
        variants: [
            'Raggruppo più lavorazioni in un’unica uscita programmata per ottimizzare tempi e organizzazione.',
            'Ideale per seconde case, ripristini dopo traslochi e completamento di lavori lasciati incompiuti.',
            'Prima di fissare il sopralluogo raccolgo foto, misure e dettagli utili per impostare una proposta chiara.'
        ],
        schemaType: 'Service'
    },
];

// Simulation of DB Fetch
export async function fetchSeoData() {
    // In Phase 2, this will be replaced by:
    // const { data } = await supabase.from('cities').select('*');
    return {
        cities: SEO_CITIES,
        services: SEO_SERVICES
    };
}
