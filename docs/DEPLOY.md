# Mettere online il sito

Il sito è statico: qualsiasi hosting va bene. La configurazione prevista è **Netlify**, perché include le funzioni serverless e il database usati dai form.

## Opzione A — solo sito statico (senza form)

1. Trascina la cartella su Netlify Drop, oppure collega il repository
2. Pubblica la root del progetto
3. Fatto: le pagine funzionano, i form no (restituiscono errore)

Utile per mostrare il prototipo, non per raccogliere segnalazioni.

## Opzione B — Netlify + database (form funzionanti)

### 1. Collega il repository

Netlify → *Add new site* → *Import an existing project* → GitHub → scegli il repo.

- **Build command**: lascia vuoto
- **Publish directory**: `.` (la root)
- **Functions directory**: `netlify/functions` (rilevata automaticamente)

### 2. Attiva il database

Nel sito Netlify: *Database* → crea un database Postgres. Netlify inietta la connessione nelle funzioni tramite `@netlify/database`.

### 3. Applica le migrazioni

In locale, con le dipendenze installate:

```bash
npm install
npx drizzle-kit migrate   # applica netlify/database/migrations
```

Se `drizzle-kit` non trova il database, imposta la variabile di connessione indicata da Netlify (di solito `NETLIFY_DB_URL`) nel tuo `.env` locale — **non committarla**.

### 4. Verifica

```bash
curl -X POST https://TUO-SITO.netlify.app/api/feedback \
  -H 'Content-Type: application/json' \
  -d '{"pagina":"test","impressione":5}'
```

Deve rispondere `{"success":true,...}`.

## Dominio personalizzato

Netlify → *Domain management* → aggiungi il dominio → segui i record DNS indicati.

Prima di stamparlo su QR o volantini, verifica che risponda:

```bash
curl -I https://tuodominio.it
```

## Prima di pubblicizzare il sito

- [ ] Form testati davvero (issues + feedback)
- [ ] Informativa privacy pubblicata
- [ ] Dati demo rimossi o dichiarati come tali
- [ ] QR rigenerato con l'URL **definitivo** e testato con il telefono
- [ ] Backup del database attivo
- [ ] Almeno una persona responsabile di rispondere alle segnalazioni

## Costi indicativi

Netlify ha un piano gratuito sufficiente per un progetto di quartiere. Il database gratuito ha limiti di spazio/ore: controlla i limiti correnti prima di lanciare una campagna grossa.

## Nota sulla licenza

Il progetto è distribuito con **AGPL-3.0**. Se modifichi il codice e lo metti online come servizio, devi rendere pubblico il codice modificato. Se lo usi "così com'è", ti basta mantenere le note di copyright e la licenza.

## Alternativa senza Netlify

Le funzioni in `netlify/functions` sono handler `Request → Response` standard (Web API). Puoi portarle su Cloudflare Workers, Vercel, Deno Deploy o un piccolo server Node, cambiando solo il layer di connessione al database (`db/index.ts`).
