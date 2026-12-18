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
        context:
          'En almanak er en trykt kalender. Den gamle kalender regnede med lidt for lange år. For at få datoerne på plads måtte trykkeren stryge resten af februar fra den 19. til og med skuddagen den 29.',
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
        context:
          'På kongens skoler lærte børnene at læse for at forstå den kristne tro. Over skolens dør sad en sandstenstavle med kongens mærke og et vers om hans ønske for børnene.',
        prompt:
          'På kronens jord bygges skoler til landsbyernes børn. Ram det orange felt, så stenhuggeren får din indskrift på plads over døren.',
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
        context:
          'På et gods hørte mange gårde under én ejer. Stavn er et gammelt ord for hjemsted. I navnet på ordningen står der et lille s mellem det ord og det bånd, der binder karlen til stedet.',
        prompt:
          'I 1733 vil en bondekarl flytte fra det gods, hvor han er født. Hvad hedder den ordning, der kræver godsejerens tilladelse?',
        word: 'STAVNSBÅND',
        hint: 'Tag STAVN fra hjemstavn, tilføj et S, og slut med BÅND.',
        fact: 'Stavnsbåndet bandt i første omgang mænd af bondestanden fra 14 til 36 år til deres fødegods. Aldersgrænserne blev senere udvidet.',
      },
      {
        kind: 'chain',
        title: 'På kirkebænken',
        context:
          'Degnen var præstens hjælper. Han lærte børnene bogstaverne, så de kunne læse om den kristne tro i en lille bog, katekismen. Før konfirmationen skulle de svare på spørgsmål fra præsten.',
        prompt:
          'En dreng øver sig til konfirmationen. Husk hans vej fra læsebogen til pladsen foran præsten, og gentag den.',
        steps: ['Kend bogstaver', 'Læs katekismus', 'Svar præsten', 'Bliv konfirmeret'],
        hint: 'Først bogstaver og bog. Så står drengen foran præsten.',
        fact: 'I 1736 gjorde Christian 6. konfirmationen til en pligt. Tre år senere gav kongen ordre til at oprette skoler på landet, så flere kunne lære at læse.',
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
        context:
          'Et palæ er et stort, fornemt byhus. På Amalienborg skulle husene ligge om en ottekantet plads. I regnestykket kan hver by kun levere én gang, og alle læs fra byen skal med.',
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
        context:
          'På Kongens Nytorv kunne man lære at male på Kunstakademiet eller spille komedie på teatret. Lidt længere mod nord lå Frederiks Hospital, hvor fattige kunne få gratis behandling.',
        prompt:
          'Det københavnske kulturliv blomstrer. Hjælp hver gæst hen til den rigtige bygning eller institution.',
        pairs: [
          ['En ung malerelev', 'Kunstakademiet'],
          ['En komedieskuespiller', 'Teatret på Kgs. Nytorv'],
          ['En patient uden penge', 'Frederiks Hospital'],
        ],
        hint: 'Maleren skal undervises, skuespilleren skal på scenen, og patienten skal have pleje.',
        fact: 'Teatret åbnede i 1748. På Frederik 5.s fødselsdag i 1754 godkendte han Kunstakademiets regler. Tre år senere slog Frederiks Hospital dørene op.',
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
        context:
          'Struensee var kongens personlige læge og blev hans rådgiver. Dengang kunne en embedsmand standse en bog, allerede før den kom i trykken. Den kontrol hed forhåndscensur.',
        prompt:
          'Det er 1770. Din livlæge Struensee får ophævet forhåndscensuren. Tryk de første ark, når mærket er i det orange felt.',
        mark: 'Tryk et ark',
        hint: 'Vent ved kanten af det orange felt. Hver træffer giver et nyt ark.',
        fact: 'Bogtrykkerne fik travlt. Snart udkom der også skrifter med grove angreb på Struensee selv. Allerede året efter blev trykkefriheden begrænset.',
      },
      {
        kind: 'order',
        title: 'Hvem har magten?',
        context:
          'Kongens tillid gav lægen Struensee magt. I 1772 blev han væltet ved et kup. I 1784 overtog kronprinsen styringen. Han støttede senere opgøret med stavnsbåndet, der holdt bønderne fast på godset.',
        prompt:
          'Hoffets dagbog er faldet fra hinanden. Læg bladene i orden fra livlægens vej til magten til reformerne på landet.',
        items: [
          'Struensee får kongens tillid',
          'Et kup fælder livlægen',
          'Kronprins Frederik tager magten',
          'Stavnsbåndet begynder at løsne sig',
        ],
        hint: 'Livlægen falder i 1772. Kronprinsen tager magten i 1784 og støtter reformerne.',
        fact: 'I 1788 begyndte afviklingen af stavnsbåndet. Først i 1800 kunne de sidste mænd frit flytte fra det gods, hvor de var født.',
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
        context:
          'Staten trykte så mange sedler for at betale for krigen, at priserne løb løbsk. Ved vekselbordet går der syv sedler til én handel, seks gamle fra kunden og én ny fra banken.',
        prompt:
          'Det er 1813. Én ny rigsbankdaler svarer til seks gamle papirdalere. Fordel spillets sedler, så du har samme værdi på hver side.',
        left: 'Gamle sedler',
        right: 'Nye sedler',
        factor: [1, 6],
        total: 14,
        hint: 'For hver ny seddel skal du have seks gamle. To nye svarer til tolv gamle.',
        fact: 'Krisen kaldes statsbankerotten. I 1813 oprettede staten en ny bank, Rigsbanken, for at få styr på pengene. Fem år senere tog Nationalbanken over.',
      },
      {
        kind: 'sort',
        title: 'Post efter Kielerfreden',
        context:
          'Kiel er en havneby i det nuværende Nordtyskland. Her blev det aftalt, at de norske havnebyer Bergen og Trondheim skulle følge resten af Norge. Øerne i Nordatlanten beholdt deres danske konge.',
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
        fact: 'I maj 1814 vedtog nordmændene deres egen grundlov på Eidsvoll. De beholdt den med nogle ændringer, da Norge og Sverige fik fælles konge.',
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
      'Flere og flere forlangte politisk indflydelse. I de såkaldte stænderforsamlinger kunne valgte repræsentanter foreslå nye love, men kongen havde det sidste ord.',
    transition:
      'Da du dør i januar 1848, arver din søn Frederik 7. enevælden. I løbet af få uger strømmer nyheder om revolutioner gennem Europa.',
    relic: 'Togbilletten til Roskilde',
    tasks: [
      {
        kind: 'puzzle',
        title: 'To navne, ét ansigt',
        context:
          'Efter freden i Kiel ville mange i Norge selv vælge landets leder. Valget faldt på en dansk prins. Da Norge og Sverige senere fik fælles konge, måtte prinsen give afkald på den norske trone.',
        prompt:
          'Saml portrættet af den norske konge Christian Frederik, som blev dansk konge et kvart århundrede senere.',
        puzzleType: 'portrait',
        hint: 'Se på forlægget. Begynd med øjnene, og følg ansigtets kontur ned mod kraven.',
        fact: 'I Norge regerede Christian Frederik kun fra maj til oktober 1814. I Danmark sad han på tronen fra 1839 til sin død i januar 1848.',
      },
      {
        kind: 'dial',
        title: 'Afgang fra København',
        context:
          'På Sjællands første jernbane trak damplokomotiver vognene vestpå fra København til Roskilde. Christian 8. arvede tronen i 1839, så det første år efter kongeskiftet er 1840.',
        prompt:
          'Du blev konge i Danmark i 1839. Læg otte til årstallet for at finde det år, banen til Roskilde åbnede.',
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
        context:
          'I marts 1848 gik københavnerne i optog til kongen og krævede en ny regering. De nye ministre fremlagde et udkast til en grundlov. En forsamling drøftede forslaget, før kongen skrev under.',
        prompt:
          'Folkemængden nærmer sig Christiansborg. Husk rækken af begivenheder, der fører frem til din underskrift den 5. juni 1849.',
        steps: ['Folketog', 'Ny regering', 'Grundlovsforslag', 'Underskrift'],
        hint: 'Optoget kommer først. Så danner kongen regering, og arbejdet med grundloven begynder.',
        fact: 'Junigrundloven satte grænser for kongens magt. Folketinget og Landstinget skulle vedtage et lovforslag. Kongen skulle derefter godkende det, før det blev til lov.',
      },
      {
        kind: 'pick',
        title: 'Hvem står på valglisten?',
        context:
          'At have egen husstand betød at holde sit eget hjem, også til leje. En tjenestekarl kunne bo og spise hos bonden og høre til hans husstand. En svend er en udlært håndværker.',
        prompt:
          'Kun mænd fra 30 år kan stemme. Tjenestefolk uden egen husstand er udelukket. Alle opfylder de øvrige krav. Hvem får valgret?',
        options: [
          'Syerske, 42 år, egen husstand',
          'Svend, 27 år, egen husstand',
          'Mandlig skomager, 34 år, egen husstand',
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
        context:
          'Alexandra giftede sig med Storbritanniens kommende konge, Dagmar med Ruslands kommende kejser. Grækenland valgte Vilhelm til konge under navnet Georg. Den danske trone ventede på Frederik.',
        prompt:
          'Familien samles på Fredensborg. Læg et hjemrejsekort ved hver kuvert. Hvilket land blev dit barn konge, dronning eller kejserinde i?',
        pairs: [
          ['Alexandra', 'Storbritannien'],
          ['Dagmar', 'Rusland'],
          ['Vilhelm, kaldet Georg', 'Grækenland'],
          ['Frederik', 'Danmark'],
        ],
        hint: 'Dagmar blev russisk kejserinde. Georg regerede i Athen, og Alexandra boede i London.',
        fact: 'De mange forbindelser gav Christian 9. tilnavnet Europas svigerfar. Dronning Louise spillede en stor rolle i familiens ægteskaber.',
      },
      {
        kind: 'pick',
        title: 'Et flertal imod dig',
        context:
          'Ved systemskiftet i 1901 måtte kongen bøje sig for Folketingets flertal. Et mandat er en plads i salen. Fem af ni er et flertal, og i spillet tæller kun sikre afvisninger imod regeringen.',
        prompt:
          'En regering må ikke have et flertal imod sig. Hvilke to forslag til regering kan gå an i spillets Folketing med ni mandater?',
        options: [
          '2 støtter, 5 afviser, 2 uafklarede',
          '5 støtter, 4 afviser',
          '4 støtter, 3 afviser, 2 uafklarede',
          '3 støtter, 6 afviser',
        ],
        correct: [1, 2],
        hint: 'Et forslag falder, hvis fem eller flere afviser det.',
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
        context:
          'Byrådet i en by som Aarhus og sognerådet på landet tog sig af lokale sager som skoler og veje. Folketinget og Landstinget udgjorde tilsammen Rigsdagen, som vedtog love for hele landet.',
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
        context:
          'På værftet Burmeister & Wain i København byggede man Selandia til at sejle med både passagerer og gods. I lastrummet er et parti en hel sending af samme vare. Hver kasse tager én plads.',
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
        context:
          'I Nordslesvig, som vi i dag kalder Sønderjylland, stod valget mellem Danmark og Tyskland. Procent betyder ud af hundrede. Deler man hundrede stemmer i fire lige store bunker, er der 25 i hver.',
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
        context:
          'Kvinder stemte ved rigsdagsvalget i 1918. I 1920 kom Sønderjylland tilbage til Danmark. Tyskland besatte landet i 1940. Fem år senere bragte den britiske radio BBC nyheden om befrielsen.',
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
        context:
          'Frederiks far gjorde tjeneste i hæren. Selv valgte Frederik flåden og fik som mange andre søfolk tatoveringer på sine rejser. Under uniformen gemte sig blandt andet en stor drage.',
        prompt:
          'Saml portrættet af søofficeren, som blev konge og havde en helt særlig interesse for klassisk musik.',
        puzzleType: 'portrait',
        hint: 'Se på forlægget, og få ansigtets to halvdele til at passe sammen først.',
        fact: 'Frederik 9. var uddannet i flåden og en ivrig amatørdirigent. Han dirigerede blandt andet Det Kongelige Kapel ved private lejligheder.',
      },
      {
        kind: 'pick',
        title: 'En ny arvefølge',
        context:
          'Tronfølgeloven afgør, hvem der arver kronen, når en regent dør eller går af. Når kronen går til en af kongens døtre, står den ældste datter forrest i rækken.',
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
      'Du efterfølger din far, Frederik 9. Danmark går med i det europæiske samarbejde EF, Grønland får mere selvstyre, og rejsetiden mellem landsdelene skrumper.',
    legacy:
      'Margrethe 2. har både tegnet kostumer til ballet og klippet papir. Hendes farverige scenografi har blandt andet kunnet ses på Pantomimeteatret i Tivoli.',
    transition:
      'Den 14. januar 2024 underskriver du din abdikation i Statsrådet. På dagen, hvor du har været dronning i 52 år, bliver din søn Frederik 10. konge.',
    relic: 'Manuskriptet til nytårstalen',
    tasks: [
      {
        kind: 'weigh',
        title: 'Bro over Storebælt',
        context:
          'Storebælt skiller Fyn fra Sjælland. Før den faste forbindelse måtte både tog og biler med færgen. I modellen kan fem lodder holde hinanden i balance, hvis fire er små og ét er stort.',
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
        context:
          'Efter operationen overvejede dronningen, om næste generation skulle tage over. Så meddelte hun sin abdikation. Det betyder, at hun frivilligt gav tronen videre. Derpå takkede hun befolkningen.',
        prompt:
          'Den 31. december 2023 sidder danskerne foran skærmen. Husk rækkefølgen af emner i den sidste del af din tale.',
        steps: ['Rygoperation', 'Tid til skifte', 'Abdikation', 'Tak til folket'],
        hint: 'Operationen gav tid til eftertanke. Så fulgte beslutningen og takken.',
        fact: 'Der var gået over 800 år, siden en dansk regent sidst frivilligt gav afkald på tronen. I 1146 trak Erik Lam sig tilbage til et kloster.',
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
        context:
          'En ny konges valgsprog kaldes også et kongeord. Her begynder hvert led med »for«. Det første ord er flertalsformen af »forbundet«, hvor endelsen »et« bliver til »ne«.',
        prompt:
          'Find første ord i dit kongeord. Det betyder, at vi hænger sammen. Resten lyder »forpligtet, for Kongeriget Danmark«.',
        word: 'FORBUNDNE',
        hint: 'Begynd med FOR, og fortsæt med BUNDNE.',
        fact: '»Forbundne, forpligtet, for Kongeriget Danmark« er Frederik 10.s kongeord. Kongeriget består af Danmark, Grønland og Færøerne.',
      },
      {
        kind: 'order',
        title: 'Fra sten til skærm',
        context:
          'Gorms sten til hustruen Thyra er fra 900-tallet. I 1397 blev Erik kronet som fælles konge i Kalmar. I 1660 fik kongen hele magten, kaldet enevælde. Grundloven afløste den i 1849. Frederik 10. blev konge i 2024.',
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
