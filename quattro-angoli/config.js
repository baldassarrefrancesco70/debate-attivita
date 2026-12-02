// Configurazione — l'unico file da modificare.

// 1. Incolla qui l'oggetto di configurazione della tua app web Firebase
//    (Console Firebase → Impostazioni progetto → Le tue app → Configurazione SDK).
export const firebaseConfig = {
  apiKey: "AIzaSyCVM0f9jXMv7QJZbUymtRwyNCBsSycLnss",
  authDomain: "debate-attivita-vico.firebaseapp.com",
  projectId: "debate-attivita-vico",
  storageBucket: "debate-attivita-vico.firebasestorage.app",
  messagingSenderId: "813052012211",
  appId: "1:813052012211:web:ff02f00d5fb570aff932c6"
};

// 2. L'indirizzo Google con cui accedi alla regia (lo stesso va scritto nelle regole di Firestore).
export const EMAIL_DOCENTE = "francescobaldassarre.docente@convittogbvico.edu.it";

// 3. Gli angoli e le affermazioni.
export const ANGOLI = ["Molto d’accordo", "D’accordo", "In disaccordo", "Molto in disaccordo"];

export const AFFERMAZIONI = [
  "Calzini e sandali insieme sono accettabili.",
  "I messaggi vocali andrebbero vietati.",
  "Meglio vivere senza musica che senza internet.",
  "Fare uno spoiler di una serie tv è imperdonabile."
];
