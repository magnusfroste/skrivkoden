/* Skrivkoden – hör ordet, välj rätt stavning. Svenska åk 7–9. */
(function () {
  'use strict';

  var P = { papper:'#FBF7EF', papper2:'#F3ECDD', bläck:'#2E2A26', accent:'#1F5F8B',
            accentLjus:'#DCE9F2', guld:'#F2B01E', grön:'#3E8E5A', röd:'#C4453C',
            kotte:'#A9693C', kotteMörk:'#7E4B27', dämpad:'#6B645C' };

  var S = { niva: 1, idx: 0, stjarnor: 0, fel: 0, ljud: true, lage: 'start', task: null, kort: [] };
  var timers = [];

  var slots = {
    start: document.getElementById('startskarm'),
    spel: document.getElementById('spel'),
    hud: document.getElementById('hud'),
    kort: document.getElementById('kort'),
    svar: document.getElementById('svarText'),
    uppmaning: document.getElementById('uppmaning'),
    hor: document.getElementById('hor'),
    stjarn: document.getElementById('stjarnText'),
    nivaKnapp: document.getElementById('nivaKnapp'),
    prickar: document.getElementById('prickar'),
    ruta: document.getElementById('ruta'),
    rutaText: document.getElementById('rutaText'),
    rutaSiffra: document.getElementById('rutaSiffra'),
    rutaKnapp: document.getElementById('rutaKnapp'),
    ljud: document.getElementById('ljud')
  };

  function spår(ev, data) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, data); } catch (e) {}
  }
  function sen(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
  function rensa() { timers.forEach(clearTimeout); timers = []; }

  /* ---------------- ljud ---------------- */
  var ac = null;
  function blip(frekvens, längd, typ) {
    if (!S.ljud) return;
    try {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      var o = ac.createOscillator(), g = ac.createGain();
      o.type = typ || 'sine'; o.frequency.value = frekvens;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.13, ac.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + (längd || 0.16));
      o.connect(g); g.connect(ac.destination);
      o.start(); o.stop(ac.currentTime + (längd || 0.16) + 0.02);
    } catch (e) {}
  }
  function tala(text) {
    if (!S.ljud || !text) return false;
    try { if (window.__rost) return window.__rost(text); } catch (e) {}
    return false;
  }

  /* ---------------- Kotten ---------------- */
  function kottenSVG(mood) {
    var ögaV, ögaH, mun, armar;
    if (mood === 'firar') {
      ögaV = '<path d="M45 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      ögaH = '<path d="M63 53 q7 -8 14 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M52 62 q9 12 18 0" stroke="#2E2A26" stroke-width="3.4" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M30 82 q-14 -14 -10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M90 82 q14 -14 10 -26" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else if (mood === 'tanker') {
      ögaV = '<circle cx="52" cy="52" r="7" fill="#fff"/><circle cx="55" cy="50" r="3.4" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7" fill="#fff"/><circle cx="73" cy="50" r="3.4" fill="#2E2A26"/>';
      mun = '<path d="M55 65 h11" stroke="#2E2A26" stroke-width="3" stroke-linecap="round"/>';
      armar = '<path d="M34 92 q-8 6 -6 14" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M86 92 q10 -2 12 -10" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    } else {
      ögaV = '<circle cx="52" cy="52" r="7.5" fill="#fff"/><circle cx="53" cy="53" r="3.6" fill="#2E2A26"/>';
      ögaH = '<circle cx="70" cy="52" r="7.5" fill="#fff"/><circle cx="69" cy="53" r="3.6" fill="#2E2A26"/>';
      mun = '<path d="M55 64 q6 6 12 0" stroke="#2E2A26" stroke-width="3" fill="none" stroke-linecap="round"/>';
      armar = '<path d="M33 92 q-9 4 -10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>' +
              '<path d="M87 92 q9 4 10 11" stroke="#7E4B27" stroke-width="6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 120 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<ellipse cx="60" cy="104" rx="31" ry="33" fill="' + P.kotte + '"/>' +
      '<path d="M33 96 q27 12 54 0 M31 108 q29 13 58 0 M35 120 q25 11 50 0" stroke="' + P.kotteMörk + '" stroke-width="2.4" fill="none" opacity=".55" stroke-linecap="round"/>' +
      armar +
      '<circle cx="60" cy="52" r="26" fill="' + P.kotte + '"/>' +
      '<path d="M40 34 q20 -12 40 0" stroke="' + P.kotteMörk + '" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/>' +
      ögaV + ögaH + mun +
      '<path d="M52 78 q8 6 16 0" stroke="' + P.kotteMörk + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</svg>';
  }
  document.getElementById('startkotte').innerHTML = kottenSVG('glad');
  document.getElementById('rutaKotte').innerHTML = kottenSVG('firar');

  /* ---------------- spel ---------------- */
  function lista(n) { return window.SKRIV.NIVA[n]; }
  function stor(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  function blanda(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function ritaPrickar() {
    var n = lista(S.niva).length, html = '';
    for (var i = 0; i < n; i++) html += '<i class="' + (i < S.idx ? 'klar' : (i === S.idx ? 'nu' : '')) + '"></i>';
    slots.prickar.innerHTML = html;
  }

  function ritaKort() {
    slots.kort.innerHTML = '';
    S.kort.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'svar';
      b.textContent = text;
      b.dataset.text = text;
      b.setAttribute('aria-label', 'Stavningen ' + text);
      b.addEventListener('click', function () { svara(i); });
      slots.kort.appendChild(b);
    });
  }

  function nyUppgift() {
    rensa();
    S.fel = 0;
    S.lage = 'spel';
    S.task = lista(S.niva)[S.idx];
    S.kort = blanda([S.task.ratt].concat(S.task.fel.slice()));
    slots.svar.textContent = '';
    slots.svar.className = '';
    slots.uppmaning.textContent = 'Lyssna och välj rätt stavning.';
    ritaPrickar(); ritaKort();
    sen(function () { tala(stor(S.task.ord) + '.'); }, 300);
  }

  function svara(i) {
    if (S.lage !== 'spel') return;
    var vald = S.kort[i];
    var knappar = slots.kort.children;
    if (vald === S.task.ratt) {
      S.lage = 'klar';
      knappar[i].classList.add('ratt');
      S.stjarnor += (S.fel === 0 ? 1 : 0);
      slots.stjarn.textContent = S.stjarnor;
      slots.svar.innerHTML = '<strong>Rätt!</strong> ' + stor(S.task.ord) + '. ' + S.task.regel;
      slots.svar.className = 'ok';
      blip(660, 0.1); sen(function () { blip(880, 0.14); }, 110);
      tala('Rätt! ' + stor(S.task.ord) + '.');
      spår('round_done', Math.round(100 * (S.idx + 1) / lista(S.niva).length));
      sen(nasta, 2100);
      return;
    }
    S.fel++;
    knappar[i].classList.add('fel');
    knappar[i].disabled = true;
    blip(200, 0.18, 'square');
    if (S.fel >= 2) {
      slots.svar.innerHTML = S.task.hint;
      slots.svar.className = 'tips';
      tala(S.task.hint);
      spår('hint');
      sen(function () {
        Array.prototype.forEach.call(knappar, function (b) {
          if (b.dataset.text === S.task.ratt) b.classList.add('hint');
        });
      }, 400);
    } else {
      slots.svar.textContent = 'Nästan. Lyssna igen och prova en annan stavning.';
      slots.svar.className = 'fel';
      tala('Nästan. Prova igen.');
      slots.hor.classList.add('pulserar');
    }
  }

  function nasta() {
    slots.hor.classList.remove('pulserar');
    S.idx++;
    if (S.idx >= lista(S.niva).length) return nivaKlar();
    nyUppgift();
  }

  function nivaKlar() {
    S.lage = 'ruta';
    var antal = lista(S.niva).length;
    slots.rutaText.textContent = S.niva < 3 ? 'Nivå ' + S.niva + ' klar!' : 'Alla nivåer klara!';
    slots.rutaSiffra.textContent = '★ ' + S.stjarnor + ' av ' + antal;
    slots.rutaKnapp.setAttribute('aria-label', S.niva < 3 ? 'Nästa nivå' : 'Spela igen');
    slots.ruta.hidden = false;
    tala(S.niva < 3 ? 'Nivå ' + S.niva + ' klar.' : 'Alla nivåer klara! Du kan skrivkoden.');
    blip(700, 0.12); sen(function () { blip(900, 0.16); }, 140);
    if (S.niva < 3) spår('level', S.niva + 1);
  }

  function startaNivå(n) {
    rensa();
    S.niva = n; S.idx = 0; S.stjarnor = 0;
    slots.stjarn.textContent = '0';
    slots.nivaKnapp.textContent = 'Nivå ' + n;
    slots.ruta.hidden = true;
    slots.hud.hidden = false; slots.spel.hidden = false; slots.start.hidden = true;
    spår('round_start'); spår('level', n);
    tala(window.SKRIV.NIVA_TAL[n]);
    sen(nyUppgift, 900);
    ritaPrickar();
  }

  /* ---------------- händelser ---------------- */
  document.getElementById('spela').addEventListener('click', function () { startaNivå(1); });
  slots.hor.addEventListener('click', function () {
    slots.hor.classList.remove('pulserar');
    if (S.task) tala(stor(S.task.ord) + '.');
  });
  slots.nivaKnapp.addEventListener('click', function () { startaNivå(S.niva >= 3 ? 1 : S.niva + 1); });
  slots.rutaKnapp.addEventListener('click', function () { startaNivå(S.niva < 3 ? S.niva + 1 : 1); });
  slots.ljud.addEventListener('click', function () {
    S.ljud = !S.ljud;
    slots.ljud.textContent = S.ljud ? '🔊' : '🔇';
    slots.ljud.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    slots.ljud.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    if (!S.ljud) { try { if (window.__rostStopp) window.__rostStopp(); } catch (e) {} spår('sound_off'); }
  });

  /* dev/test-hake */
  window.__skriv = { S: S, startaNivå: startaNivå, svara: svara, nyUppgift: nyUppgift, lista: lista };
})();
