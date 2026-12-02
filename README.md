# Attività di debate

Piccole web app statiche per le attività di debate in classe, pubblicate con GitHub Pages. I dati stanno su Firebase (progetto `debate-attivita-vico`), non in questo repository.

| Attività | Studenti | Regia |
|---|---|---|
| Quattro angoli | [`/quattro-angoli/`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/) | [`/quattro-angoli/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/regia.html) |

Ogni attività sta in una propria cartella; l’elenco è in `index.html` alla radice.

## Regole di Firestore

`firebase.json` punta a `quattro-angoli/firestore.rules`. Il deploy sostituisce **tutte** le regole del progetto: quando si aggiunge un’attività che usa Firestore, unire le regole in un solo file prima di pubblicare.

```bash
firebase deploy --only firestore:rules
```
