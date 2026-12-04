// IL CONTRATTO DELLA CASSETTA VERA (04/12/2026, controllo di coerenza, punto B21).
//
// La prova dei moduli usa una cassetta finta. Fino al 04/12 rispondeva «ok» a
// qualunque corpo, quindi restava verde anche se il portale avesse smesso di
// mandare un campo che il server pretende: chi compila avrebbe visto l'errore
// solo dal vero. Ora la finta applica le stesse regole di portale-ricevi
// (segreteria-app/supabase/progetto-servizi/functions/portale-ricevi/index.ts):
// tipo ammesso, dimensione per modulo, identificativo dell'invio, campi
// obbligatori. Se il portale manda qualcosa che la cassetta vera rifiuterebbe,
// la finta lo rifiuta con lo stesso messaggio e la prova fallisce.
//
// ⚠️ È una COPIA delle regole del server, e le copie divergono: la prova
// test/portale-contratto-cassetta.test.mjs della segreteria la confronta con
// portale-ricevi e fallisce se uno dei due cambia senza l'altro. Chi cambia le
// regole della cassetta cambia anche questo file.

export const TIPI = ['seg', 'not', 'cons', 'vis', 'conf', 'att', 'rlst', 'rls', 'qst', 'qev', 'tst', 'isc', 'dtst', 'prs'];

export const OBBLIGATORI = {
  seg: ['indirizzo_cantiere', 'comune_cantiere'], not: ['indirizzo_cantiere', 'comune_cantiere'],
  cons: ['ragione_sociale'], vis: ['ragione_sociale'], conf: ['ragione_sociale'], att: ['ragione_sociale'],
  rlst: ['ragione_sociale'], rls: ['ragione_sociale'], qst: [],
  qev: [], tst: [], isc: [], dtst: [], prs: [],
};

const KB = 1024, MB = 1024 * 1024;
export const MAX_CARATTERI_MODULO = {
  rls: 28 * MB, rlst: 16 * MB, seg: 20 * MB, not: 768 * KB,
  qev: 64 * KB, tst: 256 * KB, isc: 256 * KB, dtst: 256 * KB, prs: 16 * KB,
};
export const MAX_CARATTERI_ALTRI = 256 * KB;

/**
 * Che cosa risponderebbe la cassetta vera a questo invio, per le regole che
 * non dipendono dal database. `null` = passa; altrimenti il motivo del rifiuto
 * (la cassetta vera risponde 400 { status:'error', riprovabile:false, message }).
 * @param {object} d il corpo dell'invio, già letto dal JSON
 * @param {number} dimensione i caratteri del corpo
 */
export function motivoRifiuto(d, dimensione) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return 'la richiesta deve essere un oggetto JSON';
  const tipo = String(d.tipo_modulo || '').toLowerCase();
  if (!TIPI.includes(tipo)) return `il modulo «${tipo.slice(0, 20)}» non passa da questa strada`;
  if (dimensione > (MAX_CARATTERI_MODULO[tipo] ?? MAX_CARATTERI_ALTRI)) return `richiesta troppo grande per il modulo «${tipo}»`;
  const subId = String(d.submission_id || '').trim();
  if (!/^[A-Za-z0-9-]{8,64}$/.test(subId)) return 'submission_id mancante o non valido';
  const mancanti = OBBLIGATORI[tipo].filter((k) => !String(d[k] ?? '').trim());
  if (mancanti.length) return `campi obbligatori mancanti: ${mancanti.join(', ')}`;
  return null;
}
