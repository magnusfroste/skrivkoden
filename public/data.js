/* Skrivkoden – ordlistan. Ett ord per uppgift, tre stavningar, en regel som förklaras. */
window.SKRIV = {
  NIVA_TAL: {
    1: 'Nivå 1. Dubbelteckning.',
    2: 'Nivå 2. Sj-ljudet och j-ljudet.',
    3: 'Nivå 3. Ändelser och stumma bokstäver.'
  },
  NIVA: {
    1: [
      { ord: 'glass', ratt: 'glass', fel: ['glas', 'glace'],
        regel: 'Kort vokal och dubbelt s: glass. Med ett s blir det glas – ett annat ord.',
        hint: 'Rätt svar har två s.' },
      { ord: 'katt', ratt: 'katt', fel: ['kat', 'kaat'],
        regel: 'Kort a och dubbelt t: katt.',
        hint: 'Rätt svar har två t.' },
      { ord: 'boll', ratt: 'boll', fel: ['bol', 'båll'],
        regel: 'Kort o och dubbelt l: boll.',
        hint: 'Rätt svar har två l.' },
      { ord: 'full', ratt: 'full', fel: ['ful', 'fullt'],
        regel: 'Full skrivs med dubbelt l. Ful är ett annat ord och betyder något annat.',
        hint: 'Rätt svar har två l och slutar på l.' },
      { ord: 'nummer', ratt: 'nummer', fel: ['numer', 'nummber'],
        regel: 'Kort u och dubbelt m: nummer.',
        hint: 'Rätt svar har två m.' }
    ],
    2: [
      { ord: 'sjuk', ratt: 'sjuk', fel: ['skjuk', 'sjukk'],
        regel: 'Sj-ljudet skrivs sj i sjuk.',
        hint: 'Rätt svar börjar med sj.' },
      { ord: 'skjorta', ratt: 'skjorta', fel: ['sjorta', 'skjårta'],
        regel: 'Sj-ljudet skrivs skj i skjorta.',
        hint: 'Rätt svar börjar med skj.' },
      { ord: 'stjärna', ratt: 'stjärna', fel: ['sjärna', 'schärna'],
        regel: 'Sj-ljudet skrivs stj i stjärna.',
        hint: 'Rätt svar börjar med stj.' },
      { ord: 'ljus', ratt: 'ljus', fel: ['jus', 'ljuss'],
        regel: 'J-ljudet skrivs lj i ljus.',
        hint: 'Rätt svar börjar med lj.' },
      { ord: 'hjälp', ratt: 'hjälp', fel: ['jälp', 'hjälpp'],
        regel: 'J-ljudet skrivs hj i hjälp.',
        hint: 'Rätt svar börjar med hj.' }
    ],
    3: [
      { ord: 'frihet', ratt: 'frihet', fel: ['frihed', 'friheet'],
        regel: 'Ändelsen -het skrivs med h: frihet.',
        hint: 'Rätt svar slutar på het.' },
      { ord: 'vänlig', ratt: 'vänlig', fel: ['vännlig', 'vänligg'],
        regel: 'Ändelsen -lig har ett n: vänlig.',
        hint: 'Rätt svar har ett n efter ä.' },
      { ord: 'station', ratt: 'station', fel: ['stasion', 'statione'],
        regel: 'Ljudet i slutet av station skrivs -tion.',
        hint: 'Rätt svar slutar på tion.' },
      { ord: 'hjärta', ratt: 'hjärta', fel: ['järta', 'hjerta'],
        regel: 'Hjärta börjar med hj, och e-ljudet skrivs ä.',
        hint: 'Rätt svar börjar med hj och har ä.' },
      { ord: 'leende', ratt: 'leende', fel: ['leände', 'lende'],
        regel: 'Verb som slutar på -a får -ande (springa → springande). Le får -ende: leende.',
        hint: 'Rätt svar har två e i mitten.' }
    ]
  }
};
