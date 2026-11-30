# Asset

Metti qui immagini, loghi, icone e materiali di comunicazione.

Regole semplici:

- **Formati**: SVG per loghi e icone, WebP/AVIF per le foto, PNG solo se serve trasparenza.
- **Nomi**: minuscolo, senza spazi, con trattini (`logo-citta.svg`, `poster-quartiere.webp`).
- **Peso**: ogni immagine sotto ~300 KB se possibile. Comprimi prima di committare.
- **Licenza**: carica solo immagini di cui hai i diritti. Indica la fonte in `CREDITS.md`.
- **No dati personali**: niente foto di persone riconoscibili senza consenso scritto.

I dati demo in `data/projects.js` usano immagini hotlinkate da Unsplash: vanno bene per un prototipo, ma per un sito reale è meglio scaricarle qui e servire i file in locale.

## Sticker QR

Lo sticker con il QR del prototipo originale **non è incluso**: conteneva un QR non valido e un dominio inesistente. Quando avrai l'URL definitivo, genera un QR vero (es. `qrencode -o qr.png "https://tuosito.it"`) e **provalo con il telefono** prima di stamparlo.
