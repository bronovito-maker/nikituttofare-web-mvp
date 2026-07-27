# Monitoraggio sicurezza upstream

Ultimo aggiornamento: 27 luglio 2026.

Lo stato completo e mantenuto in `SECURITY_AND_TECH_DEBT.md`.

## Stato corrente

- `npm audit`: 0 vulnerabilita note.
- Dipendenze transitive vulnerabili corrette tramite aggiornamenti e override
  mirati.
- Dipendenze inutilizzate o deprecate rimosse.
- Node.js target: 24.15 LTS.

## Versioni intenzionalmente vincolate

- ESLint 9.39.5: ESLint 10 non e ancora compatibile con i plugin/parser
  richiesti dalla configurazione Next.js corrente.
- TypeScript 6.0.3: TypeScript 7 non e ancora supportato dalla toolchain
  TypeScript-ESLint installata.

## Controllo periodico

```bash
npm outdated
npm audit
npm run audit
npm test -- --run
npm run build
```

Gli override vanno rimossi quando il pacchetto padre incorpora direttamente la
versione corretta. Non usare `npm audit fix --force` senza verificare peer
dependency, build e suite completa.
