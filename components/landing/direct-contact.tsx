import { MessageCircle, Phone } from 'lucide-react';
import { GENERAL_PHONE, GENERAL_PHONE_LINK, WHATSAPP_LINK } from '@/lib/constants';

const WHATSAPP_REQUEST = `${WHATSAPP_LINK}?text=Ciao%20Niki%2C%20avrei%20bisogno%20di%20un%20lavoro%20a%20%5BCOMUNE%5D.%20Si%20tratta%20di%3A%20%5BBREVE%20DESCRIZIONE%5D.%20Ti%20invio%20alcune%20foto.`;

export function DirectContact() {
  return (
    <section className="bg-orange-500 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#fffdf8] p-7 shadow-2xl sm:p-12 dark:bg-slate-950">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-700">Contatto diretto</p>
            <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">
              Hai un ambiente da modificare o ripristinare?
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              Chiamami e spiegami il lavoro. Se non riesco a rispondere mentre sono
              impegnato, ti richiamo appena possibile.
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Preferisci scrivere? Inviami su WhatsApp la zona, una breve descrizione e
              qualche foto del lavoro.
            </p>
          </div>

          <div className="grid w-full gap-3 sm:min-w-[330px]">
            <a
              href={GENERAL_PHONE_LINK}
              className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-blue-700 px-6 text-xl font-black text-white hover:bg-blue-800"
            >
              <Phone className="h-6 w-6" />
              Chiama Niki
            </a>
            <a
              href={WHATSAPP_REQUEST}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-6 text-lg font-black text-slate-950 hover:bg-[#20bd5c]"
            >
              <MessageCircle className="h-6 w-6" />
              Invia foto su WhatsApp
            </a>
            <p className="text-center text-base font-black text-slate-900 dark:text-white">
              +39 {GENERAL_PHONE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
