# Skrivkoden – koncept och testplan

**Mål (en sak):** eleven ska välja rätt stavning av ett ord hon hör, och få regeln som förklarar varför.

**Målgrupp:** svenska åk 7–9. Lgr22 SV.7-9.1.6 "Språkliga strukturer och normer. Stavning,
meningsbyggnad, styckeindelning och olika typer av textbindning. Ordklasser och satsdelar."

**Kärnmekanik (touch först):** Kotten säger ett ord (förinspelad mp3). Tre stavningar står som
stora kort. Ett tryck väljer. Rätt kort blir grönt och regeln skrivs under; fel kort blir rött och
kostar ingen stjärna – efter två fel pulserar rätt kort och ledtråden läses upp.

**Nivåer:** 1 dubbelteckning efter kort vokal (glass, katt, boll, full, nummer), 2 sj-ljudet och
j-ljudet (sjuk, skjorta, stjärna, ljus, hjälp), 3 ändelser och stumma bokstäver (frihet, vänlig,
station, hjärta, leende). 15 uppgifter, 15 stjärnor (stjärna bara på första försöket).

**5-minuterssession:** en nivå tar 1,5–2 minuter, alla tre under fem.

**Belöning barnet kan berätta om:** "Jag kan varför det är två s i glass" – regeln, inte poängen.

**Varför iPad:** två tryckytor stora som handflatan, ingen text att scrolla, ljudet bär ordet och
texten bär regeln, fungerar med ljudet avstängt.

## Testplan (mätbara krav)
1. Spelbart med bara fingret: hela rundan 15/15 med `Input.dispatchTouchEvent` på driftsatt URL.
2. Allt ryms: `scrollHeight-innerHeight = 0` och `scrollWidth-innerWidth = 0` i 1024×768,
   768×1024, 390×844 och 1440×900.
3. Svensk text i barnets nivå: ord och regler ur vanlig svensk rättskrivning, inga påhittade ord.
4. Återkoppling + nytt försök: fel kostar ingen stjärna, ledtråd efter två fel, rätt kort pulserar.
5. Ingen inloggning, ingen reklam, inga länkar ut, ingen tredjeparts-CDN (bara kotten.js).
6. Korrekt fakta: `verify.cjs` jämför varje uppgift mot handskriven facitlista.
7. Ljud: varje mening som sägs har en mp3-fil, `grep -c speechSynthesis` = 0.
8. Kottens hörn tomt (hud-padding 92 px), minsta tryckyta 44 px.
