// Le tre categorie e i testi da smistare. Per cambiare o aggiungere testi basta modificare questo file.
export const CATEGORIE = [
  { nome: "Tesi", def: "Una posizione da dimostrare, senza ragionamento" },
  { nome: "Fatto", def: "Qualcosa che si può verificare" },
  { nome: "Argomento", def: "Una tesi sostenuta da un ragionamento: c’è un «perché»" }
];
const T = 0, F = 1, A = 2;

export const TESTI = [
  { testo: "In Italia l’istruzione è obbligatoria fino a 16 anni.", cat: F,
    nota: "Si può verificare in una fonte ufficiale." },
  { testo: "Le vacanze estive sono troppo lunghe.", cat: T,
    nota: "«Troppo» rispetto a che cosa? È una posizione da dimostrare, ma qui non c’è nessun ragionamento." },
  { testo: "Le vacanze estive dovrebbero essere più brevi, perché in tre mesi senza scuola si dimentica parte di ciò che si è imparato, e chi ha meno aiuto a casa recupera più lentamente.", cat: A,
    nota: "La stessa tesi del testo precedente, ma con un ragionamento: perdita di apprendimento, disuguaglianza nel recupero." },
  { testo: "Il calcio è lo sport più bello del mondo.", cat: T,
    nota: "Un giudizio di valore: in un dibattito si potrebbe difendere, ma servirebbe un ragionamento." },
  { testo: "Alle elezioni per la Camera dei deputati si vota a 18 anni.", cat: F,
    nota: "Verificabile." },
  { testo: "È ovvio che i social fanno male ai ragazzi.", cat: T,
    nota: "Una tesi travestita da fatto: «è ovvio» la fa sembrare certa, ma non aggiunge nessun ragionamento." },
  { testo: "I social fanno male ai ragazzi: lo dicono tutti.", cat: A,
    nota: "C’è un tentativo di ragionamento, ma non regge: «lo dicono tutti» non dimostra nulla. Un argomento può essere debole: lo vedremo con le fallacie." },
  { testo: "Lo smartphone andrebbe vietato in classe, perché ogni notifica interrompe l’attenzione e dopo ogni interruzione serve tempo per tornare concentrati.", cat: A,
    nota: "Tesi e ragionamento, passo per passo: notifica, interruzione, tempo per riconcentrarsi." },
  { testo: "La Terra compie un giro intorno al Sole in circa 365 giorni.", cat: F,
    nota: "Verificabile." },
  { testo: "Leggere romanzi rende le persone migliori.", cat: T,
    nota: "«Migliori» in che senso? Una tesi interessante, ma senza ragionamento." },
  { testo: "Leggere romanzi può rendere più empatici, perché costringe a vedere il mondo dal punto di vista di qualcun altro.", cat: A,
    nota: "Lo stesso tema del testo precedente: il ragionamento spiega come. E il «può» la rende più facile da difendere." },
  { testo: "Gli studenti italiani passano più ore a scuola dei loro coetanei finlandesi.", cat: F,
    nota: "Molti non sanno se è vero, ed è proprio il punto: un fatto è tale perché si può verificare, non perché è vero. Se qualcuno lo contesta, diventa la tesi da dimostrare. Dove andreste a controllarlo?" }
];
