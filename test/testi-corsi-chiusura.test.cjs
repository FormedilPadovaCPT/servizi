// node test/testi-corsi-chiusura.test.cjs
// (04/12/2026, controllo di coerenza, sezione C gruppo 1, approvato dall'utente)
//  · sui corsi non si dice «gratuito» a stima: non tutti i corsi sono gratuiti per le imprese
//    iscritte alla Cassa, e la pagina «Corsi e incontri aperti» non mostra la quota;
//  · la conferma dopo l'invio, dal 21/12, dice la stessa cosa della ricevuta per mail
//    (portale-richieste/chiusura.js della segreteria): l'ufficio CHIUDE il 24 dicembre e
//    riapre lunedì 11 gennaio; il 21, 22 e 23 è aperto (chiusura decisa: 24/12-07/01).
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8').replace(/\r\n/g, '\n');

assert.ok(!/Per le imprese sono gratuiti/.test(html), 'card dei corsi: niente «gratuiti»');
assert.ok(!/la partecipazione &egrave; gratuita/.test(html), 'pagina dei corsi: niente «gratuita»');

const i = html.indexOf('const chiusoUfficio');
assert.ok(i > 0, 'blocco della chiusura natalizia');
const blocco = html.slice(i - 900, i + 1200);
assert.ok(/giornoRoma >= '2026-12-21' && giornoRoma <= '2027-01-07'/.test(blocco), 'stesso periodo della ricevuta');
assert.ok(!/L\'ufficio è chiuso per le festività/.test(blocco), 'dal 21 al 23 l\'ufficio è aperto: non si scrive «è chiuso»');
assert.strictEqual((blocco.match(/dal 24 dicembre al 7 gennaio compresi/g) || []).length, 2, 'i due testi dicono quando chiude');
assert.strictEqual((blocco.match(/lunedì 11 gennaio/g) || []).length, 2, 'e quando riapre');

console.log('testi-corsi-chiusura: ok');
