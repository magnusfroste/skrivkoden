#!/usr/bin/env node
/* verify.cjs – kontrollerar Skrivkoden mot en handskriven facitlista. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const HERE = __dirname;
const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(HERE, 'public/data.js'), 'utf8'), sandbox);
const SKRIV = sandbox.window.SKRIV;

let fel = 0, n = 0;
const koll = (ok, msg) => { n++; if (!ok) { fel++; console.log('FEL:', msg); } };

// handskriven facit: ordet -> den enda korrekta stavningen
const FACIT = {
  glass: 'glass', katt: 'katt', boll: 'boll', full: 'full', nummer: 'nummer',
  sjuk: 'sjuk', skjorta: 'skjorta', stjärna: 'stjärna', ljus: 'ljus', hjälp: 'hjälp',
  frihet: 'frihet', vänlig: 'vänlig', station: 'station', hjärta: 'hjärta', leende: 'leende'
};

let antal = 0;
[1, 2, 3].forEach(niv => {
  const lista = SKRIV.NIVA[niv];
  koll(lista.length === 5, `nivå ${niv} har ${lista.length} uppgifter, väntade 5`);
  lista.forEach(t => {
    antal++;
    koll(FACIT[t.ord] === t.ratt, `${t.ord}: rätt svar ${t.ratt} matchar inte facit ${FACIT[t.ord]}`);
    koll(t.ratt === t.ord, `${t.ord}: rätt svar är inte ordet självt`);
    const alla = [t.ratt].concat(t.fel);
    koll(alla.length === 3, `${t.ord}: ${alla.length} alternativ`);
    koll(new Set(alla).size === 3, `${t.ord}: dubbelt alternativ`);
    koll(alla.filter(x => x === t.ratt).length === 1, `${t.ord}: rätt svar förekommer flera gånger`);
    koll(t.fel.every(f => f !== t.ratt), `${t.ord}: ett felaktigt alternativ är identiskt med rätt`);
    koll(typeof t.regel === 'string' && t.regel.length > 15, `${t.ord}: regeln saknas`);
    koll(typeof t.hint === 'string' && t.hint.length > 8, `${t.ord}: ledtråden saknas`);
    koll(!t.hint.toLowerCase().includes(t.ratt), `${t.ord}: ledtråden avslöjar hela svaret`);
    // felalternativen ska vara nära rätt svar (samma längd ±1 eller samma start)
    t.fel.forEach(f => {
      koll(Math.abs(f.length - t.ratt.length) <= 2 || f[0] === t.ratt[0],
        `${t.ord}: felalternativet ${f} liknar inte ordet`);
    });
  });
});
koll(antal === 15, `antal uppgifter ${antal}, väntade 15`);
koll(Object.keys(SKRIV.NIVA_TAL).length === 3, 'nivåtexter saknas');

// varje mening som sägs har en mp3
const stemmer = JSON.parse(fs.readFileSync(path.join(HERE, 'stemmer.json'), 'utf8'));
const ljud = fs.readFileSync(path.join(HERE, 'public/ljud/lines.js'), 'utf8');
const ROST = JSON.parse(ljud.slice(ljud.indexOf('{'), ljud.lastIndexOf('}') + 1));
stemmer.forEach(s => {
  koll(!!ROST[s], `meningen saknar mp3: ${s}`);
  if (ROST[s]) koll(fs.existsSync(path.join(HERE, 'public/ljud', ROST[s] + '.mp3')), `fil saknas för: ${s}`);
});
// varje uppgift ska ha ord, rätt-svar-mening och ledtråd i röstlistan
[1, 2, 3].forEach(niv => SKRIV.NIVA[niv].forEach(t => {
  const stor = t.ord[0].toUpperCase() + t.ord.slice(1);
  koll(!!ROST[stor + '.'], `ordet saknar mp3: ${stor}.`);
  koll(!!ROST['Rätt! ' + stor + '.'], `rätt-meningen saknar mp3: ${stor}`);
  koll(!!ROST[t.hint], `ledtråden saknar mp3: ${t.hint}`);
}));

const app = fs.readFileSync(path.join(HERE, 'public/app.js'), 'utf8');
const html = fs.readFileSync(path.join(HERE, 'public/index.html'), 'utf8');
koll(!/speechSynthesis/.test(app + html), 'koden innehåller speechSynthesis');
koll(/skolappar\.org\/kotten\.js/.test(html), 'kotten.js från skolappar.org saknas');
koll(/skolappar\.event/.test(app), 'kodsnuttens event-anrop saknas');
koll(app.includes("spår('round_start')"), 'round_start saknas');
koll(app.includes("spår('round_done'"), 'round_done saknas');
koll(app.includes("spår('level'"), 'level saknas');
koll(app.includes("spår('hint')"), 'hint saknas');
koll(app.includes("spår('sound_off')"), 'sound_off saknas');
const citat = 'Språkliga strukturer och normer. Stavning, meningsbyggnad, styckeindelning och olika typer av textbindning. Ordklasser och satsdelar.';
koll(html.includes(citat), 'Lgr22-citatet är inte ordagrant');
koll(html.includes('SV.7-9.1.6'), 'Lgr22-koden saknas');
koll(/lang="sv"/.test(html), 'html lang=sv saknas');
/* canonical, og:url och delningsbild (appens egen adress och katalogens bild) och länken till katalogsidan är metadata och länkar, inget som laddas */
const DELNING = /(href|content)="https:\/\/(skrivkoden|www)\.skolappar\.org\/[^"]*"/g;
koll(!/https?:\/\/(?!www\.skolappar\.org)/.test(html.replace(DELNING, '').replace(/https?:\/\/www\.skolappar\.org[^"]*/g, '')), 'html innehåller en extern adress');
koll(app.includes('window.__skriv'), 'testhaken saknas');

console.log(`${n} kontroller, ${fel} fel`);
process.exit(fel ? 1 : 0);
