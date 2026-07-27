# Report audit pre-deploy

Data: 27 luglio 2026.

## Esito

| Area | Comando o verifica | Risultato |
| --- | --- | --- |
| Lint | `npm run lint` | superato, 0 errori e 0 warning |
| TypeScript | `tsc --noEmit` | superato |
| Vulnerabilita | `npm audit` | 0 vulnerabilita note |
| Test unitari | `npm test -- --run` | 3 file, 13 test superati |
| Build | `npm run build` | superata, 45 route |
| Bundle standalone | `npm start` | avvio corretto, asset inclusi |
| Sicurezza | `npm run security:test` | 5 controlli su 5 superati |
| Home desktop/mobile | browser di produzione | superata |
| Privacy desktop/mobile | browser di produzione | superata |
| Sonar | `npm run sonar:check` | non eseguito, token assente |

## Sicurezza verificata

- accesso anonimo alla tabella leads non espone dati;
- creazione ticket senza autenticazione respinta con 401;
- payload XSS gestito in sicurezza;
- proxy n8n respinge richieste senza firma;
- accesso cross-user e tabelle admin protetti da RLS.

## Correzione bundle

Next.js standalone non copia automaticamente gli asset pubblici. La build ora
esegue `scripts/prepare-standalone.mjs`, che include `public` e `.next/static`
nel bundle. L'endpoint Next Image per `team-photo.png` e stato verificato con
risposta HTTP 200.

## Limiti

Il report non dichiara copertura al 100% o debito tecnico zero. La suite AI
legacy non e allineata al nuovo posizionamento, Sonar richiede un token CI e
restano le azioni tracciate in `docs/SECURITY_AND_TECH_DEBT.md`.

## Decisione

La base applicativa verificata e idonea al deploy con Node.js 24.15 LTS e le
variabili CI/produzione corrette. Le funzionalita AI legacy non devono essere
presentate come validate al 100%.
