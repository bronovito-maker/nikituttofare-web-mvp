# AGENTS.md

Istruzioni per gli agenti che lavorano nel repository NikiTuttoFare.

Ultimo aggiornamento: 27 luglio 2026.

## Progetto

NikiTuttoFare e un sito per lavori programmati di cartongesso, opere murarie,
piastrelle, tinteggiatura, finiture e automazione tapparelle nell'area di
Riccione e Rimini.

Il sito pubblico non e piu una piattaforma di emergenza H24 e non usa una chat
AI come percorso commerciale. Le vecchie route pubbliche sono state eliminate
e mantengono redirect permanenti. Le aree cliente, tecnico e admin, il sistema
ticket e alcune funzioni Gemini restano disponibili come sistemi interni.

Prima di modificare contenuti o route leggere:

- `docs/SITE_REPOSITIONING.md`
- `docs/SECURITY_AND_TECH_DEBT.md`
- `docs/PROJECT_RULES.md`
- `docs/WORKFLOWS.md`

## Comandi

```bash
npm run dev
npm run lint
npm run audit
npm test -- --run
npm run build
npm start
npm run security:test
npm run test:ai
npm run sonar:check
```

La runtime target e Node.js 24.15 LTS. `npm run build` produce il bundle
standalone e copia gli asset pubblici; non sostituire `npm start` con
`next start`.

## Stack

- Next.js 16.2.12, App Router e React 19.2.8.
- TypeScript strict.
- Tailwind CSS 4.3.3 e Radix/Shadcn.
- Supabase PostgreSQL, Auth, Storage e Realtime.
- Zod 4 per validazione.
- Sentry 10, Vercel Analytics, Speed Insights e Microsoft Clarity.
- Google Gemini per funzionalita interne dell'area tecnico.
- Capacitor 8 per l'app Android interna.

ESLint 9.39.5 e TypeScript 6.0.3 sono versioni intenzionalmente compatibili.
Non forzare ESLint 10 o TypeScript 7 finche l'ecosistema Next/TypeScript-ESLint
non li supporta.

## Sito pubblico

La sitemap contiene Home, Privacy e le pagine locali basate su cantieri reali in `lib/local-work.ts`. Non reintrodurre:

- pagina prezzi o listino H24;
- pagine citta/servizio duplicate;
- claim di pronto intervento, reperibilita o prezzo fisso;
- chat pubblica legacy.

Le CTA primarie sono telefono e WhatsApp. Conservare i redirect definiti in
`proxy.ts` per i vecchi URL.

## Supabase

Esistono client separati:

```typescript
// Server Components, route e Server Actions: rispetta RLS.
import { createServerClient } from "@/lib/supabase-server";

// Operazioni amministrative e di sistema: bypassa RLS.
import { createAdminClient } from "@/lib/supabase-server";

// Client Components.
import { createBrowserClient } from "@/lib/supabase-browser";
```

Non usare `createAdminClient()` in funzionalita pubbliche. Tutte le tabelle
applicative devono restare protette da RLS.

## Ruoli e route

- `/dashboard`: cliente autenticato.
- `/technician`: tecnico autorizzato, salvo login/register e magic link
  esplicitamente pubblici.
- `/admin`: ruolo admin o account amministrativo previsto dal proxy.
- `/admin-access`: ingresso non indicizzato all'area admin.

I controlli del proxy non sostituiscono RLS e autorizzazioni lato server.

## Ticket legacy

Se viene modificato il sistema ticket:

- non raccogliere dati personali prima del consenso previsto;
- usare `pending_verification` per guest non verificati;
- non inviare notifiche operative prima della verifica;
- validare input e ownership lato server;
- eseguire i test AI se cambia logica Gemini o conversazionale.

La suite AI corrente e legacy e non e considerata completamente superata.

## Sentry e sicurezza

- Inizializzazione browser in `instrumentation-client.ts`.
- Configurazioni server ed edge nei rispettivi file Sentry.
- Non inviare PII; mantenere mascheratura replay.
- Source map solo in CI con `SENTRY_AUTH_TOKEN`.
- Modifiche a CSP, auth, webhook, RLS o upload richiedono penetration test.
- Mai committare `.env`, token o service-role key.
- Usare Zod per input API e dati esterni.

## Qualita

Prima del deploy devono passare lint, TypeScript, audit, test unitari, build e
security test. Sonar richiede `SONAR_TOKEN`; l'assenza del token va dichiarata,
non trasformata in un risultato positivo.

Non dichiarare “zero debito tecnico” o “100% funzionante” senza evidenza. Il
registro corrente e `docs/SECURITY_AND_TECH_DEBT.md`.

## Database

Le tabelle principali includono `tickets`, `messages`, `profiles` e
`technicians`. Le modifiche allo schema richiedono:

1. migrazione Supabase;
2. aggiornamento delle RLS policy;
3. rigenerazione di `lib/database.types.ts`;
4. test di accesso anonimo, cross-user e admin.

## Git

- Branch principale: `main`.
- Non rimuovere modifiche dell'utente non correlate.
- Messaggi di commit in italiano.
- Non committare output generati, segreti o risultati temporanei.
