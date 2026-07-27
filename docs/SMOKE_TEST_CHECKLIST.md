# Checklist smoke test pre-deploy

Ultimo aggiornamento: 27 luglio 2026.

## Sito pubblico

1. Aprire `/` a 1280 px e 390 px.
2. Verificare header, menu mobile, sezioni e CTA telefono/WhatsApp.
3. Controllare che non esista overflow orizzontale.
4. Verificare il caricamento di `/team-photo.png` tramite Next Image.
5. Aprire `/privacy` e verificare contenuto e link.
6. Controllare che console browser e server non contengano errori.

## SEO e redirect

1. `GET /robots.txt` deve rispondere correttamente.
2. `/sitemap.xml` deve contenere soltanto Home e Privacy.
3. Canonical e metadata devono usare `https://www.nikituttofare.com`.
4. `/prezzi` deve redirigere a `/#method`.
5. `/servizi` deve redirigere a `/#services`.
6. `/chat` e `/contact` devono redirigere a `/#contact`.
7. Una vecchia route citta/servizio deve redirigere alla Home.

## Autenticazione e aree private

1. Un visitatore anonimo su `/dashboard` deve essere rimandato alla Home.
2. Un visitatore anonimo su `/admin` deve essere rimandato ad `/admin-access`.
3. Un utente non admin non deve accedere ad `/admin`.
4. Un tecnico autenticato deve accedere a `/technician/dashboard`.
5. Un cliente non tecnico deve essere respinto dalle route tecnico protette.
6. Verificare logout e callback Supabase.

## Sicurezza e qualita

```bash
npm run audit
npm test -- --run
npm run build
npm start
npm run security:test
```

Eseguire inoltre `npm run test:ai` quando vengono modificate funzioni Gemini e
`npm run sonar:check` in CI con `SONAR_TOKEN`.
