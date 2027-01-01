// Le cinque tipologie SNDI e le dieci mozioni del carosello (il numero è quello del cartellone).
// "tipi": la tipologia principale e, se c'è, una seconda lettura ragionevole.
export const TIPI = [
  { nome: "Giudizio", formula: "ritiene che… / sostiene… / si oppone a…" },
  { nome: "Policy", formula: "farebbe… / vieterebbe… / introdurrebbe…" },
  { nome: "Mondi alternativi", formula: "preferisce un mondo in cui…" },
  { nome: "Prospettiva specifica", formula: "nei panni di… / in quanto…" },
  { nome: "Rammarico", formula: "rimpiange…" }
];
const G = 0, P = 1, M = 2, A = 3, R = 4;

export const MOZIONI = [
  { testo: "Questa Camera ritiene che l’educazione fisica dovrebbe contare quanto le altre materie.", tipi: [G, P],
    nota: "La formula è di giudizio, ma «dovrebbe contare» nasconde una proposta: il PRO deve dire che cosa cambierebbe (voto, ore, peso nella media)." },
  { testo: "Questa Camera sostiene l’uso dell’intelligenza artificiale per fare i compiti.", tipi: [G, P],
    nota: "«Sostiene» chiede un giudizio, ma il dibattito si gioca sul come: con quali regole, per quali compiti. Chi lo legge solo come principio perde il terreno pratico." },
  { testo: "Questa Camera renderebbe gratuiti i trasporti pubblici per tutti gli studenti.", tipi: [P],
    nota: "Policy pura: il condizionale e un’azione concreta. Il PRO deve presentare un modello (chi paga, per chi) e confrontarlo con lo status quo." },
  { testo: "Questa Camera abolirebbe l’esame di maturità.", tipi: [P],
    nota: "Policy: il PRO deve dire che cosa c’è dopo l’abolizione. Il CONTRO può difendere l’esame così com’è o proporre di cambiarlo." },
  { testo: "Questa Camera preferisce un mondo senza denaro contante.", tipi: [M],
    nota: "Mondi alternativi: il mondo senza contanti si dà per esistente. Non conta come ci si arriva, ma se è migliore: tracciabilità e comodità contro privacy e chi resta escluso." },
  { testo: "Questa Camera preferisce un mondo in cui tutti sanno quanto guadagnano gli altri.", tipi: [M],
    nota: "Mondi alternativi: si descrivono i due mondi in concreto. Che cosa cambierebbe nelle trattative di lavoro, nei rapporti tra colleghi, nella parità salariale?" },
  { testo: "Questa Camera, nei panni di uno studente dell’ultimo anno, sceglierebbe un’università lontano da casa.", tipi: [A, P],
    nota: "Prospettiva specifica, con una scelta (policy) dentro: conta l’interesse dello studente, non quello della famiglia o della città." },
  { testo: "Questa Camera, in quanto sindaco di una città d’arte, limiterebbe gli affitti brevi ai turisti.", tipi: [A, P],
    nota: "Prospettiva specifica e policy insieme: un argomento giusto ma che a un sindaco non interessa (per esempio il guadagno delle piattaforme) pesa poco." },
  { testo: "Questa Camera rimpiange l’ascesa degli influencer.", tipi: [R, G],
    nota: "Rammarico: si confronta il mondo reale con quello senza influencer, il più probabile, non un mondo ideale. Si avvicina a un giudizio, ma chiede un controfattuale." },
  { testo: "Questa Camera rimpiange la nascita dei voli low cost.", tipi: [R],
    nota: "Rammarico: non bastano i danni (turismo di massa, emissioni). Il PRO deve mostrare che senza i voli low cost le cose sarebbero andate meglio, anche per chi ha potuto viaggiare." }
];
