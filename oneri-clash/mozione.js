// La mozione comune e la mappa del docente. Per cambiare mozione basta modificare questo file.
export const MOZIONE = "Questa Camera vieterebbe i social network ai minori di 16 anni.";
export const TIPOLOGIA = "Policy: il PRO presenta un modello e lo confronta con lo status quo.";

export const TERMINI = [
  { t: "Social network", d: "Piattaforme con un profilo personale, contenuti degli utenti e un feed scelto da un algoritmo: Instagram, TikTok, Snapchat, YouTube, X. Restano fuori messaggistica, videogiochi e servizi educativi, come in Australia." },
  { t: "Vieterebbe", d: "Divieto di aprire e mantenere un account. Verifica dell’età e sanzioni sono a carico delle piattaforme, non dei ragazzi o delle famiglie." },
  { t: "Minori di 16 anni", d: "Senza eccezioni con il consenso dei genitori: è la differenza rispetto alla legge italiana." }
];

export const CONTESTO = [
  { t: "Status quo in Italia", d: "La legge approvata a dicembre 2026 consente l’iscrizione autonoma dai 15 anni; tra 13 e 15 solo con un account collegato a quello di un genitore. Quando si applicherà dipende dalle regole tecniche dell’AGCOM e dalla procedura europea." },
  { t: "Altrove", d: "Australia: divieto sotto i 16 dal 10 dicembre 2025. Regno Unito: sotto i 16 da maggio 2027. Francia: sotto i 15 da settembre 2026. Il Parlamento europeo chiede 16 anni, con il consenso dei genitori tra 13 e 16." },
  { t: "Il problema", d: "Gli effetti dei social su sonno, attenzione, benessere e sicurezza degli adolescenti; e chi deve proteggerli: famiglie, scuola, Stato o piattaforme." },
  { t: "Stakeholder", d: "I 13-15enni; i genitori; la scuola; le piattaforme; lo Stato e l’AGCOM; gli adulti, perché verificare l’età dei minori significa verificarla a tutti." },
  { t: "Livello", d: "Nazionale, dentro un quadro europeo." }
];

export const ONERI = {
  PRO: ["Che l’uso dei social sotto i 16 anni produce danni rilevanti.",
        "Che il divieto riduce davvero quei danni, anche se qualcuno lo aggira.",
        "Che i benefici superano i costi: libertà, privacy, esclusione."],
  nonServePRO: ["Che i social facciano male a tutti.", "Che il divieto sia perfetto.", "Che sia l’unica misura possibile."],
  CONTRO: ["Che i danni sono esagerati, o non sono causati dai social.",
           "Che il divieto non funziona, o sposta il problema altrove.",
           "Che i costi superano i benefici. Se propone un’alternativa, per esempio regolare algoritmi e design delle piattaforme, che è migliore."],
  nonServeCONTRO: ["Difendere i social così come sono.", "Dimostrare che non fanno mai male.", "Dimostrare tutte e tre le cose: ne basta una, se è decisiva."]
};

export const CLASH = [
  { domanda: "I social danneggiano davvero chi ha meno di 16 anni?", onere: "PRO",
    perche: "Chi vuole cambiare deve mostrare il danno. Il CONTRO attacca il nesso causale: molti studi mostrano correlazioni, non cause." },
  { domanda: "Il divieto funziona?", onere: "PRO",
    perche: "Il PRO deve spiegare il meccanismo e come si applica. Il CONTRO porta l’Australia: mesi dopo il divieto, la maggior parte degli under 16 era ancora sui social." },
  { domanda: "Che cosa costa: libertà, privacy, esclusione?", onere: "CONTRO",
    perche: "Chi porta un costo deve dimostrarlo. Il PRO non deve negarlo, ma pesarlo contro i benefici." },
  { domanda: "Chi deve decidere: lo Stato o le famiglie?", onere: "Entrambe",
    perche: "Un clash di principio: vince chi giustifica meglio il proprio criterio, per esempio protezione dei minori contro autonomia educativa." }
];
