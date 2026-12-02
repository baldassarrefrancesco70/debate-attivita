# Attività di debate

Piccole web app statiche per le attività di debate in classe, pubblicate con GitHub Pages. I dati stanno su Firebase (progetto `debate-attivita-vico`), non in questo repository.

| Attività | Studenti | Regia |
|---|---|---|
| Quattro angoli | [`/quattro-angoli/`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/) | [`/quattro-angoli/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/regia.html) |

La radice (`index.html`) è il **portale Debate**: una scheda per attività, con il pulsante «Avvia» che apre la regia.

## Aggiungere un’attività

1. Creare una cartella con l’attività (es. `/nuova-attivita/`).
2. In `index.html`, nell’elenco `ATTIVITA`, aggiungere un blocco con `titolo`, `tipo`, `descrizione`, `regia` (la pagina che apre il pulsante) e, se c’è, `studenti`.

## Regole di Firestore

`firebase.json` punta a `quattro-angoli/firestore.rules`. Il deploy sostituisce **tutte** le regole del progetto: quando si aggiunge un’attività che usa Firestore, unire le regole in un solo file prima di pubblicare.

```bash
firebase deploy --only firestore:rules
```
