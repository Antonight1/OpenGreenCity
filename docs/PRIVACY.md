# Privacy — modello di informativa

> ⚠️ Questo è un **modello**, non un parere legale. Prima di raccogliere dati veri, adattalo alla tua situazione e, se il progetto cresce, fai controllare il testo da qualcuno competente (es. un'associazione consumatori, un legale, il Garante privacy).

## Perché serve

I form del sito raccolgono:

| Dato | Dove | Perché |
|---|---|---|
| Nome | `/api/issues` | attribuire la proposta/segnalazione |
| Email | `/api/issues` | ricontattare chi ha segnalato |
| Città / quartiere | `/api/issues` | localizzare il problema |
| Descrizione | `/api/issues` | capire la richiesta |
| Risposte al sondaggio | `/api/feedback` | capire come migliorare il sito |
| Pagina visitata | `/api/feedback` | contestualizzare il feedback |

Sono dati personali: serve una base giuridica (di norma il consenso o l'interesse legittimo), una finalità chiara, un tempo di conservazione e un modo per cancellarli.

## Testo base (da completare)

**Titolare del trattamento**: [NOME E COGNOME / ASSOCIAZIONE], contattabile a [EMAIL].

**Dati raccolti**: nome, indirizzo email, città/quartiere, testo della segnalazione o proposta, risposte facoltative al sondaggio, pagina di provenienza. Non raccogliamo dati di navigazione a fini pubblicitari e non usiamo cookie di profilazione.

**Finalità**: gestire e pubblicare le segnalazioni e le proposte di progetto; ricontattare chi ha inviato un contributo; migliorare il sito.

**Base giuridica**: consenso dell'interessato (art. 6.1.a GDPR) per la pubblicazione dei contributi; interesse legittimo (art. 6.1.f) per la gestione tecnica delle richieste.

**Destinatari**: i contributi pubblicati sono visibili pubblicamente. I dati sono ospitati su [NETLIFY / altro fornitore] e non sono ceduti a terzi per marketing.

**Conservazione**: [es. 24 mesi] dall'ultima interazione, salvo richiesta di cancellazione.

**Diritti**: puoi chiedere accesso, rettifica, cancellazione, limitazione e portabilità scrivendo a [EMAIL]. Puoi proporre reclamo al Garante per la protezione dei dati personali (www.garanteprivacy.it).

**Minori**: il servizio non è rivolto a minori di 14 anni senza consenso di chi esercita la responsabilità genitoriale.

## Da fare tecnicamente

1. Pubblica questa informativa come pagina (`privacy.html`) e linkala nel footer e sotto i form.
2. Aggiungi una **casella di consenso esplicita** prima dell'invio (non basta il testo).
3. Prevedi una procedura di cancellazione: oggi non esiste un endpoint di delete; puoi cancellare manualmente dal database o aggiungerne uno.
4. Non pubblicare l'email di chi segnala: nel registro mostra solo il nome o uno pseudonimo.
5. Tieni un registro delle richieste di cancellazione.

## Nota per il template

Se distribuisci questo progetto ad altre città, **ogni istanza è un titolare autonomo**: chi la installa deve pubblicare la propria informativa. Inserisci un promemoria nel README dell'istanza.
