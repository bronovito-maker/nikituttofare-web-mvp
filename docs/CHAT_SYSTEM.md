# Sistema chat e AI

Ultimo aggiornamento: 27 luglio 2026.

## Stato

La chat cliente con categorie emergenza e price gate e un sistema legacy. La
route pubblica `/chat` e stata eliminata e redirige a `/#contact`. Non deve
essere descritta come parte del percorso commerciale corrente.

Le tabelle `tickets` e `messages`, le API correlate e le aree autenticare
restano nel codice per funzionalita interne e possibili evoluzioni.

## Regole da preservare nel codice legacy

Se il flusso ticket viene utilizzato:

1. non raccogliere indirizzo, telefono o email prima dell'accettazione della
   stima prevista dal flusso;
2. mostrare sempre un intervallo e non promettere costo zero;
3. mantenere i guest in `pending_verification`;
4. non notificare i tecnici prima della verifica;
5. validare input e autorizzazioni lato server;
6. conservare RLS e separazione dei client Supabase.

Queste regole sono difese in profondita per dati e funzionalita legacy, non una
descrizione dell'offerta pubblica.

## AI interna attiva

Google Gemini e utilizzato in tre route dell'area tecnico:

- `/api/technician/assistant`
- `/api/technician/inventory/smart-match`
- `/api/technician/inventory/voice-parse`

Le route usano ancora il pacchetto `@google/generative-ai`. La migrazione al
nuovo SDK deve avvenire insieme a test d'integrazione e alla verifica dei
modelli disponibili.

## Qualita AI

La suite storica misura scenari emergenza non piu rappresentativi:

- risultato generale: 91 su 171, pari al 53,2%;
- scenari emergenza: 25 su 40, pari al 62,5%;
- errori tecnici di esecuzione: 0.

Questi risultati non sono un via libera funzionale. Prima di riattivare una
chat pubblica occorre definire un nuovo contratto conversazionale, riscrivere
dataset e assert, quindi raggiungere la soglia concordata.
