// L'argomento da confutare, i sette tipi di confutazione e le confutazioni da riconoscere.
// Per cambiarli basta modificare questo file.
export const ARGOMENTO = "PRO, primo argomento: i social tolgono sonno e attenzione a chi ha meno di 16 anni, perché il feed non finisce mai e a quell’età non si sa ancora fermarsi.";

export const CATEGORIE = [
  { nome: "Definizione", def: "Contesta il significato dato alle parole della mozione" },
  { nome: "Ragionamento", def: "Il passaggio da A a B non regge" },
  { nome: "Evidenza", def: "La prova non dimostra ciò che si dice" },
  { nome: "Impatto", def: "Anche se fosse vero, la conseguenza dichiarata non c’è" },
  { nome: "Minimizzazione", def: "È vero, ma riguarda pochi o pesa poco" },
  { nome: "Ribaltamento", def: "Lo stesso fatto porta alla conclusione opposta" },
  { nome: "Confronto degli impatti", def: "Il nostro impatto pesa di più: chi, quanto, quando, con che probabilità" }
];
const D = 0, R = 1, E = 2, I = 3, M = 4, RB = 5, C = 6;
export const NOMI_ESITO = ["attacca la definizione", "attacca il ragionamento", "attacca l’evidenza", "attacca l’impatto", "minimizza", "ribalta l’argomento", "confronta gli impatti"];

export const TESTI = [
  { testo: "Il feed tiene svegli, d’accordo. Ma è il telefono in camera a togliere il sonno, non l’account: vietare i social non toglie il telefono da sotto il cuscino.", cat: R,
    nota: "Non nega il fatto: spezza il nesso tra causa (il social) ed effetto (il sonno perso). Il divieto colpisce una cosa, il problema ne viene da un’altra." },
  { testo: "Il problema riguarda una minoranza di ragazzi che usa i social in modo eccessivo. La maggior parte dei quattordicenni dorme e studia come prima.", cat: M,
    nota: "Ammette il danno ma ne riduce la portata: se tocca pochi, un divieto per tutti è sproporzionato. Va chiesto: quanti sono, questi pochi?" },
  { testo: "Le ricerche raccolte da Haidt mostrano che ansia e uso dei social crescono insieme, non che una cosa causi l’altra: potrebbe essere chi dorme poco a usare di più i social.", cat: E,
    nota: "Attacca la prova, non la tesi: una correlazione non è una causa, e la direzione potrebbe essere opposta. Lo abbiamo visto con i videogiochi nell’incontro 2." },
  { testo: "Il PRO lascia fuori WhatsApp dai social network. Ma è proprio nei gruppi WhatsApp che i ragazzi passano le notti: con questa definizione il divieto esclude il problema.", cat: D,
    nota: "La definizione scelta dal PRO gli si ritorce contro: togliendo la messaggistica, la policy non tocca il comportamento che dice di voler correggere." },
  { testo: "Anche ammesso che dormano meno, pesa di più l’isolamento di chi resta fuori dai gruppi della classe: riguarda molti più ragazzi, subito, e con certezza.", cat: C,
    nota: "Non nega il danno: lo mette sulla bilancia con un danno del CONTRO e spiega perché questo pesa di più, usando i criteri chi, quanto, quando, con che probabilità." },
  { testo: "Il PRO dice che il controllo degli impulsi matura tardi. Ma matura tardi anche a diciassette anni: se bastasse questo, il limite dovrebbe essere diciotto, non sedici.", cat: R,
    nota: "Mostra che il ragionamento prova troppo: se fosse valido porterebbe a una conclusione diversa da quella del PRO. Il PRO deve spiegare perché proprio sedici." },
  { testo: "Proprio perché a quattordici anni non si sa fermarsi, bisogna imparare con un adulto accanto. Il divieto rimanda il problema ai sedici anni, quando i ragazzi saranno soli.", cat: RB,
    nota: "Prende la premessa del PRO (non si sa fermarsi) e ne ricava il contrario: meglio imparare presto, accompagnati, che tutto insieme a sedici anni." },
  { testo: "Telefoni sotto il cuscino e notifiche a mezzanotte sono esempi, non dati. Quanti studenti? In quali classi? Chi li ha contati?", cat: E,
    nota: "Chiede conto della prova: gli esempi illustrano, ma non dimostrano quanto è diffuso il fenomeno. È il criterio della rappresentatività." },
  { testo: "Anche se dormissero un po’ meno, il PRO non ha dimostrato che imparino peggio: i risultati scolastici dipendono da molti altri fattori.", cat: I,
    nota: "Concede il primo passo (meno sonno) e nega la conseguenza che dovrebbe far pesare l’argomento (imparare peggio): senza impatto, l’argomento non fa vincere." }
];
