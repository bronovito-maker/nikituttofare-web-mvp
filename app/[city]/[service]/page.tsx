import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';
import { LOCAL_WORK, localWorkPath } from '@/lib/local-work';

type Props = { params: Promise<{ city: string; service: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCAL_WORK.map(({ city, service }) => ({ city, service }));
}

async function getWork(params: Props['params']) {
  const { city, service } = await params;
  return LOCAL_WORK.find(work => work.city === city && work.service === service) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const work = await getWork(params);
  const url = localWorkPath(work);
  return {
    title: work.title,
    description: work.description,
    alternates: { canonical: url },
    openGraph: { title: work.title, description: work.description, url, type: 'website' },
    twitter: { card: 'summary', title: work.title, description: work.description },
  };
}

export default async function LocalWorkPage({ params }: Props) {
  const work = await getWork(params);
  const relatedWorks = LOCAL_WORK.filter(other =>
    other.city === work.city
    && (other.parentService === work.service || other.service === work.parentService)
  );
  const whatsapp = `${WHATSAPP_LINK}?text=${encodeURIComponent('Ciao Niki, vorrei un preventivo. Ti invio il comune, una descrizione del lavoro e qualche foto.')}`;

  return (
    <div className="public-brand min-h-screen">
      <SiteHeader branded />
      <main className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
        <Link href="/#works" className="font-semibold text-white underline underline-offset-4">
          Tutti i lavori realizzati
        </Link>
        <h1 className="mt-5 max-w-4xl text-balance text-4xl font-black tracking-tight sm:text-6xl">{work.heading}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{work.summary}</p>

        <section className="mt-12" aria-labelledby="lavori-eseguiti">
          <h2 id="lavori-eseguiti" className="text-3xl font-bold tracking-tight">Lavori eseguiti</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {work.sections.map(section => (
              <div key={section.title} className="rounded-2xl border bg-card p-6">
                <h3 className="text-xl font-bold">{section.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{section.text}</p>
              </div>
            ))}
          </div>
        </section>

        {relatedWorks.map(related => (
          <Link
            key={localWorkPath(related)}
            href={localWorkPath(related)}
            className="mt-6 inline-block font-semibold text-white underline underline-offset-4"
          >
            {related.heading}
          </Link>
        ))}

        {work.photos && (
          <section className="mt-12" aria-labelledby="foto-del-lavoro">
            <h2 id="foto-del-lavoro" className="text-3xl font-bold tracking-tight">Foto del lavoro</h2>
            <div className={work.photos.length === 3 ? 'mt-6 grid gap-5 md:grid-cols-3' : 'mt-6 grid grid-cols-2 gap-3 md:gap-5'}>
              {work.photos.map(photo => (
                <figure key={photo.file}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-xl border bg-card">
                    <Image src={`/lavori/${photo.file}.webp`} alt={photo.alt} fill sizes={work.photos?.length === 3 ? '(max-width: 767px) 90vw, 320px' : '(max-width: 640px) 46vw, 460px'} className="object-contain" />
                  </div>
                  {photo.caption && <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="mt-12 rounded-2xl bg-[var(--ntf-deep)] p-6 text-white sm:p-9" aria-labelledby="preventivo">
          <h2 id="preventivo" className="text-3xl font-bold tracking-tight">Hai un lavoro simile?</h2>
          <p className="mt-3 max-w-xl text-muted-foreground">Mandami il comune, foto e misure indicative. Ti aiuto a capire quali lavorazioni servono e se è utile un sopralluogo.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-xl site-cta px-5 py-3 font-bold text-white">Chiedi un preventivo su WhatsApp</a>
            <a href={GENERAL_PHONE_LINK} className="site-outline rounded-xl px-5 py-3 font-bold">Chiama Niki</a>
          </div>
        </section>
      </main>
      <SiteFooter branded />
    </div>
  );
}
