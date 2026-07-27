import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const VALUES = [
  ['Chiarezza', 'Spiego cosa verrà fatto, cosa è incluso e quali aspetti possono modificare il preventivo.'],
  ['Cura', 'Proteggo gli ambienti e curo le finiture, perché il risultato finale conta.'],
  ['Presenza diretta', 'Parli con la stessa persona che valuterà e realizzerà il lavoro.'],
];

export function BioSection() {
  return (
    <section className="overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.75fr_1.25fr] md:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2rem] border-8 border-white bg-slate-900 shadow-2xl dark:border-slate-800">
          <Image
            src="/team-photo.png"
            alt="Nikita, referente diretto di NikiTuttoFare"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-700">Chi sono</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
            Un referente diretto per i lavori di casa
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            <p>
              Sono Nikita e con NikiTuttoFare seguo personalmente lavori di modifica,
              ripristino e completamento degli ambienti. Mi occupo soprattutto di
              cartongesso, opere murarie, tracce, posa di piastrelle, tinteggiatura e
              automazione tapparelle.
            </p>
            <p>
              Il contatto, il sopralluogo e l&apos;esecuzione vengono seguiti direttamente da
              me. Quando una parte richiede abilitazioni specifiche, viene affidata a un
              professionista abilitato, mantenendo chiari ruoli e responsabilità.
            </p>
          </div>

          <div className="mt-8 grid gap-4">
            {VALUES.map(([title, description]) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-blue-700" />
                <div>
                  <h3 className="font-black">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
