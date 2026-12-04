// node test/contratto-cassetta.test.mjs
// (04/12/2026, punto B21) La cassetta finta della prova dei moduli deve saper RIFIUTARE quello che la
// cassetta vera rifiuta: un controllo che non può fallire non dice niente. Casi rotti apposta.
// Dati INVENTATI: il repository è pubblico.
import assert from 'node:assert/strict';
import { motivoRifiuto } from '../e2e/prove/contratto-cassetta.mjs';

const id = 'e2e-prova-0001';
const misura = (d) => JSON.stringify(d).length;
const prova = (d) => motivoRifiuto(d, misura(d));

// passa: una segnalazione completa
const seg = { tipo_modulo: 'seg', submission_id: id, indirizzo_cantiere: 'Via di Prova 1', comune_cantiere: 'Padova' };
assert.equal(prova(seg), null, 'una segnalazione completa passa');

// rotti apposta
assert.match(prova({ ...seg, comune_cantiere: '' }), /campi obbligatori mancanti: comune_cantiere/, 'segnalazione senza comune');
assert.match(prova({ tipo_modulo: 'not', submission_id: id }), /indirizzo_cantiere, comune_cantiere/, 'notifica senza cantiere');
assert.match(prova({ tipo_modulo: 'vis', submission_id: id, ragione_sociale: '   ' }), /ragione_sociale/, 'ragione sociale di soli spazi');
assert.match(prova({ ...seg, submission_id: 'x' }), /submission_id/, 'identificativo troppo corto');
assert.match(prova({ ...seg, tipo_modulo: 'boh' }), /non passa da questa strada/, 'tipo sconosciuto');
assert.match(prova([]), /oggetto JSON/, 'un elenco al posto dell’oggetto');

// la dimensione per modulo: una firma di presenza oltre 16 KB, un questionario oltre 64 KB
const prs = { tipo_modulo: 'prs', submission_id: id, riferimento: 'P1-E2E.abc', codice_personale: 'ABCDE' };
assert.equal(prova(prs), null, 'una firma normale passa');
assert.match(prova({ ...prs, note: 'x'.repeat(17 * 1024) }), /troppo grande per il modulo «prs»/, 'firma troppo grande');
assert.match(prova({ tipo_modulo: 'qev', submission_id: id, risposte: 'x'.repeat(65 * 1024) }), /troppo grande/, 'questionario troppo grande');
// un'iscrizione con 30 persone sta sotto i 256 KB (il caso di A4)
const persone = Array.from({ length: 30 }, (_, i) => ({ nome: `Nome${i}`, cognome: `Cognome${i}`, cf: 'RSSMRA80A01H501U', email: `p${i}@example.com` }));
assert.equal(prova({ tipo_modulo: 'isc', submission_id: id, riferimento: 'E2E-TEST.abc', persone: JSON.stringify(persone) }), null, 'iscrizione di 30 persone');

console.log('contratto-cassetta: ok');
