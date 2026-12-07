# Sprint SEO settimana 1 — 7 dicembre 2026

## Repository e obiettivo

Repository verificato: `git@github.com:bronovito-maker/nikituttofare-web-mvp.git`.
Checkout: `/Users/bronovito/Documents/Sviluppo-AI/Progetti-Web/nikituttofare-web-mvp`, branch iniziale `main`, checkout inizialmente pulito; modifiche raccolte nel branch locale `seo/settimana-1-2026-12-07`.
Piano recuperato dalla chat “Analisi SEO locale”. Priorità commerciale: Rimini/Riccione, ristrutturazioni e cartongesso. Nessun deploy, push o modifica al foglio.

## Fonte dati e limiti

Foglio: https://docs.google.com/spreadsheets/d/1NyoK940cjHXG6hKimCX9To2yF_nKt3a2FyOHNifzM6A/edit
Lette metadata e schede `GSC - Query`, `GSC - Pagine`, `GA4 - Pagine`, intervalli A1:H55.
GSC copre 5 settembre–3 dicembre 2026: admin-access 69 impressioni/1 clic; cartongesso Rimini 38 impressioni, posizione 25,82; GA4 riporta 9 sessioni sulle tre pagine e 0 eventi chiave. I report aggregati separati NON dimostrano l'associazione query-URL né l'indicizzazione attuale.
Nessun connettore Search Console/GA4 disponibile: proprietà, stream, eventi chiave, Enhanced Measurement, DebugView e URL Inspection restano da verificare con accesso autenticato.

## Admin e autenticazione

Prima: `/admin-access` pubblico come modulo OTP, senza noindex, canonical ereditato dalla home. Assente dalla sitemap già prima dell'intervento.
Modifica: layout server con `noindex, nofollow` e canonical rimosso. Robots lascia scansionare la pagina affinché Google possa leggere noindex; nessun Disallow che ne impedisca la lettura.
HTTP locale: `/admin` anonimo → 307 `/admin-access`; ingresso → 200 con noindex.
L'autenticazione usa Supabase OTP, callback e controlli server. Nessuna email OTP inviata durante i test.
**Problema di autorizzazione da risolvere prima del rilascio:** proxy.ts e lib/actions/jobs-actions.ts accettano anche `user.user_metadata.role === 'admin'`. User metadata non è una fonte affidabile per autorizzazioni; usare ruoli gestiti lato server e verificare RLS/ownership. Le azioni admin legacy usano invece un controllo email. Il solo redirect anonimo non dimostra l'isolamento tra utenti. Auth e RLS non sono state modificate in questo sprint.

## GA4, consenso e conversioni

ID esistente: G-5HD3K53RNP, proprietà non verificata in dashboard.
Prima: GA ritardato e bloccato dalle due CSP; consenso accettato implicitamente, banner disabilitato e stato duplicato.
Modifiche:
- CSP nel proxy e in Next: consentiti script GTM e raccolta GA su www/region1, mantenendo le altre restrizioni.
- Consenso iniziale negato per analytics/marketing; unica fonte nel provider, banner riattivato, ripristino prudente di dati non validi, pulsante preferenze nel footer.
- GA caricato soltanto in produzione e con consenso, esclusivamente su home/privacy; disabilitato alla revoca e nelle aree interne.
- Page view esplicita a cambio pagina, senza query string; send_page_view automatico disabilitato nella configurazione.
- Eventi `whatsapp_click` e `phone_click` su tutti i link pubblici corrispondenti; nessun testo WhatsApp, telefono o parametro URL inviato.
- Non emessi `generate_lead`/`quote_request`: non esiste un form pubblico con conferma di invio. Un clic apre un canale, non certifica un contatto o preventivo ricevuto.

In GA4 occorre verificare stream e raccolta, disattivare eventuali page_view da cronologia in Enhanced Measurement se duplicano quelle esplicite, decidere quali clic segnare come eventi chiave. Verificare revoca e cookie esistenti in browser reale. I clic misurano intenzione, non chiamate risposte o messaggi inviati.

## Sitemap, canonical e indicizzazione

Sitemap corretta per l'architettura attuale: home e privacy. Rimossa la copia statica public/robots.txt, mantenuto app/robots.ts come fonte unica.
Privacy ora ha canonical su `/privacy`; home resta sul dominio www HTTPS.
Produzione letta senza modificarla: home/privacy/admin-access rispondono 200; privacy e admin-access avevano canonical home; `/admin` conduce al login; sitemap non contiene admin.
`/rimini/cartongesso` è un redirect permanente verso home: le pagine locali del vecchio piano non sono attualmente pagine commerciali autonome. Non sono state reintrodotte perché le regole del repository prescrivono home/privacy e redirect legacy.
La presenza nei risultati Google e il canonical selezionato richiedono URL Inspection. Dopo un rilascio autorizzato: richiedere ricrawl admin-access e privacy; eventuale rimozione temporanea admin solo come misura complementare al noindex.

