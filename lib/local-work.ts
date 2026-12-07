type LocalWork = {
  city: string;
  service: string;
  title: string;
  description: string;
  heading: string;
  summary: string;
  parentService?: string;
  sections: { title: string; text: string }[];
  photos?: { file: string; alt: string; caption?: string }[];
};

export const LOCAL_WORK: LocalWork[] = [
  {
    city: 'rimini',
    service: 'cartongesso',
    title: 'Cartongesso a Rimini – Pareti e Controsoffitti',
    description: 'Interventi in cartongesso a Rimini. Un caso reale di velette per coprire le tubazioni del bagno, faretti e ripristino delle piastrelle.',
    heading: 'Cartongesso a Rimini: velette e ripristino del bagno',
    summary: 'Il lavoro è partito da un problema concreto: in bagno mancava l’acqua calda. Dopo aver individuato una tubazione danneggiata, abbiamo ripristinato il collegamento e rifinito l’ambiente con velette in cartongesso.',
    sections: [
      { title: 'Ripristino localizzato', text: 'Abbiamo aperto la zona interessata, posato le nuove tubazioni e ripristinato le piastrelle coinvolte dall’intervento.' },
      { title: 'Velette e illuminazione', text: 'Le velette in cartongesso nascondono i tratti di tubazione esterni. Abbiamo inoltre inserito faretti nel controsoffitto.' },
    ],
  },
  {
    city: 'riccione',
    service: 'cartongesso',
    title: 'Cartongesso a Riccione – Pareti e Controsoffitti',
    description: 'Rinnovo di un negozio a Riccione con rimozione di pareti in cartongesso, nuovo controsoffitto, tinteggiatura e posa di pavimento SPC.',
    heading: 'Cartongesso e controsoffitti a Riccione: il caso di un negozio',
    summary: 'Per il rinnovo di un negozio a Riccione abbiamo rimosso le pareti in cartongesso previste dal progetto e rifatto l’intero controsoffitto.',
    sections: [
      { title: 'Pareti e controsoffitto', text: 'La demolizione ha riguardato le pareti in cartongesso. Il controsoffitto è stato rifatto come parte del rinnovo del locale.' },
      { title: 'Tinteggiatura e pavimento SPC', text: 'Al cartongesso si sono aggiunte la tinteggiatura di circa 400 m² e la posa del pavimento SPC.' },
    ],
    photos: [
      { file: 'riccione-negozio-pavimento-spc', alt: 'Vista del negozio di Riccione con il nuovo pavimento SPC', caption: 'Il locale dopo il rinnovo, con il pavimento SPC e le pareti tinteggiate.' },
      { file: 'riccione-negozio-controsoffitto', alt: 'Controsoffitto rifatto e pareti tinteggiate nel negozio di Riccione', caption: 'Il controsoffitto rifatto e le finiture attorno al pilastro.' },
    ],
  },
  {
    city: 'riccione',
    service: 'muratore',
    title: 'Muratore a Riccione – Lavori Edili e Ripristini',
    description: 'Un intervento di muratura a Riccione: ripristino localizzato di un balcone danneggiato da infiltrazioni e umidità, con trattamento e verniciatura.',
    heading: 'Ripristino di un balcone danneggiato dall’umidità a Riccione',
    summary: 'A Riccione siamo intervenuti su un balcone danneggiato da una perdita e dall’umidità. Con il tempo il ferro si era deteriorato e rigonfiato, causando crepe e distacchi nell’intonaco e nel calcestruzzo.',
    sections: [
      { title: 'La zona danneggiata', text: 'Il degrado era visibile sul bordo e nella parte inferiore del balcone, dove alcune porzioni si stavano distaccando.' },
      { title: 'Trattamento e ripristino', text: 'L’intervento ha riguardato la porzione danneggiata e pericolante. Dopo il trattamento della zona deteriorata abbiamo ricostruito la parte ammalorata e regolarizzato la superficie.' },
      { title: 'Verniciatura finale', text: 'La verniciatura ha completato il ripristino della zona trattata. Le tre foto mostrano lo stato iniziale, il bordo ricostruito e la finitura.' },
    ],
    photos: [
      { file: 'riccione-balcone-danno', alt: 'Angolo del balcone a Riccione prima del ripristino, con ferro esposto e calcestruzzo distaccato', caption: 'Prima: crepe e distacchi sul bordo del balcone.' },
      { file: 'riccione-balcone-ripristino', alt: 'Bordo del balcone ricostruito durante il ripristino a Riccione', caption: 'Durante: bordo ricostruito, prima della verniciatura.' },
      { file: 'riccione-balcone-finitura', alt: 'Balcone a Riccione dopo il ripristino e la verniciatura', caption: 'Dopo: la zona ripristinata e verniciata.' },
    ],
  },
  {
    city: 'coriano',
    service: 'ristrutturazioni',
    title: 'Ristrutturazioni interne a Coriano – Appartamenti e Finiture',
    description: 'Ristrutturazione parziale di un appartamento a Coriano: bagno, cartongesso, porte, tapparelle smart, rivestimenti e tinteggiatura.',
    heading: 'Ristrutturazione parziale di un appartamento a Coriano',
    summary: 'In un appartamento in condominio a Coriano abbiamo coordinato lavori di muratura, rinnovo del bagno, cartongesso e finiture. Una nuova parete con porta separa oggi la zona giorno dalla zona notte.',
    sections: [
      { title: 'Muratura e rivestimenti', text: 'Abbiamo demolito un muretto e ripristinato le piastrelle nella zona interessata. La posa ha riguardato anche il balcone, il locale caldaia e il paraschizzi della cucina.' },
      { title: 'Aggiornamento del bagno', text: 'Abbiamo sostituito il vecchio box con una doccia dotata di idromassaggio, luci e musica, ripristinando le piastrelle danneggiate. Abbiamo installato la nuova lavatrice, predisposto la traccia per una presa dedicata e sostituito WC e bidet.' },
      { title: 'Cartongesso, porte e finiture', text: 'Abbiamo realizzato un controsoffitto con faretti e la nuova parete divisoria. Completano il lavoro porte acustiche con chiusura magnetica, pareti tinteggiate, una boiserie dietro il letto e tapparelle motorizzate con comando a parete e da smartphone.' },
    ],
    photos: [
      { file: 'coriano-controsoffitto', alt: 'Controsoffitto con faretti nell’appartamento a Coriano' },
      { file: 'coriano-ingresso-cartongesso', alt: 'Controsoffitto con faretti nella zona ingresso a Coriano' },
      { file: 'coriano-bagno', alt: 'Lavabo e zona lavatrice nel bagno dell’appartamento a Coriano' },
      { file: 'coriano-boiserie', alt: 'Boiserie tinteggiata dietro la testata del letto a Coriano' },
    ],
  },
  {
    city: 'santarcangelo',
    service: 'ristrutturazioni',
    title: 'Ristrutturazioni a Santarcangelo di Romagna – Bagno e Finiture',
    description: 'Rinnovo di un appartamento a Santarcangelo di Romagna con zona giorno aperta, bagno rifatto, pavimento SPC e tinteggiatura.',
    heading: 'Ristrutturazione di un appartamento a Santarcangelo di Romagna',
    summary: 'Abbiamo unito cucina e soggiorno per ottenere una zona giorno più ampia e luminosa. Il lavoro ha compreso il rifacimento del bagno, la posa di un pavimento SPC e la tinteggiatura dell’appartamento.',
    sections: [
      { title: 'Cucina e soggiorno in un unico ambiente', text: 'La rimozione della parete tra cucina e salotto ha aperto il passaggio e aumentato la luce nella zona giorno.' },
      { title: 'Rifacimento del bagno', text: 'Il bagno è stato rifatto integralmente. Nella pagina dedicata puoi vedere quali lavorazioni sono servite dalla demolizione alla posa dei sanitari.' },
      { title: 'SPC effetto legno e tinteggiatura', text: 'Abbiamo posato il pavimento SPC sopra quello esistente, montato il nuovo battiscopa e ritinteggiato l’intero appartamento.' },
    ],
    photos: [
      { file: 'santarcangelo-pavimento-spc', alt: 'Pavimento SPC effetto legno posato nell’appartamento a Santarcangelo' },
      { file: 'santarcangelo-dettaglio-spc', alt: 'Dettaglio della finitura effetto legno del pavimento SPC a Santarcangelo' },
    ],
  },
  {
    city: 'santarcangelo',
    service: 'rifacimento-bagno',
    parentService: 'ristrutturazioni',
    title: 'Rifacimento bagno a Santarcangelo di Romagna – Preventivo',
    description: 'Un bagno rifatto da zero a Santarcangelo di Romagna, dalla rimozione dei vecchi rivestimenti ai nuovi impianti idrici, piastrelle, doccia e sanitari.',
    heading: 'Rifacimento completo del bagno a Santarcangelo di Romagna',
    summary: 'Durante il rinnovo dell’appartamento abbiamo rifatto il bagno da zero. Siamo partiti dai vecchi rivestimenti e siamo arrivati a un bagno con impianto idrico, pavimento, doccia e sanitari nuovi.',
    sections: [
      { title: 'Demolizione e nuovo massetto', text: 'La prima fase ha riguardato la demolizione del vecchio rivestimento murario e il rifacimento del massetto, la base su cui viene posato il pavimento.' },
      { title: 'Tubazioni, pavimento e rivestimenti', text: 'Abbiamo rifatto l’impianto idrico del bagno e posato le nuove piastrelle a pavimento e a parete.' },
      { title: 'Doccia, sanitari e finiture', text: 'Il bagno è stato completato con un nuovo box doccia, WC, bidet, lavabo e specchio.' },
      { title: 'Cosa serve per valutare il tuo bagno', text: 'Per una prima valutazione, inviami le misure indicative, qualche foto e una descrizione di cosa vuoi sostituire. Indica se vuoi mantenere o spostare doccia e sanitari: questo cambia le lavorazioni da valutare.' },
    ],
  },
];

export function localWorkPath({ city, service }: Pick<LocalWork, 'city' | 'service'>) {
  return `/${city}/${service}`;
}

export function isLocalWorkPath(path: string | null) {
  return LOCAL_WORK.some(work => localWorkPath(work) === path);
}
