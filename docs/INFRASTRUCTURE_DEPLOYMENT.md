# Infrastruttura e deploy

Ultimo aggiornamento: 27 luglio 2026.

## Componenti

```mermaid
graph TD
    User[Visitatore] --> Next[Next.js]
    Next --> Supabase[(Supabase)]
    Next --> Sentry[Sentry]
    Next --> Analytics[Vercel Analytics e Clarity]
    Next --> N8N[n8n su Railway]
    N8N --> Telegram[Telegram]
    Tech[Area tecnico] --> Next
    Next --> Gemini[Google Gemini]
```

Il sito pubblico usa telefono e WhatsApp come conversione primaria. Supabase,
n8n, Telegram e Gemini supportano aree interne e workflow applicativi, non la
navigazione commerciale principale.

## Runtime e build

- Node.js: 24.15 LTS.
- Build: `npm run build`.
- Avvio: `npm start`.
- Output Next.js: standalone.

Next.js non copia automaticamente `public` e `.next/static` nel bundle
standalone. Dopo `next build`, `scripts/prepare-standalone.mjs` copia gli asset
necessari. Non avviare direttamente un bundle prodotto saltando questo script.

```bash
npm install
npm run audit
npm test -- --run
npm run build
npm start
```

## Variabili principali

| Variabile | Ambito |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | browser e server |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser e server |
| `SUPABASE_SERVICE_ROLE_KEY` | solo server |
| `GOOGLE_GEMINI_API_KEY` | solo server, funzionalita AI interne |
| `NEXT_PUBLIC_SENTRY_DSN` | osservabilita produzione |
| `SENTRY_AUTH_TOKEN` | CI, upload source map |
| `N8N_WEBHOOK_URL` | server |
| `N8N_SIGNING_SECRET` | server, firma HMAC |
| `TELEGRAM_BOT_TOKEN` | server |

Le variabili server non devono avere prefisso `NEXT_PUBLIC_`.

## Sentry

Sentry viene inizializzato in `instrumentation-client.ts`,
`sentry.server.config.ts` e `sentry.edge.config.ts`. Le source map vengono
caricate soltanto se `CI=true` e `SENTRY_AUTH_TOKEN` e disponibile. In assenza
del token la build locale continua senza tentare upload.

## n8n e Railway

- Usare una versione n8n esplicitamente fissata, non `latest`.
- Conservare `N8N_ENCRYPTION_KEY` in un password manager.
- Montare un volume persistente su `/home/node/.n8n`.
- Impostare `WEBHOOK_URL`, `N8N_HOST`, `N8N_PROTOCOL=https` e proxy hops.
- Proteggere dashboard e webhook.
- Il frontend firma le richieste al proxy n8n con HMAC.
- Sviluppare e provare i workflow fuori dalla produzione prima della
  promozione.

## Gate di deploy

Il deploy puo proseguire quando:

- audit, TypeScript, lint, unit test e build sono verdi;
- penetration test e smoke test sono completati;
- la runtime e Node.js 24.15 LTS;
- le variabili produzione sono presenti;
- Sonar e Sentry CI dispongono dei rispettivi token;
- ogni eccezione e registrata in `SECURITY_AND_TECH_DEBT.md`.
