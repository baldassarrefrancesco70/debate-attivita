# Attività di debate

Piccole web app statiche per le attività di debate in classe, pubblicate con GitHub Pages. I dati stanno su Firebase (progetto `debate-attivita-vico`), non in questo repository.

| Attività | Studenti | Regia |
|---|---|---|
| Quattro angoli | [`/quattro-angoli/`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/) | [`/quattro-angoli/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/quattro-angoli/regia.html) |
| Un minuto per convincere | [`/un-minuto/`](https://baldassarrefrancesco70.github.io/debate-attivita/un-minuto/) | [`/un-minuto/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/un-minuto/regia.html) |
| Balloon debate | [`/balloon-debate/`](https://baldassarrefrancesco70.github.io/debate-attivita/balloon-debate/) | [`/balloon-debate/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/balloon-debate/regia.html) |
| Tesi, fatto o argomento? | [`/smistamento/`](https://baldassarrefrancesco70.github.io/debate-attivita/smistamento/) | [`/smistamento/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/smistamento/regia.html) |
| Trova il difetto | [`/trova-il-difetto/`](https://baldassarrefrancesco70.github.io/debate-attivita/trova-il-difetto/) | [`/trova-il-difetto/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/trova-il-difetto/regia.html) |
| Il tribunale delle evidenze | [`/tribunale-evidenze/`](https://baldassarrefrancesco70.github.io/debate-attivita/tribunale-evidenze/) | [`/tribunale-evidenze/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/tribunale-evidenze/regia.html) |
| Carosello delle mozioni | [`/carosello/`](https://baldassarrefrancesco70.github.io/debate-attivita/carosello/) | [`/carosello/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/carosello/regia.html) |
| Oneri e clash | [`/oneri-clash/`](https://baldassarrefrancesco70.github.io/debate-attivita/oneri-clash/) | [`/oneri-clash/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/oneri-clash/regia.html) |
| Che confutazione è? | [`/che-confutazione/`](https://baldassarrefrancesco70.github.io/debate-attivita/che-confutazione/) | [`/che-confutazione/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/che-confutazione/regia.html) |
| Caccia alla fallacia | [`/caccia-fallacia/`](https://baldassarrefrancesco70.github.io/debate-attivita/caccia-fallacia/) | [`/caccia-fallacia/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/caccia-fallacia/regia.html) |
| Team line | [`/team-line/`](https://baldassarrefrancesco70.github.io/debate-attivita/team-line/) | [`/team-line/regia.html`](https://baldassarrefrancesco70.github.io/debate-attivita/team-line/regia.html) |
| Cronometro | — | [`/cronometro/`](https://baldassarrefrancesco70.github.io/debate-attivita/cronometro/) (`?s=60` secondi, `&t=` titolo, `&protetto=30` tempo protetto per le POI) |

La radice (`index.html`) è il **portale Debate**: due pulsanti che aprono `attivita/` (l’elenco delle attività, con «Avvia» per la regia) e `lezioni/` (le slide). Lo stile delle tre pagine è in `portale.css`.

## Aggiungere un’attività

1. Creare una cartella con l’attività (es. `/nuova-attivita/`).
2. In `attivita/index.html`, nell’elenco `ATTIVITA`, aggiungere un blocco con `titolo`, `tipo`, `descrizione`, `regia` (la pagina che apre il pulsante) e, se c’è, `studenti`.
3. Nel `config.js` dell’attività, importare Firebase e l’indirizzo del docente da `../firebase-config.js` (comune a tutte le attività).

## Aggiungere le slide di una lezione

In `lezioni/index.html`, nell’elenco `SLIDE`, aggiungere un blocco con `lezione`, `titolo` e `link` (quello di Presentazioni Google, File > Condividi > Pubblica sul web).

## Regole di Firestore

Tutte le regole del progetto stanno in un solo file, `firestore.rules` alla radice, con una sezione per attività e la funzione `isDocente()` in comune. Il deploy sostituisce **tutte** le regole pubblicate: una nuova attività aggiunge la sua sezione a questo file.

```bash
firebase deploy --only firestore:rules
```
