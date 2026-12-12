export default [
  {
    id: 42,
    name: 'Frederik 4.',
    years: '1699–1730',
    hook: 'Gå fra midt i februar til marts på én nat.',
    intro:
      'Du arver enevælden efter din far, Christian 5. Din første vinter som konge bliver usædvanlig kort, for hele riget skal skifte kalender.',
    legacy:
      'I 1728 brændte store dele af København. På loftet over Trinitatis Kirke gik universitetsbibliotekets bøger og uerstattelige håndskrifter op i røg.',
    transition:
      'Din søn Christian 6. overtager tronen i 1730. Han går højt op i sin tro, og det får snart betydning for alle unge i riget.',
    relic: 'Almanakken fra 1700',
    tasks: [
      {
        kind: 'dial',
        title: 'De forsvundne datoer',
        prompt:
          'Efter 18. februar 1700 er det pludselig 1. marts. Den gamle februar havde 29 dage. Hvor mange datoer skal ud af almanakken?',
        min: 1,
        max: 15,
        step: 1,
        value: 11,
        unit: 'dage',
        hint: 'Tæl alle datoer fra og med den 19. til og med den 29.',
        fact: 'Danmark og Norge gik over til den gregorianske kalender. Søndag den 18. februar blev fulgt af mandag den 1. marts. Ugedagene kørte videre.',
      },
      {
        kind: 'seal',
        title: 'Sten over skoleporten',
        prompt:
          'På kronens jord bygges skoler til landsbyernes børn. Ram guldfeltet, så stenhuggeren får din indskrift på plads over døren.',
        mark: 'Hug i sten',
        hint: 'Se på markørens rytme, og tryk, lige når den glider ind på guldet.',
        fact: 'Fra 1721 lod Frederik 4. opføre omkring 240 rytterskoler på krongodset. Navnet kom af distrikterne, der skulle forsørge hærens rytteri.',
      },
    ],
  },
  {
    id: 43,
    name: 'Christian 6.',
    years: '1730–1746',
    hook: 'Følg en bondedreng fra skolen til godset.',
    intro:
      'Du efterfølger din far, Frederik 4. Du vil have fromme undersåtter, og godsejerne vil have folk nok til at dyrke jorden.',
    legacy:
      'Det første Christiansborg Slot blev bygget under Christian 6. Kun godt et halvt århundrede efter indvielsen stod slottet i flammer.',
    transition:
      'Da du dør i 1746, arver din søn Frederik 5. tronen. Skuespillerne får igen lov at optræde offentligt i København.',
    relic: 'Degnens katekismus',
    tasks: [
      {
        kind: 'cipher',
        title: 'Bundet til godset',
        prompt:
          'En ung bondekarl vil flytte fra fødegodset i 1733. Godsejeren kan sige nej. Hvilket bånd holder karlen fast på hans hjemstavn?',
        word: 'STAVNSBÅND',
        hint: 'Tag STAVN fra hjemstavn, tilføj et S, og slut med BÅND.',
        fact: 'Stavnsbåndet bandt i første omgang mænd af bondestanden fra 14 til 36 år til deres fødegods. Aldersgrænserne blev senere udvidet.',
      },
      {
        kind: 'chain',
        title: 'På kirkebænken',
        prompt:
          'En dreng øver sig til konfirmationen. Husk hans vej fra læsebogen til pladsen foran præsten, og gentag den.',
        steps: ['Kend bogstaver', 'Læs katekismus', 'Svar præsten', 'Bliv konfirmeret'],
        hint: 'Først bogstaver og bog. Så står drengen foran præsten.',
        fact: 'Konfirmation blev obligatorisk i 1736. Børn skulle lære kristendom, og i 1739 kom en forordning om skoler på landet.',
      },
    ],
  },
  {
    id: 44,
    name: 'Frederik 5.',
    years: '1746–1766',
    hook: 'Byg en helt ny bydel omkring fire palæer.',
    intro:
      'Du overtager tronen efter din far, Christian 6. I anledning af din slægts 300-årsjubilæum skal København have en ny bydel, Frederiksstaden.',
    legacy:
      'I 1755 overtog kronen de danske kolonier i Vestindien fra et handelskompagni. På øernes plantager blev slavegjorte mennesker tvunget til at producere sukker.',
    transition:
      'Din søn Christian 7. er kun 16 år, da du dør. Han bliver enevældig konge i januar 1766, få dage før sin 17-års fødselsdag.',
    relic: 'Eigtveds byplan',
    tasks: [
      {
        kind: 'budget',
        title: 'Sten til slotspladsen',
        prompt:
          'Fire adelige familier vil bygge hver sit palæ på Amalienborg. I spillet skal hver bruge seks læs sten. Vælg de rette leverancer.',
        target: 24,
        goods: [
          ['Roskilde', 11],
          ['Holbæk', 8],
          ['Køge', 7],
          ['Helsingør', 5],
          ['Rønne', 4],
        ],
        hint: 'Begynd med de to største leverancer. Nu mangler der fem læs.',
        fact: 'Arkitekten Nicolai Eigtved gav palæerne ens facader. Først efter Christiansborgs brand i 1794 flyttede kongefamilien til Amalienborg.',
      },
      {
        kind: 'pair',
        title: 'Gæster i hovedstaden',
        prompt:
          'Det københavnske kulturliv blomstrer. Hjælp hver gæst hen til den rigtige bygning eller institution.',
        pairs: [
          ['En ung malerelev', 'Kunstakademiet'],
          ['En komedieskuespiller', 'Teatret på Kgs. Nytorv'],
          ['En patient uden penge', 'Frederiks Hospital'],
        ],
        hint: 'Maleren skal undervises, skuespilleren skal på scenen, og patienten skal have pleje.',
        fact: 'I 1748 åbnede teatret på Kongens Nytorv, i 1754 fik Kunstakademiet sin fundats, og i 1757 åbnede Frederiks Hospital for fattige syge.',
      },
    ],
  },
  {
    id: 45,
    name: 'Christian 7.',
    years: '1766–1808',
    hook: 'Sæt trykpressen fri, og følg magten ved hoffet.',
    intro:
      'Som Frederik 5.s søn arver du al magt på papiret. Du lever med psykisk sygdom, og folk i din nærhed får stor indflydelse på regeringens beslutninger.',
    legacy:
      'I 1792 besluttede Danmark-Norge at forbyde dansk transatlantisk slavehandel fra 1803. Slaveriet fortsatte i Dansk Vestindien til 1848.',
    transition:
      'Du dør i Rendsborg i 1808. Din søn har allerede styret riget som kronprins i 24 år. Nu bliver han kong Frederik 6.',
    relic: 'Et frit trykt skrift',
    tasks: [
      {
        kind: 'seal',
        title: 'Tryk uden tilladelse',
        prompt:
          'Det er 1770. Din livlæge Struensee får ophævet forhåndscensuren. Tryk de første ark, når valsen passerer guldfeltet.',
        mark: 'Tryk et ark',
        hint: 'Vent ved kanten af guldfeltet. Hver træffer giver et nyt ark.',
        fact: 'Nu kunne en tekst gå i trykken uden en censors godkendelse først. Snart udkom også grove angreb på Struensee selv. Friheden blev hurtigt begrænset.',
      },
      {
        kind: 'order',
        title: 'Hvem har magten?',
        prompt:
          'Hoffets dagbog er faldet fra hinanden. Læg bladene i orden fra livlægens vej til magten til kronprinsens landboreformer.',
        items: [
          'Struensee får kongens tillid',
          'Et kup fælder livlægen',
          'Kronprins Frederik tager magten',
          'Stavnsbåndet begynder at løsne sig',
        ],
        hint: 'Livlægen falder i 1772. Kronprinsen tager magten i 1784 og støtter reformerne.',
        fact: 'I 1788 begyndte en gradvis ophævelse af stavnsbåndet. Først i 1800 var de sidste mænd løst fra båndet til deres fødegods.',
      },
    ],
  },
  {
    id: 46,
    name: 'Frederik 6.',
    years: '1808–1839',
    hook: 'Veksl de gamle sedler, og del et rige.',
    intro:
      'Som kronprins har du længe styret for din far Christian 7. Nu er du selv konge, og krigen på Napoleons side udhuler pengenes værdi.',
    legacy:
      'I 1814 fik Danmark nye skolelove. Børn på landet skulle både passe skolen og hjælpe til derhjemme, så mange gik kun i skole hver anden dag.',
    transition:
      'Ingen af dine sønner overlever dig. I 1839 går kronen til din fætter Christian 8., som allerede har prøvet at være konge i Norge.',
    relic: 'En rigsbankdalerseddel',
    tasks: [
      {
        kind: 'weigh',
        title: 'Penge ombyttes',
        prompt:
          'Det er 1813. Én ny rigsbankdaler svarer til seks gamle papirdalere. Fordel spillets sedler, så du har samme værdi på hver side.',
        left: 'Gamle sedler',
        right: 'Nye sedler',
        factor: [1, 6],
        total: 14,
        hint: 'For hver ny seddel skal du have seks gamle. To nye svarer til tolv gamle.',
        fact: 'Ved pengereformen i 1813 blev seks rigsdaler i gamle kurantsedler vekslet til én rigsbankdaler. Krisen kaldes statsbankerotten.',
      },
      {
        kind: 'sort',
        title: 'Post efter Kielerfreden',
        prompt:
          'I 1814 må du afstå Norge til Sveriges konge. Island, Færøerne og Grønland bliver hos Danmark. Fordel posten.',
        bins: ['Norge', 'Hos Danmark'],
        items: [
          ['Bergen', 0],
          ['Island', 1],
          ['Trondheim', 0],
          ['Grønland', 1],
          ['Færøerne', 1],
        ],
        hint: 'Bergen og Trondheim er norske byer. De tre andre bliver hos Danmark.',
        fact: 'Nordmændene vedtog deres egen grundlov på Eidsvoll i maj. Senere samme år gik Norge i union med Sverige og beholdt en revideret grundlov.',
      },
    ],
  },
  {
    id: 47,
    name: 'Christian 8.',
    years: '1839–1848',
    hook: 'Find kongen, der fik to forskellige kroner.',
    intro:
      'Du arver tronen efter din fætter Frederik 6. Som Christian 8. bliver du den sidste danske konge, der regerer enevældigt fra først til sidst.',
    legacy:
      'Flere og flere forlangte politisk indflydelse. De rådgivende stænderforsamlinger kunne komme med forslag, men kongen havde stadig det sidste ord.',
    transition:
      'Da du dør i januar 1848, arver din søn Frederik 7. enevælden. I løbet af få uger strømmer nyheder om revolutioner gennem Europa.',
    relic: 'Togbilletten til Roskilde',
    tasks: [
      {
        kind: 'puzzle',
        title: 'To navne, ét ansigt',
        prompt:
          'Saml portrættet af den norske konge Christian Frederik, som blev dansk konge et kvart århundrede senere.',
        puzzleType: 'portrait',
        hint: 'Se på forlægget. Begynd med øjnene, og følg ansigtets kontur ned mod kraven.',
        fact: 'I maj 1814 valgte den norske rigsforsamling Christian Frederik til konge. Han abdicerede allerede i oktober. I 1839 fik han den danske krone.',
      },
      {
        kind: 'dial',
        title: 'Afgang fra København',
        prompt:
          'Sæt årstallet på billetten til Roskilde. Det første tog på strækningen kører otte år efter din danske tronbestigelse i 1839.',
        min: 1840,
        max: 1850,
        step: 1,
        value: 1847,
        unit: '',
        hint: 'Læg otte til 1839. Året efter togets første tur dør Christian 8.',
        fact: 'I 1847 åbnede den første jernbane i det nuværende Danmark. I hertugdømmet Holsten kørte der allerede fra 1844 tog mellem Altona og Kiel.',
      },
    ],
  },
  {
    id: 48,
    name: 'Frederik 7.',
    years: '1848–1863',
    hook: 'Giv magten fra dig, og åbn den første valgdag.',
    intro:
      'Du har knap nok arvet tronen efter Christian 8., før et stort optog i København kræver forandring. Nu skal landets første frie grundlov skrives.',
    legacy:
      'Også på den anden side af Atlanten ændrede magten sig. Efter et oprør på Sankt Croix i juli 1848 blev slaveriet ophævet i Dansk Vestindien.',
    transition:
      'Du dør uden børn i 1863. Prins Christian af Glücksborg er på forhånd udpeget som tronfølger. Med ham får Danmark en ny kongeslægt.',
    relic: 'Junigrundloven',
    tasks: [
      {
        kind: 'chain',
        title: 'Fra gaden til Grundloven',
        prompt:
          'Folkemængden nærmer sig Christiansborg. Husk rækken af begivenheder, der fører frem til din underskrift den 5. juni 1849.',
        steps: ['Folketog', 'Ny regering', 'Grundlovsforslag', 'Underskrift'],
        hint: 'Optoget kommer først. Så danner kongen regering, og arbejdet med grundloven begynder.',
        fact: 'Junigrundloven satte grænser for kongens magt. Lovene skulle nu vedtages af både kongen og Rigsdagen, der bestod af Folketinget og Landstinget.',
      },
      {
        kind: 'pick',
        title: 'Hvem står på valglisten?',
        prompt:
          'Find en mand på mindst 30 år. Tjenestefolk uden egen husstand er udelukket. Alle opfylder de øvrige valgkrav.',
        options: [
          'Syerske, 42 år, egen husstand',
          'Svend, 27 år, egen husstand',
          'Skomager, 34 år, egen husstand',
          'Tjenestekarl, 39 år, ingen egen husstand',
        ],
        correct: [2],
        hint: 'Skomageren er både gammel nok og herre i eget hus.',
        fact: 'I 1849 fik kun omkring 15 procent af befolkningen valgret til Folketinget. Blandt de udelukkede var kvinder og tjenestefolk uden egen husstand.',
      },
    ],
  },
  {
    id: 49,
    name: 'Christian 9.',
    years: '1863–1906',
    hook: 'Send dine børn ud til Europas kongehuse.',
    intro:
      'Du er den første glücksborger på tronen. Allerede i 1864 mister Danmark Slesvig, Holsten og Lauenborg efter nederlaget til Preussen og Østrig.',
    legacy:
      'På landet fandt mælkebønder en ny måde at samarbejde på. I Hjedding i 1882 gik de sammen om et andelsmejeri og delte udbyttet efter leveret mælk.',
    transition:
      'Din ældste søn har været kronprins i over 42 år, da du dør i 1906. Som 62-årig bliver han endelig Frederik 8.',
    relic: 'Familiefotoet fra Fredensborg',
    tasks: [
      {
        kind: 'pair',
        title: 'Europas svigerfar',
        prompt:
          'Familien samles på Fredensborg. Læg et hjemrejsekort ved hver kuvert. Hvilket land blev dit barn konge, dronning eller kejserinde i?',
        pairs: [
          ['Alexandra', 'Storbritannien'],
          ['Dagmar', 'Rusland'],
          ['Vilhelm, kaldet Georg', 'Grækenland'],
          ['Frederik', 'Danmark'],
        ],
        hint: 'Dagmar blev zarina. Georg fik trone i Athen, og Alexandra giftede sig med Edward.',
        fact: 'De mange forbindelser gav Christian 9. tilnavnet Europas svigerfar. Dronning Louise spillede en stor rolle i familiens ægteskaber.',
      },
      {
        kind: 'pick',
        title: 'Et flertal imod dig',
        prompt:
          'En regering må ikke have et flertal imod sig. Hvilke to kandidater kan danne regering i spillets Folketing med ni mandater?',
        options: [
          '2 støtter, 5 afviser, 2 uafklarede',
          '5 støtter, 4 afviser',
          '4 støtter, 3 afviser, 2 uafklarede',
          '3 støtter, 6 afviser',
        ],
        correct: [1, 2],
        hint: 'En kandidat er ude, hvis mindst fem allerede afviser regeringen.',
        fact: 'I 1901 fik Venstre regeringsmagten. Princippet om, at en regering ikke kan sidde med et flertal i Folketinget imod sig, kom i Grundloven i 1953.',
      },
    ],
  },
  {
    id: 50,
    name: 'Frederik 8.',
    years: '1906–1912',
    hook: 'Åbn valgstedet, og last et banebrydende skib.',
    intro:
      'Efter din fars lange regeringstid er det blevet din tur. Både kvinder og tjenestefolk kræver nu en stemme, når der skal vælges politikere.',
    legacy:
      'I 1907 blev der vedtaget en lov om støtte til anerkendte arbejdsløshedskasser. Medlemmernes egne bidrag fik følgeskab af offentlige tilskud.',
    transition:
      'Du dør pludseligt på en spadseretur i Hamborg i maj 1912. Din ældste søn arver tronen som Christian 10.',
    relic: 'Et kommunalt valgkort',
    tasks: [
      {
        kind: 'sort',
        title: 'To slags stemmeurner',
        prompt:
          'I 1909 kan kvinder for første gang stemme ved kommunalvalg i hele Danmark. Hvilke valg er lokale, og hvilke må vente?',
        bins: ['Lokalt i 1909', 'Må vente'],
        items: [
          ['Byrådet i Aarhus', 0],
          ['Folketinget', 1],
          ['Sognerådet på landet', 0],
          ['Landstinget', 1],
        ],
        hint: 'Byråd og sogneråd styrer lokalt. Folketinget og Landstinget hører til på rigsniveau.',
        fact: 'Valgloven fra 1908 gav kvinder og tjenestefolk kommunal valgret. Først med Grundloven i 1915 fik de også valgret til Rigsdagen.',
      },
      {
        kind: 'budget',
        title: 'Selandia lægger fra kaj',
        prompt:
          'København, 1912. Motorskibet Selandia skal til Asien. Fyld de sidste 20 pladser i spillets lastrum uden at dele et parti.',
        target: 20,
        goods: [
          ['Maskindele', 9],
          ['Tekstiler', 8],
          ['Glasvarer', 6],
          ['Papir', 5],
          ['Værktøj', 4],
        ],
        hint: 'Begynd med ni kasser maskindele. To andre partier skal tilsammen fylde elleve.',
        fact: 'Selandia fra B&W var blandt verdens første store oceangående motorskibe. Dieselmotorerne gjorde det muligt at sejle uden dampkedler og store kullagre.',
      },
    ],
  },
  {
    id: 51,
    name: 'Christian 10.',
    years: '1912–1947',
    hook: 'Rid over den gamle grænse på en hvid hest.',
    intro:
      'Da din far Frederik 8. dør, bliver du konge i et lille land mellem stormagter. To verdenskrige kommer til at sætte spor i din regeringstid.',
    legacy:
      'Under besættelsen blev kongens rideture gennem København et symbol på sammenhold. I oktober 1942 satte et fald fra hesten en stopper for turene.',
    transition:
      'Du dør i 1947, knap to år efter befrielsen. Din ældste søn, søofficeren Frederik, overtager som Frederik 9.',
    relic: 'En stemmeseddel fra 1920',
    tasks: [
      {
        kind: 'dial',
        title: 'Grænsen flytter sig',
        prompt:
          'I 1920 vælger omtrent tre ud af fire vælgere i den nordlige zone Danmark. Vis det afrundede resultat i procent.',
        min: 0,
        max: 100,
        step: 5,
        value: 75,
        unit: '%',
        hint: 'En fjerdedel er 25 procent. Du skal bruge tre fjerdedele.',
        fact: 'Efter afstemningerne blev Nordslesvig en del af Danmark. Den 10. juli red Christian 10. på en hvid hest over den gamle grænse ved Frederikshøj.',
      },
      {
        kind: 'order',
        title: 'Fire fotografier',
        prompt:
          'Sæt billederne fra familiens album i tidsorden. Start med kvindernes første valg til Rigsdagen, og slut med lysene i vinduerne.',
        items: [
          'Kvinder stemmer til Rigsdagen',
          'Genforeningen i Sønderjylland',
          'Tyskland besætter Danmark',
          'Befrielsesbudskabet fra BBC',
        ],
        hint: 'De fire billeder er fra 1918, 1920, 1940 og 1945. Genforeningen kommer før besættelsen.',
        fact: 'Den 4. maj 1945 lød befrielsesbudskabet fra London. Mange satte lys i vinduerne. På Bornholm blev de tyske tropper først senere afløst af sovjetiske.',
      },
    ],
  },
  {
    id: 52,
    name: 'Frederik 9.',
    years: '1947–1972',
    hook: 'Find ud af, hvem der skal arve tronen.',
    intro:
      'Du arver kronen efter Christian 10. Du og dronning Ingrid har tre døtre, men ifølge den gamle arvefølge står din bror Knud for tur.',
    legacy:
      'I 1953 fik Grønland formelt status som en del af riget på lige fod med Danmark og to pladser i Folketinget. Uligheden i hverdagen forsvandt ikke af den grund.',
    transition:
      'Da du dør den 14. januar 1972, er din ældste datter 31 år. Nu bliver hun Danmarks regerende dronning under navnet Margrethe 2.',
    relic: 'Tronfølgeloven fra 1953',
    tasks: [
      {
        kind: 'puzzle',
        title: 'Sømanden på tronen',
        prompt:
          'Saml portrættet af søofficeren, som blev konge og havde en helt særlig interesse for klassisk musik.',
        puzzleType: 'portrait',
        hint: 'Se på forlægget, og få ansigtets to halvdele til at passe sammen først.',
        fact: 'Frederik 9. var uddannet i flåden og en ivrig amatørdirigent. Han dirigerede blandt andet Det Kongelige Kapel ved private lejligheder.',
      },
      {
        kind: 'pick',
        title: 'En ny arvefølge',
        prompt:
          'I 1953 får døtre arveret efter sønner, men før kongens brødre. Du har ingen sønner. Hvem er nu først i køen?',
        options: [
          'Knud, din bror',
          'Benedikte, din næstældste datter',
          'Margrethe, din ældste datter',
          'Anne-Marie, din yngste datter',
        ],
        correct: [2],
        hint: 'Vælg den ældste af de tre søstre.',
        fact: 'Med den nye tronfølgelov blev Margrethe tronfølger. Først i 2009 blev sønner og døtre helt ligestillet, så det ældste barn står først uanset køn.',
      },
    ],
  },
  {
    id: 53,
    name: 'Margrethe 2.',
    years: '1972–2024',
    hook: 'Bind landsdelene sammen, og hold en nytårstale.',
    intro:
      'Du efterfølger din far, Frederik 9. Under dig stemmer danskerne om EF, Grønland får hjemmestyre og senere selvstyre, og rejsetiden mellem landsdelene skrumper.',
    legacy:
      'Margrethe 2. har både tegnet kostumer til ballet og klippet papir. Hendes farverige scenografi har blandt andet kunnet ses på Pantomimeteatret i Tivoli.',
    transition:
      'Den 14. januar 2024 underskriver du din abdikation i Statsrådet. På dagen, hvor du har været dronning i 52 år, bliver din søn Frederik 10. konge.',
    relic: 'Manuskriptet til nytårstalen',
    tasks: [
      {
        kind: 'weigh',
        title: 'Bro over Storebælt',
        prompt:
          'Fordel 15 lodder på spillets model af Storebæltsbroen, så begge sider bærer lige meget. Et stort lod vejer som fire små.',
        left: 'Små lodder',
        right: 'Store lodder',
        factor: [1, 4],
        total: 15,
        hint: 'Fire små vejer som ét stort. Prøv med tre store.',
        fact: 'Togene kom over Storebælt via bro og tunnel i 1997. Året efter åbnede vejforbindelsen, og færgerne mellem Halsskov og Knudshoved holdt op med at sejle.',
      },
      {
        kind: 'chain',
        title: 'En ganske særlig nytårsaften',
        prompt:
          'Den 31. december 2023 sidder danskerne foran skærmen. Husk rækkefølgen af emner i den sidste del af din tale.',
        steps: ['Rygoperation', 'Tid til skifte', 'Abdikation', 'Tak til folket'],
        hint: 'Operationen gav tid til eftertanke. Så fulgte beslutningen og takken.',
        fact: 'I nytårstalen fortalte dronningen, at en rygoperation havde givet anledning til overvejelser om fremtiden. Så kom nyheden om tronskiftet.',
      },
    ],
  },
  {
    id: 54,
    name: 'Frederik 10.',
    years: 'Fra 2024',
    hook: 'Træd ud på balkonen med tusind års historie.',
    intro:
      'Din mor Margrethe 2. har skrevet under. Du er allerede konge, da statsministeren træder ud på Christiansborgs balkon for at udråbe dig.',
    legacy:
      'Gorm lod sit budskab hugge i sten. I dag kan millioner følge et tronskifte direkte på en skærm, og den politiske magt ligger hos de folkevalgte og regeringen.',
    transition:
      'Her slutter rejsen gennem kongerækken indtil videre. Din ældste søn Christian er kronprins og står først i arvefølgen.',
    relic: 'Det nye kongeord',
    tasks: [
      {
        kind: 'cipher',
        title: 'Ordene fra balkonen',
        prompt:
          'Find første ord i dit kongeord. Det betyder, at vi hænger sammen. Resten lyder »forpligtet, for Kongeriget Danmark«.',
        word: 'FORBUNDNE',
        hint: 'Begynd med FOR, og fortsæt med BUNDNE.',
        fact: '»Forbundne, forpligtet, for Kongeriget Danmark« er Frederik 10.s kongeord. Kongeriget består af Danmark, Grønland og Færøerne.',
      },
      {
        kind: 'order',
        title: 'Fra sten til skærm',
        prompt:
          'Saml fem øjeblikke fra din rejse gennem danmarkshistorien. Begynd i Jelling, og slut på Christiansborgs balkon.',
        items: [
          'Gorm mindes Thyra',
          'Margrethe 1. samler Norden',
          'Frederik 3. indfører enevælde',
          'Frederik 7. underskriver Grundloven',
          'Frederik 10. udråbes',
        ],
        hint: 'Nordens union kom før enevælden. Grundloven fra 1849 satte grænser for kongens magt.',
        fact: 'Med Frederik 10. er du nået fra vikingetidens kongemagt til et monarki, hvor en regering skal kunne sidde uden et flertal i Folketinget imod sig.',
      },
    ],
  },
]
