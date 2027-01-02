// Configurazione Firebase comune a tutte le attività (progetto debate-attivita-vico).
// Ogni attività la importa dal proprio config.js.

export const firebaseConfig = {
  apiKey: "AIzaSyCVM0f9jXMv7QJZbUymtRwyNCBsSycLnss",
  authDomain: "debate-attivita-vico.firebaseapp.com",
  projectId: "debate-attivita-vico",
  storageBucket: "debate-attivita-vico.firebasestorage.app",
  messagingSenderId: "813052012211",
  appId: "1:813052012211:web:ff02f00d5fb570aff932c6"
};

// Gli indirizzi Google abilitati alle regie (gli stessi sono scritti in firestore.rules, funzione isDocente).
export const EMAIL_DOCENTI = [
  "francescobaldassarre.docente@convittogbvico.edu.it",
  "amedeomatteucci.docente@convittogbvico.edu.it"
];
