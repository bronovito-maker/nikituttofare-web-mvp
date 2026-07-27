'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, Check, MessageCircle, Phone } from 'lucide-react';
import { GENERAL_PHONE, GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';
import posaCartongesso from '../../posa_cartongesso.jpeg';

const WHATSAPP_REQUEST = `${WHATSAPP_LINK}?text=Ciao%20Niki%2C%20avrei%20bisogno%20di%20un%20lavoro%20a%20%5BCOMUNE%5D.%20Si%20tratta%20di%3A%20%5BBREVE%20DESCRIZIONE%5D.%20Ti%20invio%20alcune%20foto.`;

const BENEFITS = [
  'Preventivo chiaro',
  'Lavoro seguito personalmente',
  'Protezione e pulizia degli ambienti',
];

export function HeroContent() {
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div className="space-y-7 text-center lg:text-left">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-orange-700">
          NikiTuttoFare · Riccione, Rimini e dintorni
        </p>

        <div className="space-y-5">
          <h1 className="text-balance text-4xl font-black leading-[1.04] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-7xl dark:text-white">
            Cartongesso, opere murarie e finiture per interni
          </h1>
          <p className="text-2xl font-bold leading-tight text-blue-800 dark:text-blue-300">
            Modifico, ripristino e completo i tuoi ambienti.
          </p>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600 lg:mx-0 dark:text-slate-300">
            Realizzo interventi di cartongesso, opere murarie, tracce, posa di piastrelle,
            tinteggiatura e automazione tapparelle. Seguo personalmente il lavoro, dal
            sopralluogo alla finitura finale.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:max-w-xl">
          <a
            href={GENERAL_PHONE_LINK}
            className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-blue-700 px-6 text-xl font-black text-white shadow-xl shadow-blue-900/20 transition-transform hover:-translate-y-0.5 hover:bg-blue-800"
          >
            <Phone className="h-6 w-6" />
            Chiama Niki
          </a>
          <a
            href={WHATSAPP_REQUEST}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 text-lg font-black text-slate-950 shadow-xl shadow-emerald-900/10 transition-transform hover:-translate-y-0.5 hover:bg-[#20bd5c]"
          >
            <MessageCircle className="h-6 w-6" />
            Scrivimi su WhatsApp
          </a>
        </div>

        <div className="space-y-4">
          <Link
            href="/#works"
            className="inline-flex items-center gap-2 font-bold text-slate-600 underline decoration-orange-500 decoration-2 underline-offset-4 hover:text-orange-700 dark:text-slate-300"
          >
            Guarda i lavori realizzati
            <ArrowDown className="h-4 w-4" />
          </Link>
          <p className="text-sm font-semibold text-slate-500">
            Telefono: <a className="text-slate-900 hover:text-blue-700 dark:text-white" href={GENERAL_PHONE_LINK}>+39 {GENERAL_PHONE}</a>
          </p>
        </div>

        <ul className="flex flex-col justify-center gap-3 pt-2 sm:flex-row sm:flex-wrap lg:justify-start">
          {BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-center justify-center gap-2 text-sm font-bold text-slate-700 lg:justify-start dark:text-slate-200">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950">
                <Check className="h-4 w-4" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto w-full max-w-lg">
        <div className="absolute -inset-5 -rotate-2 rounded-[2.5rem] bg-[linear-gradient(135deg,#b91c1c_0%,#dc2626_30%,#f8fafc_30%,#f8fafc_48%,#2563a8_48%,#123b72_100%)] opacity-90" />
        <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-slate-900 shadow-2xl dark:border-slate-800">
          <div className="grid min-h-[430px] grid-rows-[1fr_auto]">
            <div className="relative">
              <Image
                src={posaCartongesso}
                alt="Posa di una struttura in cartongesso"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
            </div>
            <div className="bg-slate-950 p-6 text-white">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-400">Contatto diretto</p>
              <p className="mt-2 text-2xl font-black">Parli con chi esegue il lavoro.</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Dalla prima telefonata alla consegna hai un solo referente.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
