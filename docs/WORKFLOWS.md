# Workflow correnti

Ultimo aggiornamento: 17 agosto 2026.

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

## Registro lavori admin

La pagina `/admin/jobs` e il registro operativo principale:

- i lavori sono sempre ordinati per `data_lavoro`, con le date mancanti in
  fondo e `created_at` come criterio secondario;
- i filtri di stato coprono Preventivo, In attesa, Programmato, In corso,
  Completato e Rifiutato;
- ricerca testuale, categoria e verso dell'ordinamento possono essere
  combinati;
- stato, categoria e ordinamento sono riportati nell'URL, cosi i link filtrati
  restano condivisibili e funzionano anche dalla Dashboard;
- lo stato del lavoro puo essere aggiornato direttamente da tabella desktop o
  card mobile.

Aprendo un lavoro o il form di creazione, l'admin memorizza in sessione URL,
filtri, ricerca, contenitore di scroll, riga visibile e relativo offset. Il
ritorno tramite pulsante dell'interfaccia o back del browser ripristina lo
stesso punto senza reload completo. Dopo la creazione, la route del form viene
sostituita dal dettaglio: il back non riapre un modulo gia inviato ma torna alla
lista nel punto di partenza.

L'area amministrativa espone il manifest installabile `NTF Admin`. Su Android
aprire `/admin`, usare **Aggiungi a schermata Home** dal menu del browser e
rimuovere prima eventuali vecchi collegamenti creati dalla Home pubblica.
L'app installata parte da `/admin`; se la sessione e scaduta, il proxy conduce
correttamente ad `/admin-access`.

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
