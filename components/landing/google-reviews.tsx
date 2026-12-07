import { ArrowUpRight, Star } from 'lucide-react';
import { ORGANIZATION_GOOGLE_PROFILE_URL } from '@/lib/seo-config';

// Public Google Business Profile checked on 7 December 2026.
const REVIEW_EXCERPTS = [
  { author: 'Malcolm G.', text: 'Professionale rapido e disponibile' },
  { author: 'Maurizio S.', text: 'si e’ dimostrato affidabile e preciso' },
  { author: 'Antonella C.', text: 'riflette sempre sulla soluzione più adatta' },
] as const;

export function GoogleReviews() {
  return (
    <section id="recensioni" aria-labelledby="titolo-recensioni" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="titolo-recensioni" className="text-3xl font-black tracking-tight sm:text-4xl">Recensioni su Google</h2>
        <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span aria-hidden="true" className="inline-flex gap-1">
            {[0, 1, 2, 3, 4].map(star => (
              <Star key={star} className="size-5 fill-current text-white" />
            ))}
          </span>
          <strong className="text-lg">5,0 su 5</strong>
          <span className="text-muted-foreground">18 recensioni al 7 dicembre 2026</span>
        </p>

        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {REVIEW_EXCERPTS.map(review => (
            <figure key={review.author} className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <blockquote className="text-lg font-semibold">«{review.text}»</blockquote>
              <figcaption className="text-sm text-muted-foreground">{review.author} · Estratto da Google</figcaption>
            </figure>
          ))}
        </div>

        <a
          href={ORGANIZATION_GOOGLE_PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="site-outline mt-7 inline-flex items-center gap-2 rounded-xl px-5 py-3 font-bold"
        >
          Leggi tutte le recensioni su Google
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a>
      </div>
    </section>
  );
}
