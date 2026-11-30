# Personalizzare il template per la tua città

Questa guida presume che tu abbia già una copia del repository (fork o "Use this template").

## 1. Nome del progetto

Il nome `OpenGreenCity` compare in molti file. Sostituiscilo in modo globale con il nome della tua iniziativa (es. `TorinoVerde`).

```bash
# macOS / Linux
grep -rl 'OpenGreenCity' --exclude-dir=.git . | xargs perl -pi -e 's/OpenGreenCity/Tuonome/g'
```

Poi controlla a mano:

- `index.html`, `about.html`, `projects.html`, `project.html`, `start.html`, `issue.html` (titoli, `<title>`, footer)
- `README.md`, `package.json`
- `scripts/main.js`, `scripts/exit-survey.js`, `styles/main.css` (commenti e chiavi `localStorage`: se cambi `ogc_` in altro, fallo ovunque)

> Le chiavi `localStorage` (`ogc_lang`, `ogc_cookie_consent`, …) possono restare invariate: servono solo a ricordare le preferenze dell'utente.

## 2. Città e quartieri

Cerca le occorrenze di `Napoli` e `Campania`:

```bash
grep -rn 'Napoli\|Campania' --exclude-dir=.git .
```

Le trovi in:

- testi delle pagine (missione, hero, footer)
- `data/projects.js` (quartieri, indirizzi, coordinate `lat`/`lng`)
- meta description

Sostituisci con la tua città. **Attenzione**: non tradurre alla cieca, riscrivi le frasi in modo naturale.

## 3. Dati dei progetti

Tutto sta in `data/projects.js`. Ogni progetto è un oggetto:

```js
{
  id: 'aiuola-bagnoli',        // univoco, usato negli URL (?id=...)
  title: 'Aiuola Bagnoli',
  titleEn: 'Bagnoli Flower Bed',
  city: 'Napoli',
  location: 'Bagnoli, Napoli',
  lat: 40.8176,                 // coordinate per la mappa
  lng: 14.1789,
  category: 'Aiuola',           // Aiuola | Orto Urbano | Pulizia | Piantumazione | Altro
  status: 'Attivo',             // Attivo | Idea | Completato
  description: '...',
  descriptionEn: '...',
  contributors: 8,
  img: 'https://...',           // URL immagine
  tasks: ['...'],
  updates: ['...']
}
```

Per partire: **svuota l'array** e aggiungi i tuoi progetti reali. Le pagine gestiscono già il caso "nessun progetto".

## 4. Colori e font

In cima a `styles/main.css` ci sono le variabili del design system:

```css
:root {
  --basalt: ...;
  --leaf: ...;
  --tufo: ...;
  ...
}
```

Cambia i valori, non i nomi, per non rompere i componenti. I font si caricano da Google Fonts nei `<head>`.

## 5. Form e database

I due endpoint (`/api/issues`, `/api/feedback`) richiedono un database Postgres su Netlify. Se non lo configuri, il sito si naviga ma i form restituiscono errore.

Vedi [DEPLOY.md](DEPLOY.md).

## 6. Privacy

Prima di raccogliere dati veri, pubblica un'informativa. Trovi un modello in [PRIVACY.md](PRIVACY.md).

## 7. Cose da rimuovere prima di andare online

- [ ] Dati demo in `data/projects.js`
- [ ] Team illustrativo in `about.html` (o sostituiscilo con persone reali e consenzienti)
- [ ] Il disclaimer "prototipo concettuale" in `about.html`
- [ ] `exit-survey.js` se non vuoi il sondaggio di uscita
- [ ] Questo file e la documentazione interna, se vuoi un sito "pulito"
