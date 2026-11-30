# 🌿 OpenGreenCity

**OpenGreenCity** è un modello aperto (template) per creare la piattaforma civica della tua città: un registro pubblico dove i cittadini segnalano problemi, propongono progetti di sostenibilità urbana e seguono quello che succede — con la stessa logica di un repository: tutto tracciabile, tutto pubblico.

> An open civic-tech template for your city: a public register of urban sustainability projects, issues and proposals. Fork it, rename it, make it yours.

Nato a Napoli come *MakeNapoliGreen*, ora è un progetto pensato per essere **adottato da qualsiasi città**.

---

## ⚠️ Stato del progetto

Questo repository è un **prototipo funzionante e un template**, non un servizio in produzione.

- I progetti, i numeri e le segnalazioni presenti nel sito sono **dati dimostrativi**.
- Il team mostrato in *Chi Siamo* è **illustrativo** (è dichiarato anche nel sito).
- I form (`/api/issues`, `/api/feedback`) funzionano solo se il database è configurato (vedi [docs/DEPLOY.md](docs/DEPLOY.md)).

Se stai cercando "il servizio ufficiale della città X", non è questo: questo è lo strumento con cui qualcuno può costruirlo.

---

## 🚀 Avvio locale

Non serve installare niente per vedere il sito: è HTML/CSS/JS puro.

```bash
git clone https://github.com/Antonight1/OpenGreenCity.git
cd OpenGreenCity
python3 -m http.server 8000
# apri http://localhost:8000
```

> Apri sempre via `http.server` e non con doppio clic sul file: alcune pagine usano fetch e parametri `?id=`.

---

## 🧱 Struttura

```
index.html              Homepage
about.html              Missione, team illustrativo, disclaimer, trasparenza
projects.html           Registro progetti (filtri + ricerca)
project.html            Dettaglio progetto (mappa Leaflet)
start.html              Form "proponi un progetto / segnala"
issue.html              Esempio di scheda segnalazione

data/projects.js        Dati dei progetti (demo: Napoli e Campania)
scripts/main.js         Logica condivisa: lingua IT/EN, menu, filtri
scripts/cookie-banner.js
scripts/exit-survey.js  Micro-sondaggio di uscita
styles/main.css         Design system (variabili CSS)

db/schema.ts            Tabelle Postgres (Drizzle ORM)
netlify/functions/      API: /api/issues e /api/feedback
netlify/database/       Migrazioni
docs/                   Guide: personalizzazione, deploy, privacy
.github/                Template per issue e pull request
```

### Stack

- HTML semantico + CSS custom (nessun framework, nessun build step)
- JavaScript vanilla (ES6)
- [Leaflet](https://leafletjs.com/) per le mappe
- Font: Fraunces, Inter, IBM Plex Mono (Google Fonts)
- Backend: Netlify Functions + Postgres via `@netlify/database`, schema con Drizzle ORM

---

## 🏙️ Adottarlo per la tua città

Il sito è pensato per essere copiato e riadattato. La guida completa è in **[docs/PERSONALIZZAZIONE.md](docs/PERSONALIZZAZIONE.md)**; in sintesi:

1. Rinomina il progetto (testi, titoli, footer)
2. Sostituisci i dati demo in `data/projects.js`
3. Aggiorna i testi "Napoli/Campania" nelle pagine
4. Scegli colori e font in `styles/main.css` (variabili CSS in cima)
5. Configura database e form → [docs/DEPLOY.md](docs/DEPLOY.md)
6. Aggiungi una vera informativa privacy → [docs/PRIVACY.md](docs/PRIVACY.md)

Suggerimento: **non forkare direttamente per una città**. Crea un'istanza separata, così puoi aggiornare il template senza perdere le modifiche locali.

---

## 🤝 Come contribuire

Idee, segnalazioni e proposte sono benvenute. Leggi **[CONTRIBUTING.md](CONTRIBUTING.md)**.

- 💡 Hai un'idea o una critica → apri una **Discussion**
- 🐛 Hai trovato un bug → apri una **Issue** (c'è il template)
- 🛠️ Vuoi modificare il codice → apri una **Pull Request**

> Nota onesta: GitHub non è il posto dove sta la maggior parte delle persone. Se usi questo progetto sul territorio, affianca sempre un canale semplice (modulo, WhatsApp, sportello) e fai trascrivere le segnalazioni da qualcuno. La piattaforma non sostituisce la comunità: la organizza.

---

## 🔍 Trasparenza

OpenGreenCity è un progetto indipendente, senza scopo di lucro, **ideato e sviluppato da Antonio Bollito con il supporto di strumenti di intelligenza artificiale**. Il codice è pubblico proprio perché chiunque possa verificarlo, riusarlo o migliorarlo.

- Nessun tracciamento pubblicitario, nessun cookie di profilazione.
- I dati inseriti nei form sono usati solo per gestire segnalazioni e proposte.
- Nessuna affiliazione con partiti, enti pubblici o aziende.

---

## 📄 Licenza

Rilasciato con **GNU Affero General Public License v3.0** — vedi [LICENSE](LICENSE).
Copyright (C) 2026 Antonio Bollito.

In pratica:

- ✅ Puoi usarlo, modificarlo, distribuirlo e anche offrirlo come servizio (anche a pagamento)
- ✅ Puoi adattarlo alla tua città senza chiedere permesso
- ⚠️ Se lo modifichi e lo metti online come servizio, **devi pubblicare il codice modificato** (art. 13 AGPL): le migliorie tornano alla comunità
- ⚠️ Non puoi chiuderlo e rivenderlo come prodotto proprietario

È una licenza pensata per le infrastrutture civiche: resta di tutti, anche quando qualcuno ci costruisce sopra. Il nome e il logo del progetto **non** sono coperti dalla licenza: un fork può usare il codice, ma non presentarsi come l'OpenGreenCity ufficiale.
