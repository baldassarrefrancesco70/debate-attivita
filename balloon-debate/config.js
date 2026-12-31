// Configurazione di Balloon debate.

// Firebase e indirizzo del docente sono comuni a tutte le attività: si modificano in ../firebase-config.js.
export { firebaseConfig, EMAIL_DOCENTE } from "../firebase-config.js";

// Regole del gioco
export const PASSEGGERI_PER_MONGOLFIERA = 6;
export const TEMPI = {            // secondi
  giro1: { difesa: 60, accusa: 10 },
  giro2: { difesa: 45, accusa: 30 },
  finale: { difesa: 60 }
};