## Test e limiti prima del rilascio

Test automatici: sitemap/metadati/CSP, consenso reale con banner e revoca, GA senza consenso/con consenso/revoca/esclusione admin e assenza di dati personali.
Controlli HTTP locali: admin anonimo 307, login noindex, canonical privacy, redirect legacy 301, sitemap/robots 200; API tickets e n8n senza autorizzazione 401 e nessun payload script riflesso.
Non eseguita la suite completa security:test sul database collegato: crea utenti e ticket tramite service role. Nessun database di test isolato verificato; isolamento cross-user/RLS resta da provare prima del rilascio. I controlli locali sono una verifica parziale, non un penetration test completo.
Audit npm delle dipendenze di produzione: 16 vulnerabilità (4 critiche, 10 alte, 2 moderate). Nessun aggiornamento automatico effettuato; richiedono analisi e correzione dedicata.
Runtime disponibile Node 26.5.1; target repository Node 24.15 LTS: ripetere CI sul runtime target. Sonar e GA DebugView non verificati.

## Prossime azioni concrete

1. Risolvere autorizzazione basata su user_metadata e vulnerabilità dipendenze, verificando accessi anonimo/utente/admin su database isolato.
2. Verificare in GA4 ID stream, ricezione page_view e clic, assenza duplicati, eventi chiave e consenso/revoca.
3. Search Console: esportare dimensioni QUERY + PAGE nello stesso report per ristrutturazioni/cartongesso e varianti Rimini/Riccione; verificare home, privacy, admin-access e vecchi URL con URL Inspection.
4. Solo dopo autorizzazione al deploy: pubblicare correzioni, validare produzione, richiedere ricrawl.
5. Sprint contenuti successivo: decidere architettura locale e aggiornarne le regole prima di creare pagine; raccogliere casi reali di cartongesso e ristrutturazione a Rimini/Riccione.

## Esito finale verificato

- ESLint: superato senza errori o warning.
- TypeScript: superato dopo rigenerazione dei tipi Next.
- Vitest: 23 test superati su 23, 8 file.
- Build standalone: superata, 48 route generate.
- Browser sulla build locale: banner funzionante, accettazione e revoca persistite, flag GA disabilitato dopo rifiuto, script e coda page_view presenti dopo consenso; nessun errore JavaScript applicativo rilevato nel flusso. La ricezione effettiva nei server Google non è stata certificata.
- Audit dipendenze: NON superato, 16 vulnerabilità di produzione.
- Penetration test completo/RLS: non eseguito; controlli HTTP anonimi e CSP parziali superati.
- Nessun deploy, commit o push effettuato.

## Completamento tecnico prima del rilascio

- Le pagine e le azioni amministrative richiedono un ruolo admin in `app_metadata` oppure l'account titolare con email confermata. Le azioni della chat admin verificano la sessione prima di usare il client di servizio.
- La migrazione `20261207000000_admin_authorization.sql` applica la stessa regola alle policy di lavori e allegati. Le nuove iscrizioni ricevono il ruolo base e gli utenti ordinari non possono cambiare il ruolo del proprio profilo.
- La migrazione è stata verificata su PostgreSQL isolato con uno schema minimo e una policy equivalente a quella del registro lavori. Prima di applicarla alla proprietà reale, verificare gli account admin aggiuntivi e trasferire nel metadato gestito dal server soltanto le assegnazioni approvate. Lo script `supabase/scripts/promote_admin.sql` segue il nuovo criterio.
- L'audit npm aggiornato riporta zero criticità o segnalazioni alte e cinque moderate nella catena di dipendenze Sentry/glob. L'override di glob è stato scartato perché la versione corretta richiede una versione di path-scurry che il registro consultato non offre.
- Il browser integrato richiede l'accesso Google per leggere la proprietà Search Console. L'associazione query–URL e la verifica di ricezione in GA4 sono ancora aperte.
- Verificati con Node 24.15.0 la build standalone, il controllo TypeScript della build e 24 test. Lint senza errori, con un avviso sulla navigazione nel vecchio hook chat.
- Sulla build aggiornata, il controllo HTTP locale conferma il redirect anonimo di /admin, il codice 401 delle due API amministrative, il noindex, il canonical privacy e l'esclusione dell'ingresso admin dalla sitemap.
- La migrazione resta locale. Nessun deploy o aggiornamento del database di produzione.


