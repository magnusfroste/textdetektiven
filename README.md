# Textdetektiven

Avancerad läsförståelse på engelska för åk 7–9 – en utmaning för dig som vill mer än vanliga läsfrågor:
dra slutsatser och bevisa dem, höra ton och attityd i ordval, känna igen ironi, genomskåda en opålitlig
jag-berättare, skilja fakta från åsikt och avgöra vad en text vill. Korta engelska originaltexter
(skrivna för appen), gränssnitt och förklaringar på svenska. Ren HTML, CSS och JavaScript utan byggsteg;
`core.js` är Skolappars stationsmotor (oförändrad), `texts.js` är innehållet och `app.js` skärmarna.

## Stationer
1. **Ledtrådar** (inferens) – välj slutsatsen och *bevisa* den genom att trycka på meningen i texten som stöder
   den. Meningar som inte bevisar något får en förklaring ("det är vad han påstår – inget bevis").
2. **Tonläget** (ton och attityd) – först ett labb: byt ord i en beskrivning (slim/thin/skinny,
   careful/strict/stingy …) och se tonmätaren slå – fakta ändras inte, bara laddningen. Förutsäg innan regeln
   visas. Sedan: ställ in skribentens attityd på ett reglage, se de laddade orden markeras och välj tonen.
3. **Ironi** – dra situationskortet till rätt låda (eller tryck): bokstavligt / verbal ironi (nivå 1), plus
   underdrift och överdrift (nivå 2), situationsironi och dramatisk ironi (Kluring).
4. **Berättaren** (opålitlig berättare) – hitta bevis i berättarens egna ord för att hen inte berättar hela
   sanningen; från nivå 2 är det en **Utmaning med flera vägar**: hitta två bevis av tre eller fyra. Kluring:
   naiva berättare (ett barn, en självgod granne) som säger sanningen utan att förstå den.
5. **Fakta eller åsikt** – sortera varje mening (fakta / åsikt / blandat = kontrollerbar kärna i värdeord)
   och välj textens syfte. Kluring: citat (det är ett faktum att någon sa en åsikt), förutsägelser och reklam
   som ser ut som nyheter.
6. **Slutfallet** – åtta blandade uppgifter från alla stationer, med samma stege och ledtrådar.

## Utmaningen
- **Stege per station:** Nivå 1 (åk 7–8) → Nivå 2 (åk 9) → **Kluring** (smakprov på gymnasiet). Eleven väljer
  startnivå; två rätt i rad på första försöket ger en nivå upp, två missar i rad ett steg ner. Högsta nivå visas
  på stationens kort och i resultatet.
- **Ledtrådar i tre steg:** knuff → metod → ett steg på vägen, aldrig svaret direkt. Rätt utan ledtråd ger en
  extra stjärna (2 i stället för 1).
- **Förklaring efter varje uppgift** ("Därför: …") och en förklaring av just det fel man gjorde.
- **Missade uppgifter kommer tillbaka** i slutet av omgången (räknas inte). **Klar** efter fyra rätt i rad.
- Varje station börjar med regeln på en rad och ett löst exempel, och slutar med "Det här kan du nu" kopplat
  till Lgr22 och en diskussionsfråga för klassen. "Visa för klassen" gör texten större för projektor.

## Lgr22 (engelska, 7–9)
- **EN.7-9.2.2** Texter som är … diskuterande, argumenterande … till exempel nyheter, reportage och tidningsartiklar.
- **EN.7-9.2.3** Skönlitteratur och annan fiktion.
- **EN.7-9.2.5** Strategier för att uppfatta detaljer och förstå sammanhang samt anpassa läsningen till
  framställningens form, innehåll och syfte.
- **EN.7-9.2.6** Sökning och värdering av innehåll i muntliga och skriftliga källor.
- **EN.7-9.2.7** Språkliga företeelser, däribland … ord med olika stilvärden.

Samma id:n finns i `curriculum.json`.

## Innehåll
81 uppgifter (15 per station, 21 i Ironi), minst fem per nivå och station, så en omgång om fem uppgifter dras
ur minst tre gånger så många. `node tests/content.test.cjs` kontrollerar innehållet (bevis som pekar på riktiga
meningar, laddade ord som finns i texten, att varje sort ironi erbjuds på sin nivå).

## Skolappar
- Kottens hörn (uppe till vänster, 80 × 80 px) är tomt på alla skärmar.
- Kodsnutten `kotten.js` rapporterar `round_start`, `level` (stationens nummer), `hint`, `round_done` och `sound_off`.
- Inget lämnar enheten; stjärnor och nivåer sparas i `localStorage`. Ljud görs i webbläsaren, ingen talsyntes.
