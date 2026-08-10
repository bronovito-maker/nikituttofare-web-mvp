# Report audit pre-deploy

Ultima esecuzione: 10 agosto 2026.

## Esito

| Area | Comando o verifica | Risultato |
| --- | --- | --- |
| Lint | `npm run lint` | superato, 0 errori e 0 warning |
| TypeScript | `tsc --noEmit` | superato |
| Vulnerabilita | `npm audit` | 0 vulnerabilita note |
| Test unitari | `npm test -- --run` | 3 file, 13 test superati |
| Build | `npm run build` | superata, 48 route |
| Bundle standalone | `npm start` | avvio corretto, asset inclusi |
| Sicurezza | `npm run security:test` | API/HMAC/XSS superati; RLS bloccato da DNS Supabase |
| Home desktop/mobile | browser di produzione | superata |
| Privacy desktop/mobile | browser di produzione | superata |
| Sonar | `npm run sonar:check` | non eseguito, token assente |

## Sicurezza verificata il 10 agosto 2026

- creazione ticket senza autenticazione respinta con 401;
- payload XSS gestito in sicurezza;
- proxy n8n respinge richieste senza firma;
- il test ora fallisce correttamente quando un controllo non puo essere
  eseguito, evitando falsi positivi.

I controlli RLS anonimo e cross-user non sono stati completati perche l'host
Supabase configurato non risolve via DNS. Devono essere rieseguiti quando il
servizio torna raggiungibile.

## Correzione bundle

Next.js standalone non copia automaticamente gli asset pubblici. La build ora
esegue `scripts/prepare-standalone.mjs`, che include `public` e `.next/static`
nel bundle. L'endpoint Next Image per `team-photo.png` e stato verificato con
risposta HTTP 200.

## Limiti

Il report non dichiara copertura al 100% o debito tecnico zero. La suite AI
legacy non e allineata al nuovo posizionamento, Sonar richiede un token CI,
Supabase non era raggiungibile durante il test RLS e restano le azioni
tracciate in `docs/SECURITY_AND_TECH_DEBT.md`.

## Decisione

Il codice e idoneo al push dopo la bonifica dei dati sensibili. Il deploy deve
attendere la verifica RLS su un progetto Supabase raggiungibile e deve usare
Node.js 24.15 LTS con le variabili CI/produzione corrette.
