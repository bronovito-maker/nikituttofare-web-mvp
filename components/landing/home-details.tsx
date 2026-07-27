import { Building2, ClipboardCheck, MapPin } from 'lucide-react';

const EVALUATION_POINTS = [
  'lavorazioni previste e materiali',
  'preparazione e protezione degli ambienti',
  'tempi indicativi ed eventuali esclusioni',
  'modalità di pagamento e gestione delle modifiche',
];

export function WorkEvaluation() {
  return (
    <section id="method" className="bg-slate-950 px-4 py-16 text-white sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <span className="inline-flex rounded-full bg-orange-500/15 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-orange-300">
            Come valuto il lavoro
          </span>
          <h2 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">
            Un preventivo costruito sul lavoro reale
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Cartongesso, muratura e finiture non possono essere valutati correttamente con
            un prezzo standard: incidono misure, stato delle superfici, protezioni,
            accessibilità, materiali e risultato richiesto. Raccolgo prima le informazioni
            essenziali e, quando necessario, effettuo un sopralluogo.
          </p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-7 sm:p-9">
          <div className="mb-6 flex items-center gap-3">
            <ClipboardCheck className="h-7 w-7 text-orange-400" />
            <h3 className="text-xl font-black">La valutazione chiarisce</h3>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {EVALUATION_POINTS.map((point) => (
              <li key={point} className="rounded-2xl bg-white/5 p-4 font-semibold text-slate-200">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SecondHomes() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-blue-200 bg-blue-50 p-8 sm:p-12 dark:border-blue-900 dark:bg-blue-950/30">
        <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-700 text-white">
            <Building2 className="h-8 w-8" />
          </div>
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              Manutenzione programmata per seconde case e strutture
            </h2>
            <p className="mt-4 max-w-4xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              Organizzo interventi di ripristino e finitura per seconde case, appartamenti
              turistici, piccoli locali e strutture ricettive. Un unico contatto per
              raggruppare più lavorazioni e ridurre trasferte, tempi e interruzioni.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServiceAreas() {
  return (
    <section id="areas" className="bg-[#f6f1e7] px-4 py-16 sm:px-6 sm:py-20 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 md:flex-row md:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-600 text-white">
          <MapPin className="h-7 w-7" />
        </div>
        <div>
          <h2 className="text-3xl font-black tracking-tight">Zone servite</h2>
          <p className="mt-2 max-w-4xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            Lavoro principalmente a Riccione, Rimini, Misano Adriatico, Coriano, Cattolica
            e nelle località vicine. Per zone più distanti valuto la trasferta in base al
            tipo e alla dimensione del lavoro.
          </p>
        </div>
      </div>
    </section>
  );
}
