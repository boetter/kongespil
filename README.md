# Kongerækken

Spil dig gennem godt tusind års danmarkshistorie fra Gorm den Gamle til Frederik 10. Undervejs rister du runer, bygger en ringborg og afgør, hvem der må stemme ved det første folketingsvalg. Spillet rummer 54 regenter, 108 hovedopgaver fordelt på 13 spiltyper og fem frivillige bonusspil. Det kører i browseren på mobil og computer uden en konto.

## Kom i gang

Vælg **Start regeringstid** hos Gorm. Løs to opgaver, find en skat og vælg **Giv kronen videre**. Du får fortællingen om tronskiftet, før du overtager rollen som den næste regent.

- Under **Din rejse** kan du stryge sidelæns gennem portrætterne. Vælg **Vis alle** for at søge på navn, årstal eller skat og filtrere efter periode. Du kan læse om alle regenter fra start, også dem med en lås. Åbn **Baggrund for opgaverne** under portrættet for at genlæse forklaringerne.
- Tryk på mønterne eller pokalen for at åbne **Skatkammeret**. Her finder du dine bedrifter, din samling og bonusspillene. Et bonusspil åbner, når du har klaret begge opgaver hos den tilhørende regent.
- Vælg **Træn rækkefølgen** i menuen for at øve fem tronskifter ad gangen. Du kan åbne **Læs om tronskiftet** før hvert svar. Spillet gemmer din rekord, og træningen påvirker ikke dine mønter.

## Hjælp undervejs

Både den historiske baggrund og spillereglerne er gratis. Alle forklaringer ligger i spillet og virker også offline.

| Vælg | Det får du | Pris |
| --- | --- | --- |
| **Baggrund** under spørgsmålet | De navne, begivenheder og sammenhænge, du skal bruge. I runeopgaven hedder afsnittet **Hvorfor T og ikke D?** | Gratis |
| **Hjælp** | En kort vejledning til den aktuelle opgave under **Sådan gør du**. | Gratis |
| **Ordbog** i menuen eller under Hjælp | Forklaringer på ord fra dit kapitel. Søg også i ord, bøjningsformer og forklaringer. Prøv fx »brudsølv«. | Gratis |
| **Vis spor** under Hjælp | Et ekstra fingerpeg om løsningen. I nogle spil lyser en brik op, eller du får længere tid til at ramme. | Op til 15 spilmønter én gang pr. opgave i en runde |

Du kan også åbne ordbogen via **Slå ord op** i de fleste baggrundstekster. Kun det valgfrie spor kan koste mønter. Et eventuelt fradrag står på knappen og gælder kun belønningen for den aktuelle opgave. Der er ingen køb for rigtige penge.

I præcisionsopgaver kan du vælge **Roligt spil** og selv flytte mærket til det orange felt. Det koster ingen mønter. Når din enhed er indstillet til reduceret bevægelse, er **Roligt spil** valgt fra start.

## Mønter og stjerner

En løst opgave giver op til 100 mønter. Hvert forkert forsøg trækker 10 mønter fra. Du får altid mindst 50, uanset hvor mange gange du prøver, og om du bruger et spor. De to hovedopgaver giver tilsammen én stjerne ved 100–159 mønter, to ved 160–199 og tre ved 200.

Ved genspil tæller kun dit bedste samlede resultat hos hver regent og din bedste score i hvert bonusspil. Du kan samle 162 stjerner og 11.300 mønter i alt, heraf 500 i bonusspillene.

## Gem dit spil og spil offline

Spillet gemmer dine resultater, din igangværende runde og dit lydvalg i browserens `localStorage` under `kongeraekken.v1`. Vælg **Fortsæt regeringstid** eller **Fortsæt bonusspil** efter en genindlæsning. Den aktuelle opgave starter forfra, men fejl, valgte spor og point fra første opgave huskes. Der er plads til én ufærdig runde. Starter du et andet kapitel eller bonusspil, erstatter det den ufærdige runde.

Fremgang synkroniseres ikke mellem browsere, enheder, domæner eller en lokal fil og et websted. Sletter du browserens lokale data, mister du din fremgang. Hvis browseren blokerer lagring, kan du spille, så længe siden er åben. Spillet sender ingen statistik eller spillernavne til en server.

På HTTPS eller localhost henter den byggede webudgave en offlinekopi ved første besøg i en browser med understøttelse af service workers. Vent, til alle filer er hentet, inden du afbryder forbindelsen. Du kan også føje spillet til hjemmeskærmen på telefoner, der understøtter det. Browseren kan senere frigøre pladsen igen. Eksterne kildehenvisninger kræver internet.

