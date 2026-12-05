// node test/conferme-tetto.test.cjs
// (05/12/2026, controllo di coerenza C7, rapporto 7) Dalla quarta richiesta in 24 ore dallo stesso
// indirizzo portale-richieste non manda la conferma (MAX_CONFERME_GIORNO = 3), mentre il portale
// prometteva «Riceverai una email di conferma… se non arriva entro 15 minuti chiamaci». Ora il
// messaggio di richiesta inviata dice anche che oltre la terza la conferma non parte e che la
// richiesta è arrivata lo stesso, in tutti e due i casi (con e senza numero di pratica).
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const R = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8').replace(/\r\n/g, '\n');

const mTetto = html.match(/const MAX_CONFERME_GIORNO = (\d+);/);
assert.ok(mTetto, 'il portale conosce il tetto delle conferme');
const mNota = html.match(/const NOTA_TETTO_CONFERME = ([\s\S]*?);\n/);
assert.ok(mNota, 'la nota sul tetto è una costante');
const ctx = { MAX_CONFERME_GIORNO: Number(mTetto[1]) };
vm.createContext(ctx);
const nota = vm.runInContext(mNota[1], ctx);
assert.match(nota, /già mandato 3 richieste nelle ultime 24 ore/);
assert.match(nota, /la conferma non parte/);
assert.match(nota, /la richiesta ci è arrivata lo stesso/);

// tutti e due i messaggi che promettono la mail la portano
const promesse = html.match(/se non arriva entro [^\n]*/g) || [];
assert.strictEqual(promesse.length, 2, 'due messaggi promettono la mail di conferma');
promesse.forEach((riga) => assert.ok(riga.includes('+ NOTA_TETTO_CONFERME'), 'nota assente in: ' + riga));

// lo stesso numero del server, quando la cartella della segreteria è accanto (sul PC; nella prova
// automatica del portale c'è solo questo repository e il confronto si salta)
const srv = path.join(R, '..', 'segreteria-app', 'supabase', 'functions', 'portale-richieste', 'index.ts');
if (fs.existsSync(srv)) {
  const m = fs.readFileSync(srv, 'utf8').match(/const MAX_CONFERME_GIORNO = (\d+)/);
  assert.ok(m, 'MAX_CONFERME_GIORNO in portale-richieste');
  assert.strictEqual(m[1], mTetto[1], 'il portale e portale-richieste dicono lo stesso tetto');
}

console.log('ok — il portale dice che oltre la terza richiesta in 24 ore la conferma non parte');
