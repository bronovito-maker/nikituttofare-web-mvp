# Riposizionamento del sito

Ultimo aggiornamento: 27 luglio 2026.

## Obiettivo

NikiTuttoFare non viene piu presentato come piattaforma di pronto intervento
H24. Il sito pubblico promuove lavori programmati di modifica, ripristino e
finitura per abitazioni, seconde case, piccoli locali e strutture ricettive
nell'area di Riccione, Rimini e localita vicine.

## Servizi pubblici

- Cartongesso, controsoffitti, velette, pareti, nicchie e ripristini.
- Opere murarie, tracce, chiusura fori, intonaci e ricostruzione di spigoli.
- Posa di piastrelle e rivestimenti su superfici contenute.
- Preparazione superfici, tinteggiatura e finiture.
- Automazione e manutenzione meccanica delle tapparelle.
- Manutenzioni programmate raggruppate in un'unica uscita.

Le lavorazioni elettriche o soggette a certificazione sono affidate a
professionisti abilitati. Il sito non promette reperibilita H24, pronto
intervento, prezzo fisso o esecuzione immediata.

## Percorso commerciale

1. Il cliente chiama oppure invia su WhatsApp zona, descrizione, foto e misure.
2. Niki verifica che il lavoro rientri nei servizi disponibili.
3. Quando necessario viene organizzato un sopralluogo.
4. Il preventivo chiarisce lavorazioni, materiali, tempi, condizioni ed
   esclusioni.
5. L'intervento viene programmato e completato con protezione degli ambienti e
   pulizia finale.

Non esiste piu un listino pubblico. Il prezzo dipende da misure, stato delle
superfici, accessibilita, materiali, protezioni e finitura richiesta.

## Pagine pubbliche e sitemap

La sitemap contiene:

- `/`
- `/privacy`
- le pagine locali basate su lavori reali in `lib/local-work.ts`

Le aree `/admin`, `/dashboard`, `/technician` e le API sono funzionali ma non
fanno parte del percorso pubblico indicizzato.

## Redirect legacy

I redirect permanenti conservano link e segnali SEO senza mostrare pagine
obsolete:

| Vecchia route | Destinazione |
| --- | --- |
| `/about` | `/#about` |
| `/business` | `/` |
| `/chat` | `/#contact` |
| `/contact` | `/#contact` |
| `/handyman` | `/` |
| `/indice-zone` | `/#areas` |
| `/login` | `/` |
| `/prezzi` | `/#method` |
| `/servizi` | `/#services` |
| vecchi URL citta e citta/servizio non riattivati | `/` |

I file delle vecchie pagine sono stati eliminati. Il redirect resta nel proxy
per evitare errori 404 da link esterni, preferiti o risultati di ricerca.