## Verifica delle proprietà Google — 7 dicembre 2026

Search Console, proprietà di dominio nikituttofare.com, ricerca Web dal 6 settembre al 5 dicembre 2026. Totale proprietà: 48 clic, 1.097 impressioni, CTR 4,4%, posizione media 9,3. Per l'incrocio sono stati usati filtri Query «contiene» e la scheda Pagine.

| Filtro query | URL mostrato da Google | Impressioni | Clic |
| --- | --- | ---: | ---: |
| cartongesso rimini | /admin-access | 38 | 0 |
| cartongesso rimini | / | 1 | 0 |
| ristrutturazioni rimini | / | 14 | 0 |
| cartongesso riccione | Nessun dato nel rapporto | — | — |
| ristrutturazioni riccione | Nessun dato nel rapporto | — | — |

- Controllo URL: la home è indicizzata e Google seleziona la home come canonical. Anche /admin-access è indicizzato: dichiarava la home, ma Google seleziona /admin-access. Ultima scansione admin 5 dicembre; indicizzazione consentita nella versione rilevata. /privacy risulta sconosciuta a Google.
- Il report Sitemap conserva due invii di febbraio: www letto il 25/02 con 103 URL, senza www letto il 18/02 con 93 URL. Questi contatori sono quelli delle letture mostrate da Search Console. Dopo il rilascio, reinviare la sitemap HTTPS con www e controllare che venga riletta con due URL.
- GA4, proprietà nikituttofare, stream web NTF: ID G-5HD3K53RNP, corrispondente al codice. GA4 mostra assenza di dati nelle ultime 48 ore. Negli ultimi 28 giorni compaiono first_visit, page_view, scroll e session_start; nessun evento dedicato WhatsApp o telefono.
- La misurazione avanzata ha abilitato eventi di page view sui cambi della cronologia del browser. Coordinare la disattivazione di quella singola opzione con il rilascio del tracciamento esplicito, poi verificare un solo page_view a navigazione e un solo evento per clic con consenso.
- Priorità: pubblicare il noindex con autorizzazione, far rileggere /admin-access e reinviare la sitemap canonica. In parallelo preparare una sezione cartongesso più riconoscibile sulla home con lavori reali nell'area Rimini/Riccione e misurare se la home assorbe le impressioni; valutare una pagina dedicata in base ai nuovi dati.
- Le impostazioni Google sono state consultate in sola lettura. Rilascio, aggiornamento database, reinvio sitemap e convalida dei nuovi eventi in produzione restano da fare.

## Rilascio del 7 dicembre 2026

- Produzione Vercel sul commit f67d489, pubblicato da main. Verificati risposte HTTP, noindex admin, canonical privacy, sitemap, robots, redirect legacy, API amministrative protette e CSP GA4.
- Migrazione 20261207000000 applicata e registrata. Il titolare verificato è l'unico amministratore. Il secondo profilo è stato ricondotto al ruolo utente su conferma del titolare.
- Search Console ha accettato il reinvio della sitemap canonica. Il test URL pubblicato di /admin-access rileva il noindex. Google disabilita la richiesta di indicizzazione per la pagina; resta da controllare la rimozione dall'indice dopo la scansione ordinaria.
- Nel report GA4 in tempo reale sono comparsi page_view e whatsapp_click dopo il collaudo con consenso analitico. Il clic telefono resta da confermare nel report con un uso reale. La configurazione GA4 è stata lasciata intatta.
- La build approvata aveva cinque segnalazioni moderate nella catena Sentry/glob e nessuna alta o critica. Il controllo dei permessi è stato eseguito con PostgreSQL isolato, verifica di configurazione e smoke test HTTP, senza eseguire sul database di produzione la suite che crea utenti e record.

## Avvio settimana 2

Lint dei file modificati e build completati. Nell’HTML generato il collegamento dalla scheda del servizio punta al titolo del lavoro di Rimini.

- Bozza sul branch locale seo/settimana-2-cartongesso: evidenziato il servizio cartongesso a Rimini e Riccione e collegato il caso reale del ribassamento a Rimini dalla scheda del servizio.
- Dopo il prossimo rilascio, confrontare con periodicità settimanale le impressioni della home per cartongesso e ristrutturazioni, i clic WhatsApp e telefono, e lo stato di /admin-access. Usare il periodo precedente come riferimento e tenere separate Rimini e Riccione.
- Base di partenza Search Console: cartongesso Rimini 39 impressioni di cui una sulla home; ristrutturazioni Rimini 14 impressioni sulla home. Per Riccione, report senza dati sui due filtri.
