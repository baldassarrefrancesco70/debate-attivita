// I quattro difetti e gli argomenti da esaminare. Per cambiare o aggiungere argomenti basta modificare questo file.
export const CATEGORIE = [
  { nome: "Manca il ragionamento", def: "C’è la tesi, ma nessuno spiega perché ne segue la conclusione" },
  { nome: "Evidenza debole", def: "La prova non dimostra proprio quella tesi" },
  { nome: "Salto da causa a effetto", def: "Due cose che capitano insieme non sono per forza causa ed effetto" },
  { nome: "Manca il link back", def: "Non torna alla mozione: non dice perché l’argomento conta" }
];
const R = 0, E = 1, C = 2, L = 3;
export const NOMI_ESITO = ["manca il ragionamento", "l’evidenza è debole", "c’è un salto da causa a effetto", "manca il link back"];

export const TESTI = [
  { testo: "Bisognerebbe rendere obbligatoria l’educazione finanziaria a scuola. Molti giovani non sanno che cos’è un tasso d’interesse. Per questo la mozione va sostenuta.", cat: R,
    nota: "C’è un problema (i giovani non sanno) e una soluzione (il corso), ma nessuno spiega perché un corso obbligatorio risolverebbe il problema. Che cosa si impara? Perché a scuola, e perché obbligatorio?" },
  { testo: "Le ore di educazione fisica andrebbero aumentate, perché l’attività fisica migliora la concentrazione. Lo dimostra il fatto che molti campioni olimpici sono stati anche bravi studenti.", cat: E,
    nota: "Il ragionamento c’è, l’evidenza no: che i campioni siano stati bravi studenti non dice nulla sugli studenti comuni. Serve una prova sul legame tra attività fisica e attenzione in classe." },
  { testo: "I videogiochi rendono violenti i ragazzi. Negli ultimi anni le vendite di videogiochi sono cresciute, e sono cresciuti anche gli episodi di bullismo.", cat: C,
    nota: "Due fenomeni che crescono insieme non sono per forza l’uno causa dell’altro: potrebbero avere entrambi altre cause. Serve un meccanismo causale, e una prova che lo isoli." },
  { testo: "Bisognerebbe togliere le bevande zuccherate dai distributori della scuola. Una sola lattina può contenere più di 30 grammi di zucchero.", cat: R,
    nota: "Un dato vero, ma da solo non basta: perché toglierle dai distributori farebbe bere meno zucchero? Gli studenti non le comprerebbero altrove? Manca il passaggio che collega il dato alla proposta." },
  { testo: "Rendere gratuiti i trasporti pubblici per gli studenti ridurrebbe il traffico nelle ore di punta. Molti ragazzi oggi vengono accompagnati in auto perché l’abbonamento costa; se il bus fosse gratuito, molte famiglie lascerebbero l’auto a casa. Quando Tallinn, nel 2013, ha reso gratuito il trasporto pubblico per i residenti, il suo uso è aumentato.", cat: L,
    nota: "Tesi, ragionamento ed evidenza ci sono. Ma l’argomento si ferma lì: non dice perché meno traffico conta, né perché vale il costo della gratuità. Il link back è la frase che fa vincere." },
  { testo: "Le lingue straniere andrebbero insegnate fin dalla scuola dell’infanzia, perché da piccoli si imparano più facilmente. Lo dimostra il figlio dei miei vicini, che a quattro anni parlava già inglese.", cat: E,
    nota: "Il ragionamento è plausibile, ma l’evidenza è un aneddoto: un solo bambino, magari con un genitore inglese. Un caso non dimostra che valga per tutti." }
];