## Kør og udgiv spillet

Åbn **enkeltfilen** `Kongeraekken.html` i en browser, der tillader JavaScript i lokale filer. Nogle telefoners filvisere blokerer JavaScript. Brug i så fald webudgaven via HTTPS.

Til **manuel udgivelse på Netlify** skal du pakke `Kongeraekken-Netlify.zip` ud og trække mappen med `index.html` i roden ind på Netlify Drop eller i feltet til manuel udgivelse på et eksisterende websted.

Til **lokal udvikling** skal du bruge Node.js 22.12 eller nyere og npm. Start udviklingsserveren fra projektmappen.

```sh
npm ci
npm run dev
```

Stands udviklingsserveren med Ctrl+C. Kør derefter testene, byg produktionsudgaven, og prøv den lokalt.

```sh
npm test
npm run build
npm run preview
```

Efter et build kan `npm run standalone` samle spillet i `Kongeraekken.html`. Til Netlify skal du bruge indholdet af `dist/`.

Ved **udgivelse fra Git** skal du vælge projektmappen som base på Netlify. Filen `netlify.toml` angiver byggekommandoen `npm run build` og udgivelsesmappen `dist`. Spillet kræver ingen serverfunktioner, databaser eller API-nøgler. Billeder og skrifttyper følger med.

Undgå automatisk omskrivning af filer og tilføjelse af scripts efter build. Offlinekopien kontrollerer filernes indhold. Efter en opdatering skal du lukke alle faner med den gamle version, før den nye kan tage over.

## Historien og kilderne

Rækkefølgen bygger på tabellen i `Kongerækken.docx`. Word-filen er uændret og er ikke nødvendig for at bygge eller spille spillet. De 54 henvisninger i `src/content/reading.js` stammer fra listen og er ændret til HTTPS. Nogle af de ældre links kan være flyttet.

Spillet gør plads til usikre årstal og samtidige konger.

- Der var konger i Danmark før Gorm. Hans første regeringsår er ukendt.
- I listen slutter Svend Estridsens regeringstid i 1074, mens hans dødsår står som 1076. Spillet bruger 1076 ved tronskiftet og nævner usikkerheden.
- I 1146–1157 spiller du rivalerne Svend Grathe og Knud 5. efter tur. Valdemar den Store træder ind som enekonge i 1157.
- Christoffer 2.s to perioder er samlet i ét kapitel. Spillet går derefter tilbage til Valdemar 3. Tidslinjen markerer de kongeløse perioder 1332–1340 og 1533–1534.
- Erik af Pommern vises fra valget i 1396 og som selvstændig regent fra 1412. Frederik 10. bruger sin titel efter tronskiftet i 2024.

Spilscener og regneeksempler forenkler historien. Portrætter, genstande og landskaber er AI-genererede fortolkninger. Især de ældste regenters udseende er ukendt. Runerne på malerierne er dekorative og kan afvige fra de faktiske indskrifter.

De supplerende historiske oplysninger er ikke alle efterprøvet i eksterne kilder. Ved undervisningsbrug bør de relevante kapitler kontrolleres mod faglige kilder. Gode indgange er [Danmarkshistorien på Lex](https://danmarkshistorien.lex.dk/), [Nationalmuseet](https://natmus.dk/), [Folketinget](https://www.ft.dk/) og [Kongehuset](https://www.kongehuset.dk/).

## Videre udvikling

- Redigér regenterne i `src/content/start.js` og `src/content/partA.js` til `partD.js`. Bonusspillene knyttes til regentens nummer i `src/content/bonus.js`. Hver opgave har en gratis baggrundstekst i `context`, et valgfrit spor i `hint` og en forklaring til den løste opgave i `fact`.
- Find vejledningerne under **Hjælp** og ordbogens søgefunktion i `src/knowledge.js`. Redigér opslagsord, forklaringer og bøjningsformer i `src/content/ordbog.js`.
- Spiltyperne ligger i `src/Games.jsx` og `src/Bonus.jsx`. `src/progress.js` styrer mønter, stjerner, rekorder og lokal lagring. Portrætterne i `public/art/` er nummereret fra `1.webp` til `54.webp`. Skattene har `r` foran samme nummer.
- `scripts/verify.mjs` kontrollerer blandt andet opgavernes struktur, mulige svar, rækkefølge og billeder før hvert build. `npm test` tester blandt andet point, genspil og lagring. Historiske udsagn kræver en særskilt faglig gennemgang.

De medfølgende skrifttyper og biblioteker har egne licenser. Se `public/licenser.txt`.
