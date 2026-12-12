# Kongerækken

Et dansk, lokalt historiespil fra Gorm den Gamle til Frederik 10. Der er 54 kapitler, 108 hovedopgaver, fem frivillige bonusspil, en kronologisk læsebog med søgning og fem spørgsmål i hver træningsrunde.

## Spil, byg og udgiv

- **Prøv det straks** ved at åbne den færdige Kongeraekken.html i en browser, der tillader lokal JavaScript. Telefoners filvisere kan blokere JavaScript. Webudgaven på HTTPS giver den mest pålidelige mobiloplevelse.
- **Manuel Netlify-udgivelse** kræver kun indholdet af den udpakkede Kongeraekken-Netlify.zip. Træk mappen med index.html i roden ind på Netlify Drop. Du kan også vælge en eksisterende sides manuelle udgivelsesfelt.
- **Lokal udvikling** kræver Node 22.12 eller nyere og npm. Kør `npm ci`, så `npm run dev`. Kør `npm test` og `npm run build` for en kontrolleret produktionsudgave. Med `npm run preview` kan den afprøves lokalt.
- **Fra et Git-projekt** skal projektmappen vælges som base på Netlify. netlify.toml angiver `npm run build` og `dist`. Der er ingen serverfunktioner, konti, hemmelige nøgler, eksterne skrifttyper eller databaser.
- **Ny enkeltfil** dannes efter build med `npm run standalone`. Den statiske mappe dist er den version, der skal på Netlify.

## Spillets regler

Tryk på den røde knap for at begynde. Efter to opgaver får du et samlerobjekt og kan spille som næste regent. Tryk på bogrullen for at læse om alle regenterne. I menuen finder du træning, skatte, bonusser og baggrunden for historien.

En opgave giver mellem 50 og 100 mønter. En fejl koster 10, hjælp koster én gang 15. To svar giver tilsammen én stjerne, to ved mindst 160 og tre ved 200. Kun den bedste samlede score tæller ved genspil. Der er 10.800 mønter i hovedspillet og 500 ekstra i bonusspillene. Under præcisionsopgaverne kan du vælge roligt spil. Reduceret bevægelse i enhedens indstillinger aktiverer dette fra start.

Spillet gemmer i browserens localStorage under kongeraekken.v1. Den aktuelle opgave starter forfra efter en genindlæsning. Allerede afsluttede opgaver huskes. Der er ingen synkronisering på tværs af enheder, domæner eller lokalfil og websted. Der sendes ingen statistik eller spillernavne til nogen server. Henvisninger åbnes kun, når spilleren vælger dem.

Webudgavens service worker henter filer ved første fulde besøg på HTTPS eller localhost. Vent på, at overførslen er afsluttet, inden forbindelsen afbrydes. Cacheplads kan frigøres af browseren. En ny version tages i brug, når fanerne med den gamle er lukket. Undlad automatisk omskrivning eller indlejring af scripts i de byggede filer, da offlinekopien kontrollerer filernes indhold.

## Indhold og kilder

Spillets 54 personer følger Kongerækken.docx i projektet. Word-filen er uændret og er hverken nødvendig i spillet eller med i udgivelsespakken. De 54 henvisninger i src/content/reading.js kommer fra den liste og er ændret til HTTPS. Det er ældre henvisninger, som kan være flyttet. De eksterne historiske artikler var utilgængelige under udarbejdelsen. Kontrollér derfor oplysninger mod faglige kilder inden brug som autoritativt undervisningsmateriale. Gode indgange er [Danmarkshistorien på Lex](https://danmarkshistorien.lex.dk/), [Nationalmuseet](https://natmus.dk/), [Folketinget](https://www.ft.dk/) og [Kongehuset](https://www.kongehuset.dk/).

- Gorms første regeringsår er ukendt. Der var konger i Danmark før Gorm.
- Svend Estridsens dødsår er i listen angivet som både 1074 og 1076. Spillet bruger 1076 og beskriver usikkerheden.
- I 1146–1157 følger spilleren rivalerne efter tur. Valdemar den Store placeres ved magten som enekonge i 1157. Christoffer 2.s to perioder behandles sammen. Rigets kongeløse perioder indgår i tidslinjen.
- Erik af Pommern vises fra valget i 1396 og som selvstændig regent fra 1412. Frederik 10. bruger sin titel efter tronskiftet i 2024.
- Dialog, spilscener, opgavetallene i modeller og billedmotiver er fortolkninger. Statisk, AI-genereret billedkunst. Især de ældste portrætter er frie rekonstruktioner. Tegn i malerierne er dekorative og kan afvige fra de faktiske indskrifter.

## Videre udvikling

Redigér regenterne i src/content/start.js og partA.js til partD.js. Spiltyperne bor i src/Games.jsx og src/Bonus.jsx. Bonusniveauerne er koblet til regentens nummer i src/content/bonus.js. Portrætter er nummereret fra 1.webp til 54.webp i public/art. Samlerobjekter har r foran samme nummer. src/progress.js styrer stjerner, mønter, rekorder og lokal lagring.

scripts/verify.mjs kontrollerer indholdsstruktur, mulige svar, rækkefølge og billeder før hvert build. De fem testgrupper dækker også lagring og point. Browserprøver er kørt særskilt i Chromium. Både hovedspillet og de fem ekstra spil er gennemført. Der er ikke udført en fysisk test på iPhone eller Android.

De medfølgende skrifttyper og biblioteker har egne licenser. Se public/licenser.txt.
