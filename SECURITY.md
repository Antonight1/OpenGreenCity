# Sicurezza

Questo è un progetto civico senza budget: la segnalazione responsabile è preziosa.

## Segnalare una vulnerabilità

**Non aprire una issue pubblica** per problemi di sicurezza (es. accesso non autorizzato al database, XSS, esposizione di dati).

Contatta il manutentore in privato:

- Email: *(inserisci qui un indirizzo di contatto)*
- Oppure usa la funzione *Security > Report a vulnerability* di GitHub

Descrivi: cosa hai trovato, come riprodurlo, quale impatto ha. Risponderemo appena possibile.

## Cosa non è una vulnerabilità

- I dati demo presenti nel sito (sono finti per definizione)
- Il fatto che i form siano pubblici (sono pensati per esserlo)
- L'assenza di login (non c'è un'area privata)

## Buone pratiche per chi installa il template

- Non committare mai `.env` o chiavi
- Tieni aggiornate le dipendenze (`npm audit`)
- Applica un rate limit o un captcha se il form diventa bersaglio di spam
- Fai backup del database prima delle migrazioni
