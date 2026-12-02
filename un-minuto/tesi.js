// Le mosse e le tesi: la numerazione delle tesi è quella delle carte stampate.
export const MOSSE = [
  "Ridefinisci", "Concedi e ribalta", "Il difetto è un pregio", "Fai i conti",
  "Guarda l’alternativa", "Cambia scala", "Parla a chi ascolta", "Racconta una scena"
];
// Le descrizioni delle mosse, come sul foglio delle regole e sulle carte.
export const DESCRIZIONI_MOSSE = [
  "Cambia il significato di una parola chiave della tesi.",
  "Ammetti l’obiezione più ovvia, poi trasformala in un vantaggio.",
  "Prendi il lato negativo e mostra che è il punto di forza.",
  "Usa numeri semplici e verificabili, anche fatti al momento.",
  "Non difendere la tesi: mostra che il contrario è peggio.",
  "Sposta lo sguardo dal singolo alla società, o dal giorno alla vita.",
  "Mostra il vantaggio concreto per le persone in aula.",
  "Fai immaginare una situazione precisa, con dettagli."
];
const M = Object.fromEntries(MOSSE.map((m, i) => [m, i]));

export const TESI = [
  ["Il lunedì è il giorno migliore della settimana.", "Il difetto è un pregio"],
  ["Sarebbe meglio un giorno libero ogni tre, invece del fine settimana.", "Fai i conti"],
  ["Le code sono un’invenzione geniale.", "Guarda l’alternativa"],
  ["Il traffico è una benedizione.", "Cambia scala"],
  ["Le piante grasse sono l’animale domestico perfetto.", "Guarda l’alternativa"],
  ["Annoiarsi è l’attività più utile che esista.", "Concedi e ribalta"],
  ["Le zanzare meritano rispetto.", "Ridefinisci"],
  ["Perdere è meglio che vincere.", "Concedi e ribalta"],
  ["La scuola dovrebbe cominciare alle 6 del mattino.", "Racconta una scena"],
  ["Gli smartphone dovrebbero avere lo schermo in bianco e nero.", "Parla a chi ascolta"],
  ["I calzini spaiati sono una scelta di stile superiore.", "Ridefinisci"],
  ["Un’ora di silenzio obbligatorio al giorno, in tutta la città.", "Racconta una scena"],
  ["Le scale sono meglio dell’ascensore.", "Parla a chi ascolta"],
  ["Bisognerebbe tornare a scrivere lettere a mano.", "Racconta una scena"],
  ["La verifica a sorpresa è un regalo.", "Il difetto è un pregio"],
  ["Le formiche sono più civili degli esseri umani.", "Cambia scala"]
].map(([testo, mossa], i) => ({ numero: i + 1, testo, mossa: M[mossa] }));
