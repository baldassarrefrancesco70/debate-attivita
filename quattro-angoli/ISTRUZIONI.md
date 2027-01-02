# Quattro angoli — GitHub Pages + Firebase

Due pagine statiche:

- `index.html`: la pagina degli studenti, che si apre dal QR code. Contiene l'affermazione, il nome, l'angolo e il perché.
- `regia.html`: la tua pagina, con accesso Google. Ha due viste:
  - **Lancio**, da proiettare: affermazione, QR code e numero di risposte;
  - **Scelte**: quattro colonne con nomi e motivazioni.

Tutto il resto si fa dal vivo, a voce.

## Configurazione (una volta sola)

1. **Firebase**. Usa un progetto che hai già o creane uno nuovo, poi:
   - **Firestore Database** → crea il database, se non c'è;
   - **Authentication → Metodo di accesso** → abilita **Google**;
   - **Authentication → Impostazioni → Domini autorizzati** → aggiungi `TUONOME.github.io`;
   - **Impostazioni progetto → Le tue app** → aggiungi un'app web, se non c'è, e copia la configurazione.
2. **firebase-config.js** (nella radice del repository, comune a tutte le attività). Incolla la configurazione e scrivi gli indirizzi Google abilitati in `EMAIL_DOCENTI`. Le affermazioni si modificano invece in `quattro-angoli/config.js`.
3. **Regole.** Apri **Firestore → Regole**, incolla il contenuto di `firestore.rules` (nella radice del repository: contiene le regole di tutte le attività), sostituisci l'indirizzo con il tuo e pubblica.
4. **GitHub.** Crea un repository, per esempio `quattro-angoli`, carica i file e attiva **Settings → Pages** sul ramo `main`.

Gli indirizzi diventano:

- studenti: `https://TUONOME.github.io/quattro-angoli/`
- regia: `https://TUONOME.github.io/quattro-angoli/regia.html`

## In classe

1. Apri la regia sul computer del proiettore e accedi con Google.
2. Scegli l'affermazione, oppure scrivine una, e premi **Nuovo giro**. La vista Lancio mostra il QR code.
3. Mentre gli studenti rispondono, il contatore sale. Con **Vedi le scelte** controlli, anche dal telefono, chi ha scelto cosa e perché, e decidi chi mandare in un altro angolo.
4. Con **Chiudi le risposte** blocchi i ritardatari. **Nascondi i nomi** serve se vuoi proiettare le motivazioni senza dire di chi sono.

## Che cosa garantiscono le regole

- Gli studenti possono solo **inviare** una risposta: una per telefono e per giro, solo mentre le risposte sono aperte, con nome fino a 40 caratteri e perché fino a 280.
- Solo tu, con l'indirizzo indicato, puoi leggere le risposte, cancellarle e cambiare l'affermazione.
- Le risposte dei giri precedenti restano in Firestore, nella collezione `risposte`, con il numero del giro: utili per il debriefing. Il pulsante **Elimina tutte le risposte** della regia le cancella tutte, compreso il giro in corso, dopo una conferma.

## Note

- Uno studente che cambia browser può rispondere una seconda volta: in **Vedi le scelte** il pulsante **Elimina** toglie i doppioni.
- Se una risposta non parte, quasi sempre le risposte sono chiuse oppure la configurazione di `firebase-config.js` è sbagliata.
