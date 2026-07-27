# NikiTuttoFare Web

Sito e piattaforma operativa di NikiTuttoFare per Riccione, Rimini e localita
vicine.

Il sito pubblico presenta lavori programmati di cartongesso, opere murarie,
posa di piastrelle, tinteggiatura, finiture e automazione tapparelle. Le aree
Supabase per clienti, tecnici e amministratori restano disponibili come
funzionalita applicative separate dal percorso commerciale pubblico.

## Documentazione

- [Indice documentazione](docs/README.md)
- [Riposizionamento e route pubbliche](docs/SITE_REPOSITIONING.md)
- [Sicurezza e debito tecnico](docs/SECURITY_AND_TECH_DEBT.md)
- [Regole di progetto](docs/PROJECT_RULES.md)
- [Workflow correnti](docs/WORKFLOWS.md)
- [Checklist pre-deploy](docs/SMOKE_TEST_CHECKLIST.md)
- [Infrastruttura e deploy](docs/INFRASTRUCTURE_DEPLOYMENT.md)

## Stack

- Next.js 16.2.12 con App Router e React 19.2.8.
- TypeScript strict.
- Tailwind CSS 4 e componenti Radix/Shadcn.
- Supabase per PostgreSQL, Auth, Storage e Realtime.
- Google Gemini per funzioni interne dell'area tecnico.
- Sentry, Vercel Analytics, Speed Insights e Microsoft Clarity.
- Capacitor per l'app Android interna.

## Runtime

Il progetto usa Node.js 24.15 LTS. Usare `.nvmrc` oppure una runtime compatibile
con il vincolo `engines` di `package.json`.

```bash
npm install
npm run dev
```

## Comandi principali

```bash
npm run lint
npm run audit
npm test -- --run
npm run build
npm start
npm run security:test
npm run test:ai
npm run sonar:check
```

`npm run build` genera il bundle standalone e vi copia gli asset pubblici.
`npm start` avvia esattamente quel bundle.

## Stato pre-deploy

Alla verifica del 27 luglio 2026:

- lint e TypeScript superati;
- `npm audit` con 0 vulnerabilita note;
- 13 test unitari su 13 superati;
- build di produzione superata;
- 5 test di sicurezza su 5 superati;
- controllo desktop/mobile di Home e Privacy superato.

La suite AI legacy e Sonar non consentono di dichiarare debito tecnico zero.
Risultati, motivazioni e azioni sono tracciati in
`docs/SECURITY_AND_TECH_DEBT.md`.
