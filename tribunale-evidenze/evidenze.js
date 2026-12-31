// La tesi, le cinque evidenze e la classifica del docente. Per cambiare l’esercizio basta modificare questo file.
export const TESI = "Leggere su carta aiuta a capire i testi meglio che leggere su uno schermo.";

export const EVIDENZE = [
  { lettera: "A", breve: "La cugina", testo: "Mia cugina dice che quando studia sul tablet si distrae sempre e non si ricorda niente." },
  { lettera: "B", breve: "Il caso svedese", testo: "Nel 2023 la Svezia ha deciso di tornare a investire sui libri di testo stampati nelle scuole, dopo anni di forte digitalizzazione." },
  { lettera: "C", breve: "Lo studio norvegese", testo: "Uno studio norvegese del 2013 su 72 studenti di 15-16 anni ha trovato che chi aveva letto i testi su carta li aveva capiti meglio di chi li aveva letti sullo schermo." },
  { lettera: "D", breve: "Il calciatore", testo: "Un famoso calciatore ha dichiarato in un’intervista che i libri di carta sono insostituibili." },
  { lettera: "E", breve: "La meta-analisi", testo: "Una meta-analisi del 2018 ha riunito 54 studi con oltre 170.000 partecipanti: in media la comprensione è migliore su carta, soprattutto con i testi informativi e quando il tempo è limitato." }
];

// Dalla più forte alla più debole (indici di EVIDENZE), con il perché.
export const SOLUZIONE = [
  { indice: 4, perche: "Molti studi, moltissimi partecipanti, e misura proprio la comprensione: è il tipo di evidenza più solido." },
  { indice: 2, perche: "Pertinente e scientifico, ma su un campione piccolo: da solo prova poco, insieme ad altri conta." },
  { indice: 1, perche: "Un caso reale, ma è una decisione politica: mostra che un Paese ha preso sul serio il problema, non che la tesi è vera." },
  { indice: 3, perche: "Famoso, ma senza competenza sul tema: è un appello all’autorità sbagliata." },
  { indice: 0, perche: "Un aneddoto: un solo caso, non verificabile, e il problema potrebbe essere la distrazione, non lo schermo." }
];

export const CRITERI = [
  { nome: "Fonte", domanda: "Chi lo dice? Ha competenza su questo tema?" },
  { nome: "Pertinenza", domanda: "Dimostra proprio la tesi, o qualcosa di vicino?" },
  { nome: "Rappresentatività", domanda: "Su quante persone, in quante situazioni?" },
  { nome: "Attualità", domanda: "È ancora valido oggi?" }
];
