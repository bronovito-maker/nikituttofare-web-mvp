# Workflow correnti

Ultimo aggiornamento: 27 luglio 2026.

## Percorso pubblico

Il sito pubblico non crea piu una richiesta tramite chat AI e price gate.

1. Il cliente consulta servizi, lavori e zone servite nella Home.
2. Contatta direttamente Niki via telefono o WhatsApp.
3. Invia zona, descrizione, foto e misure.
4. Niki verifica pertinenza e fattibilita.
5. Quando necessario viene fissato un sopralluogo.
6. Il preventivo definisce lavorazioni, materiali, tempi, condizioni ed
   esclusioni.
7. L'intervento viene pianificato, eseguito e consegnato.

Non esiste una pagina prezzi attiva. Cartongesso, muratura e finiture vengono
valutati sul lavoro reale.

## Aree applicative

Le aree clienti, tecnici e amministratori restano nel progetto:

- `/dashboard`: area cliente autenticata.
- `/technician`: autenticazione, lavori e inventario tecnico.
- `/admin`: gestione protetta per utenti con ruolo admin.
- `/admin-access`: ingresso privato all'area amministrativa.

Queste route non sono presenti nella sitemap pubblica.

## Ticket e privacy

Lo schema ticket conserva stati, categorie e storico necessari alle aree
interne. Per i guest non verificati:

- lo stato deve restare `pending_verification`;
- non devono partire notifiche operative prima della verifica;
- RLS e controlli autorizzativi devono impedire accessi tra utenti.

## Assegnazione tecnico

I ticket confermati possono essere notificati ai tecnici autorizzati. La presa
in carico deve essere atomica e verificare stato, identita e ruolo per evitare
claim concorrenti o non autorizzati.

## Prezzi legacy

Le vecchie matrici H24 per idraulica, elettricita, fabbro e clima sono
archiviate e non devono alimentare il sito pubblico. Qualunque futura
preventivazione automatica richiede:

- catalogo coerente con i servizi correnti;
- distinzione tra stima e preventivo;
- test dedicati;
- controllo legale e commerciale dei claim;
- aggiornamento di questo documento.
