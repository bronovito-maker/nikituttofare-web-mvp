# Regole di progetto

Ultimo aggiornamento: 27 luglio 2026.

## Stack vincolante

- Next.js 16 con App Router e Server Components di default.
- React 19 e TypeScript strict; evitare `any` e validare gli input esterni.
- Tailwind CSS 4 con token definiti in `app/globals.css`.
- Radix/Shadcn per componenti accessibili.
- Supabase per database, Auth, Storage e Realtime.
- Zod 4 per API, form e dati non affidabili.
- Node.js 24.15 LTS per sviluppo, CI e produzione.

Non aggiornare major version incompatibili soltanto per azzerare
`npm outdated`. Prima vanno verificati peer dependency, lint, TypeScript, build
e test.

## Sito pubblico

- Il posizionamento corrente e definito in `SITE_REPOSITIONING.md`.
- Non reintrodurre claim H24, pronto intervento o prezzi standard.
- Le CTA primarie sono telefono e WhatsApp.
- La sitemap include Home, Privacy e le pagine locali con cantieri documentati in `lib/local-work.ts`.
- Le vecchie route rimangono redirect permanenti, salvo gli URL locali esplicitamente riattivati.
- Mantenere leggibilita e funzionamento da 320 px in su.

## Supabase

Usare il client appropriato:

```typescript
// Server Components, route e Server Actions: rispetta RLS.
import { createServerClient } from "@/lib/supabase-server";

// Solo amministrazione, cron e operazioni di sistema: bypassa RLS.
import { createAdminClient } from "@/lib/supabase-server";

// Client Components.
import { createBrowserClient } from "@/lib/supabase-browser";
```

`createAdminClient()` non deve essere usato in funzionalita pubbliche.

## Sicurezza

- Mai committare `.env`, token o service-role key.
- Tutti gli input API devono essere validati.
- Conservare RLS e controlli ruolo anche quando esiste un controllo UI.
- Non raccogliere dati personali prima del consenso previsto dal flusso.
- Modifiche a CSP, auth, webhook o RLS richiedono penetration test.
- Sentry non deve inviare PII e i replay devono mascherare i contenuti.
- Le source map vengono caricate soltanto dalla CI autorizzata.

## Qualita

Prima del deploy:

```bash
npm run audit
npm test -- --run
npm run build
npm run security:test
```

Per modifiche AI eseguire anche le suite AI. Un test legacy non allineato va
aggiornato o tracciato: non deve essere ignorato ne presentato come superato.

## Struttura

```text
app/          route pubbliche, private e API
components/   UI e componenti per feature
lib/          client, validazione e logica condivisa
scripts/      audit, test e preparazione standalone
docs/         documentazione canonica
supabase/     migrazioni e documentazione database
```
