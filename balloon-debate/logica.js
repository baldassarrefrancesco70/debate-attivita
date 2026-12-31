// Logica del gioco, senza dipendenze: si può provare anche fuori dal browser.

export const LETTERE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** Quante mongolfiere servono per n persone, con circa `per` passeggeri ciascuna (minimo `min`). */
export function quanteMongolfiere(n, per = 6, min = 1) {
  return Math.max(min, Math.round(n / per));
}

/** Divide un elenco in g parti di dimensione il più possibile uguale. */
export function dividi(elenco, g) {
  const parti = Array.from({ length: g }, () => []);
  elenco.forEach((x, i) => parti[i % g].push(x));
  return parti;
}

export function mescola(a, rnd = Math.random) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

/**
 * Primo giro: divide gli iscritti nel numero di mongolfiere scelto dal docente
 * e assegna mestieri tutti diversi (ogni mongolfiera parte dal suo set; chi resta senza pesca dai set liberi).
 * Ogni mongolfiera gioca da sola e la votano tutti quelli che non sono a bordo.
 * iscritti: [{id, nome}] ; set: [[{nome, img}, ...], ...]
 */
export function formaPrimoGiro(iscritti, set, numero, rnd = Math.random) {
  const g = Math.max(1, Math.min(numero || quanteMongolfiere(iscritti.length), iscritti.length));
  const gruppi = dividi(mescola(iscritti, rnd), g);
  const tutti = set.flat();
  const usati = new Set();
  const giocatori = {}, mongolfiere = {};
  gruppi.forEach((persone, gi) => {
    const id = LETTERE[gi];
    const proprio = (set[gi] || []).slice();
    persone.forEach((p, k) => {
      let m = proprio[k];
      if (!m || usati.has(m.nome)) m = tutti.find(r => !usati.has(r.nome) && !set.slice(0, g).flat().includes(r)) || tutti.find(r => !usati.has(r.nome)) || tutti[k % tutti.length];
      usati.add(m.nome);
      giocatori[p.id] = { nome: p.nome, mestiere: m.nome, img: m.img, gruppo: id, mongolfiera: id, aBordo: true };
    });
    mongolfiere[id] = { nome: id, giro: 1, passeggeri: persone.map(p => p.id), pubblico: null,
                        eliminare: Math.floor(persone.length / 2), stato: "attesa", esito: null };
  });
  return { giocatori, mongolfiere };
}

/** Secondo giro: i sopravvissuti, mescolati nel numero di mongolfiere scelto, con persone di gruppi diversi. */
export function formaSecondoGiro(giocatori, numero, maxFinalisti = 6) {
  const vivi = Object.entries(giocatori).filter(([, g]) => g.aBordo)
    .sort((a, b) => a[1].gruppo.localeCompare(b[1].gruppo)).map(([id]) => id);
  const n = Math.max(1, Math.min(numero || quanteMongolfiere(vivi.length), vivi.length, maxFinalisti));
  const parti = dividi(vivi, n); // distribuzione a rotazione: i gruppi si mescolano
  // in finale arrivano al massimo `maxFinalisti` persone: ogni mongolfiera ne tiene floor(max / n)
  const restano = Math.max(1, Math.floor(maxFinalisti / n));
  const mongolfiere = {};
  parti.forEach((ids, i) => {
    const id = "M" + (i + 1);
    const tieni = Math.min(Math.ceil(ids.length / 2), restano);
    mongolfiere[id] = { nome: String(i + 1), giro: 2, passeggeri: ids, pubblico: null,
                        eliminare: ids.length - tieni, stato: "attesa", esito: null };
  });
  return mongolfiere;
}

/** Finale: tutti i sopravvissuti in un'unica mongolfiera; si vota chi resta (un voto a testa). */
export function formaFinale(giocatori) {
  const vivi = Object.entries(giocatori).filter(([, g]) => g.aBordo).map(([id]) => id);
  return { F: { nome: "Finale", giro: 3, passeggeri: vivi, pubblico: null, eliminare: 0, stato: "attesa", esito: null } };
}

/**
 * Conta i voti. Nei giri a eliminazione ognuno indica `k` passeggeri da far scendere;
 * in finale indica chi deve restare. Restituisce i conteggi, i decisi e gli eventuali pari merito.
 */
export function conta(voti, passeggeri, k) {
  const c = Object.fromEntries(passeggeri.map(p => [p, 0]));
  voti.forEach(v => (v.scelte || []).forEach(s => { if (s in c) c[s]++; }));
  const ordinati = passeggeri.slice().sort((a, b) => c[b] - c[a]);
  if (k <= 0 || !ordinati.length) return { conteggi: c, decisi: [], pari: [], posti: 0 };
  const soglia = c[ordinati[Math.min(k, ordinati.length) - 1]];
  const sopra = ordinati.filter(p => c[p] > soglia);
  const allaSoglia = ordinati.filter(p => c[p] === soglia);
  const posti = k - sopra.length;
  if (allaSoglia.length <= posti) return { conteggi: c, decisi: sopra.concat(allaSoglia), pari: [], posti: 0 };
  return { conteggi: c, decisi: sopra, pari: allaSoglia, posti };
}
