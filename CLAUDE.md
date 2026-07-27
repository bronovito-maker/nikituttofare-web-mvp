# CLAUDE.md

Le istruzioni operative canoniche del repository sono in `AGENTS.md`.

Prima di lavorare sul progetto leggere inoltre:

- `docs/SITE_REPOSITIONING.md` per offerta, pagine e redirect pubblici;
- `docs/SECURITY_AND_TECH_DEBT.md` per sicurezza, dipendenze e limiti noti;
- `docs/PROJECT_RULES.md` per stack e convenzioni;
- `docs/WORKFLOWS.md` per i flussi correnti.

Il sito pubblico promuove lavori programmati di cartongesso, muratura,
piastrelle, tinteggiatura, finiture e tapparelle. Non reintrodurre il vecchio
posizionamento H24, la pagina prezzi o la chat AI pubblica.

Runtime target: Node.js 24.15 LTS.

```bash
npm run audit
npm test -- --run
npm run build
npm run security:test
```

Non dichiarare zero debito tecnico: verificare sempre il registro in
`docs/SECURITY_AND_TECH_DEBT.md`.
