# Textdetektiven

Utmaning i engelska för åk 7–9: läs mellan raderna, ton, ironi, opålitliga berättare, fakta eller åsikt och textens syfte – från nivå 1 till Kluring.

![Textdetektiven](https://www.skolappar.org/images/670167b7521ee064123b9ffdb1dff70f.png)

**Spela:** https://textdetektiven.skolappar.org · **På Skolappar:** [skolappar.org/app/textdetektiven](https://www.skolappar.org/app/textdetektiven) · öppen källkod (MIT)

## Om appen

Textdetektiven är läsförståelse på engelska för dig som vill mer – en klurig utmaning för elever i åk 7–9 som tycker att vanliga läsfrågor är för lätta. Du drar slutsatser och bevisar dem genom att peka i texten, ställer in en skribents ton och attityd på ett reglage och sorterar ironi, underdrift, överdrift, situationsironi och dramatisk ironi. Du avslöjar en opålitlig jag-berättare och skiljer fakta från åsikt och vinklade fakta, och avgör vad en text vill: informera, övertala eller sälja. Varje station klättrar från Nivå 1 (åk 7–8) via Nivå 2 (åk 9) till Kluring (gymnasiet), med ledtrådar i tre steg, en extra stjärna utan ledtråd och en förklaring efter varje svar. Alla 81 korta engelska texter är skrivna för appen, förklaringarna är på svenska, och appen tränar läsförståelse, skönlitteratur, nyhetstexter och argumenterande texter enligt Lgr22.

## Läroplanen

Textdetektiven följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Talad engelska och texter som är instruerande, informerande, beskrivande, berättande, diskuterande, argumenterande och kontaktskapande – varje slag för sig eller i olika kombinationer – till exempel samtal, intervjuer, nyheter, reportage och tidningsartiklar. (EN.7-9.2.2)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Skönlitteratur och annan fiktion, även i talad och filmatiserad form. (EN.7-9.2.3)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Strategier för att uppfatta detaljer och förstå sammanhang samt för att anpassa lyssnande och läsning till framställningens form, innehåll och syfte. (EN.7-9.2.5)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Sökning och värdering av innehåll i muntliga och skriftliga källor av olika slag, utifrån olika syften. (EN.7-9.2.6)
- **Engelska, åk 7–9 – Lyssna och läsa – reception:** Språkliga företeelser, däribland uttal, grammatiska strukturer och satsbyggnad, ord med olika stilvärden och fasta språkliga uttryck samt stavning, i det språk eleverna möter. (EN.7-9.2.7)

## Om Skolappar

Textdetektiven är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Textdetektiven körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
python3 -m http.server 8080
```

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

## Innehåll

81 uppgifter (15 per station, 21 i Ironi), minst fem per nivå och station, så en omgång om fem uppgifter dras
ur minst tre gånger så många. `node tests/content.test.cjs` kontrollerar innehållet (bevis som pekar på riktiga
meningar, laddade ord som finns i texten, att varje sort ironi erbjuds på sin nivå).

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
