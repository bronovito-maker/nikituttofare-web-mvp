# Sicurezza e debito tecnico

Ultimo aggiornamento: 17 agosto 2026.

## Stato verificato

| Controllo | Risultato |
| --- | --- |
| ESLint | superato, 0 errori e 0 warning |
| TypeScript strict | superato |
| `npm audit` | 0 vulnerabilita note |
| Vitest | 18 test su 18 superati |
| Build Next.js | superata, 48 route generate |
| Penetration test applicativo | 5 controlli su 5 superati, inclusi RLS `jobs` e cross-user |
| Browser desktop/mobile | admin verificato a 412 px e 1440 px, nessun errore console o overflow |
| Sonar | non eseguito: `SONAR_TOKEN` assente |

Questi risultati descrivono i controlli eseguiti, non dimostrano assenza
assoluta di difetti o vulnerabilita future.

## Dipendenze e runtime

- Runtime target: Node.js 24.15 LTS, dichiarato in `package.json` e `.nvmrc`.
- Next.js 16.2.12 e React 19.2.8.
- Sentry for Next.js 10.68.0.
- Tailwind CSS 4.3.3 e Zod 4.4.3.
- Supabase SSR 0.12.3 e Supabase JS 2.110.x.
- ESLint 9.39.5 e TypeScript 6.0.3 sono le ultime versioni compatibili con la
  toolchain installata.

ESLint 10 e TypeScript 7 non vanno forzati finche i parser e i plugin richiesti
da Next.js non ne dichiarano e dimostrano la compatibilita. `npm outdated` puo
quindi segnalarli senza che cio rappresenti una dipendenza dimenticata.

## Sentry e osservabilita

- Inizializzazione browser unica in `instrumentation-client.ts`.
- Configurazioni server ed edge separate.
- Sentry attivo soltanto in produzione.
- `sendDefaultPii` disabilitato.
- Tracing al 10%, replay sessioni al 5%, replay errori al 100%.
- Replay con testo mascherato e media bloccati.
- Upload delle source map soltanto in CI quando esiste
  `SENTRY_AUTH_TOKEN`.
- Vercel Analytics, Speed Insights e Microsoft Clarity rimangono integrati.

Prima del deploy devono essere presenti le variabili corrette e va controllata
la dashboard Sentry per regressioni reali.

## Protezioni applicative

- RLS Supabase su dati utente e tabelle applicative.
- Separazione tra client Supabase browser, server e service-role.
- Controlli ruolo per admin, cliente e tecnico.
- CSP, HSTS, `X-Content-Type-Options`, frame policy, referrer policy e
  permissions policy.
- Endpoint ticket non autenticato respinto con 401.
- Webhook n8n protetto con firma HMAC.
- Payload XSS verificato dal penetration test.
- Ticket guest non notificati prima della verifica.
- Il service worker admin non usa cache: pagine, sessioni e dati privati non
  vengono conservati per il funzionamento offline.
- Il penetration test RLS usa la tabella corrente `jobs`; il controllo legacy
  sulla tabella eliminata `leads` e stato rimosso.

## Dati clienti nel repository

- Preventivi, esportazioni clienti e liste contatti non devono essere
  committati.
- I dataset locali vanno conservati in `private-data/`, esclusa da Git.
- `scripts/import-leads.ts` richiede un percorso CSV esplicito e non stampa
  nomi dei clienti nei log.
- `.gitignore` esclude il vecchio `scripts/leads.csv`, i CSV `CONTATTI` e i
  preventivi PDF, DOCX, XLSX e CSV.
- `.cursor/mcp.json` non deve essere versionato: il token Clarity che conteneva
  va considerato compromesso e deve essere ruotato.
- La cronologia Git pubblicata prima del 10 agosto 2026 conteneva due CSV con
  contatti e un token MCP; e stata riscritta per rimuoverli da tutti i branch
  pubblicati.

## Debito residuo noto

| Area | Stato | Azione |
| --- | --- | --- |
| Suite AI legacy | 53,2% generale; 62,5% emergenze | Riscrivere casi e aspettative sul nuovo posizionamento |
| Sonar | Non verificato senza token | Eseguire `npm run sonar:check` in CI |
| SDK Gemini | Tre endpoint interni usano ancora `@google/generative-ai` | Migrare solo con test d'integrazione dedicati |
| Modelli Gemini | Due route inventario indicano `gemini-1.5-flash` | Verificare disponibilita e scegliere un modello supportato |
| ESLint/TypeScript | Versioni latest-compatible | Rivalutare quando l'ecosistema supporta i major successivi |
| Test end-to-end | Copertura pubblica manuale, non completa | Aggiungere test automatici Home, Privacy e redirect |
| CSP | Configurata sia in Next sia nel proxy | Consolidare una fonte unica senza ridurre le protezioni |
| Supabase/RLS | Verificato il 17 agosto 2026 | Rieseguire il penetration test dopo modifiche a schema, policy o auth |

Per questo motivo non viene dichiarato “debito tecnico zero” o “funzionamento
garantito al 100%”. La base verificata e pronta per il deploy, ma le voci sopra
restano lavoro tecnico tracciato.

## Comandi pre-deploy

```bash
npm run audit
npm test -- --run
npm run build
npm run security:test
npm run test:ai
npm run sonar:check
```

Per il test di sicurezza la build di produzione deve essere in esecuzione. Il
comando `npm run build` copia automaticamente `public` e `.next/static` nel
bundle standalone; `npm start` avvia quel bundle.
