// node test/feste-avviso.test.cjs
// (28/11/2026, proposta A scelta dall'utente) L'avviso delle feste nella home del portale:
//  · si accende e si spegne con le date, giorno letto sull'ora di Roma;
//  · dice il giorno giusto della riapertura (l'ufficio lavora dal lunedì al giovedì);
//  · sta nella home, sotto la ricerca, e quindi non entra nei moduli del modo «blocco»;
//  · ha il suo stile, e pagina e service worker chiedono la stessa versione della veste.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const R = path.join(__dirname, '..');
const js = fs.readFileSync(path.join(R, 'veste-sito3.js'), 'utf8');
const css = fs.readFileSync(path.join(R, 'veste-sito3.css'), 'utf8');
const html = fs.readFileSync(path.join(R, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(R, 'sw.js'), 'utf8');

// il pezzo delle date, eseguito da solo
const m = js.match(/FESTE: inizio \*\/([\s\S]*?)\/\* FESTE: fine \*\//);
assert.ok(m, 'blocco FESTE in veste-sito3.js');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(m[1] + '\nthis.FESTE = FESTE; this.inFeste = inFeste;', ctx);
const { FESTE, inFeste } = ctx;

assert.strictEqual(FESTE.dal, '2026-11-27');
assert.strictEqual(FESTE.al, '2027-01-07');
assert.strictEqual(inFeste(new Date('2026-11-26T22:30:00Z')), false, '26/11 alle 23:30 di Roma: ancora fuori');
assert.strictEqual(inFeste(new Date('2026-11-26T23:30:00Z')), true, '27/11 alle 00:30 di Roma');
assert.strictEqual(inFeste(new Date('2027-01-07T22:30:00Z')), true, '7/1 alle 23:30 di Roma: ultimo giorno');
assert.strictEqual(inFeste(new Date('2027-01-07T23:30:00Z')), false, '8/1 alle 00:30 di Roma: spento');

assert.match(FESTE.titolo, /dal 24 dicembre al 7 gennaio/);
assert.match(FESTE.testo, /lunedì 11 gennaio/);
assert.doesNotMatch(FESTE.titolo + FESTE.testo, /venerdì/, "l'ufficio il venerdì non lavora");
assert.strictEqual(new Date('2027-01-11T12:00:00Z').getUTCDay(), 1, "l'11 gennaio 2027 è lunedì");

// dove sta: nella home, subito dopo l'apertura con la ricerca
const home = js.slice(js.indexOf('function home()'), js.indexOf('function home()') + 4000);
const iAp = home.indexOf('h.appendChild(ap)'), iAv = home.indexOf('if (inFeste()) h.appendChild(avvisoFeste())'), iEv = home.indexOf("el('section', 's3-evidenza')");
assert.ok(iAp > 0 && iAp < iAv && iAv < iEv, "avviso fra la ricerca e «Hai visto un cantiere pericoloso?»");
assert.ok(!/innerHTML/.test(js.slice(js.indexOf('function avvisoFeste'), js.indexOf('/* ── home ── */'))), "l'avviso si costruisce con el(), senza innerHTML");
assert.ok(/feste: '<rect/.test(js), 'icona del calendario nel dizionario');

// stile e versioni
assert.ok(/\.s3-feste\{[^}]*border-left:6px solid var\(--s3-arancio\)/.test(css), 'stile del riquadro');
const vCss = html.match(/veste-sito3\.css\?v=(\d+)/)[1], vJs = html.match(/veste-sito3\.js\?v=(\d+)/)[1];
assert.ok(sw.includes(`'veste-sito3.css?v=${vCss}'`) && sw.includes(`'veste-sito3.js?v=${vJs}'`), 'sw.js salva la stessa versione della pagina');

console.log('feste-avviso: ok');
