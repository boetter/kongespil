export default [
  {
    id: 29,
    name: 'Oluf 2.',
    years: '1376–1387',
    hook: 'Find vejen fra én trone til to.',
    intro:
      'Du er kun fem år, da du bliver valgt til dansk konge. Din mor Margrethe styrer på dine vegne, og din far er allerede konge i Norge.',
    legacy:
      'Med den norske krone følger også øsamfund i Nordatlanten. Nu har en fisker på Island og en bonde på Fyn samme konge.',
    transition:
      'Du dør kun 16 år gammel uden at efterlade børn. I Lund vælger stormændene din mor Margrethe til at lede riget.',
    relic: 'Olufs kongesegl',
    tasks: [
      {
        kind: 'pair',
        title: 'Barnet på tronen',
        context:
          'Da du bliver født som søn af Margrethe og den norske konge Håkon, er der allerede to konger i din nærmeste familie. Din mors far Valdemar Atterdag sidder på den danske trone.',
        prompt: 'Hvem er hvem i din familie? Forbind navnene med deres plads i dit stamtræ.',
        pairs: [
          ['Valdemar Atterdag', 'Din morfar'],
          ['Håkon', 'Din far'],
          ['Margrethe', 'Din mor'],
        ],
        hint: 'Din mors far er din morfar. Han sad på den danske trone før dig.',
        fact: 'Valdemar Atterdag efterlod ingen levende sønner. To af hans børnebørn kunne blive konge af Danmark. De mægtigste mænd i riget valgte dig.',
      },
      {
        kind: 'dial',
        title: 'Den norske arv',
        context:
          'I Danmark kunne rigets mægtigste mænd vælge deres konge. I Norge gik tronen i arv. Som Håkons eneste søn er du den første i rækken til at overtage hans krone, når han dør.',
        prompt:
          'Du blev valgt i Danmark i 1376. Din far dør fire år senere. I hvilket år bliver du også konge af Norge?',
        min: 1374,
        max: 1387,
        step: 1,
        value: 1380,
        unit: '',
        hint: 'Tæl fire år frem fra 1376. Det nye årstal ender på nul.',
        fact: 'Fra 1380 har Danmark og Norge fælles konge. Rigerne har stadig hver deres love. Forbindelsen mellem dem varer helt til 1814.',
      },
    ],
  },
  {
    id: 30,
    name: 'Margrethe 1.',
    years: '1387–1412',
    hook: 'Saml Nordens tre riger om én krone.',
    intro:
      'Din søn Oluf er død. Du får magten i Danmark og Norge, og svenske stormænd beder dig om hjælp mod deres egen konge.',
    legacy:
      'To breve fra mødet i Kalmar er bevaret. Det ene beskriver kroningen. Historikere diskuterer stadig, hvor bindende det andet brev om unionen var.',
    transition:
      'Din søsters dattersøn Erik er allerede kronet. Du beholder i praksis magten frem til din død i 1412. Nu skal han stå på egne ben.',
    relic: 'Unionsbrevet',
    tasks: [
      {
        kind: 'cipher',
        title: 'Byen ved sundet',
        context:
          'På Sveriges østkyst ligger havnebyen Kalmar. Et smalt farvand, et sund, skiller byen fra øen Öland. Her mødes Nordens stormænd for at samle tre riger under én konge.',
        prompt:
          'Året er 1397. Skriv navnet på den svenske by, hvor Erik skal krones. Byen ligger over for Öland og lægger navn til unionen.',
        word: 'KALMAR',
        hint: 'Unionen hedder Kalmarunionen. Du skal kun bruge bynavnet.',
        fact: 'I Kalmar krones den unge Erik til konge over Danmark, Norge og Sverige. En stor del af det nuværende Finland hører dengang under Sverige.',
      },
      {
        kind: 'seal',
        title: 'Voks på brevet',
        context:
          'Kroningsbrevet er det skriftlige bevis på Eriks kroning. Rigets mest magtfulde mænd kaldes stormænd. De kan bekræfte brevets indhold ved at trykke deres personlige mærker i blød voks.',
        prompt:
          'Stormænd fra tre riger sætter segl på kroningsbrevet. Sæt ét segl for hvert rige i spillets udgave af ceremonien.',
        mark: 'Sæt segl',
        hint: 'Mærket skal være inde i det orange felt, når du sætter seglet. Du har god tid.',
        fact: 'På kroningsbrevet fra 1397 hænger seglene i lange rækker. Hvert segl tilhørte en person, så der var langt flere end ét fra hvert rige.',
      },
    ],
  },
  {
    id: 31,
    name: 'Erik af Pommern',
    years: '1396–1439',
    hook: 'Få skibene til at lægge til ved toldboden.',
    intro:
      'Du blev valgt til dansk konge i 1396 og kronet året efter. I 1412 dør Margrethe, og du overtager selv ledelsen af de tre riger.',
    legacy:
      'Fra Helsingør kan du se over til Helsingborg. I din tid ligger begge byer i Danmark, og kongen har kontrol over begge bredder af sundet.',
    transition:
      'Voksende modstand koster dig den danske trone i 1439. Du opholder dig på Gotland, mens rigsrådet henter din søstersøn Christoffer fra Bayern.',
    relic: 'Tolderens regnebræt',
    tasks: [
      {
        kind: 'chain',
        title: 'Gennem Øresund',
        context:
          'Fra Kattegat i nord sejler man ind i Øresund, der snævrer ind ved Helsingør. Her opkræver kongens folk en afgift i et hus kaldet toldboden. Længere mod syd ligger øen Hven, før sundet åbner sig mod Østersøen.',
        prompt: 'En skipper kommer nordfra med en ladning uldstof. Husk hans rute gennem Øresund.',
        steps: ['Kattegat', 'Helsingør', 'Hven', 'Østersøen'],
        hint: 'Fra Kattegat når skibet Helsingør før øen Hven. Østersøen er sidste stop.',
        fact: 'Omkring 1429 indfører Erik Øresundstolden. I mere end 400 år må mange udenlandske skibe betale for at passere sundet.',
      },
      {
        kind: 'budget',
        title: 'Dagens sidste skibe',
        context:
          'Rostock, Brugge og Lübeck var handelsbyer ligesom Danzig og Reval, der i dag hedder Gdańsk og Tallinn. Hver by står her for ét skib. Hver betaling tæller kun én gang.',
        prompt:
          'Tolderen har 13 mønter, som han har glemt at skrive ind i regnskabet. Hvilke skibe kan de komme fra?',
        target: 13,
        goods: [
          ['Rostock', 3],
          ['Brugge', 5],
          ['Danzig', 6],
          ['Reval', 4],
          ['Lübeck', 8],
        ],
        hint: 'Skibet fra Lübeck betaler 8. Hvilket andet skib betaler 5?',
        fact: 'Beløbene er opdigtede. I starten var afgiften normalt et fast beløb pr. skib. Senere fik værdien af varerne stor betydning.',
      },
    ],
  },
  {
    id: 32,
    name: 'Christoffer af Bayern',
    years: '1440–1448',
    hook: 'Lyt til bønderne i en gammel folkevise.',
    intro:
      'Din mor er Erik af Pommerns søster. Rigsrådet vælger dig til konge i Danmark, men i Nordjylland samler vrede bønder sig til oprør.',
    legacy:
      'I 1443 giver du København en ny stadsret. En by kan have sin egen lov, som blandt andet bestemmer, hvem der må handle i byens gader.',
    transition:
      'Du dør uden børn i 1448. Valget falder på grev Christian af Oldenborg, som året efter gifter sig med din enke Dorothea.',
    relic: 'Københavns stadsret',
    tasks: [
      {
        kind: 'pick',
        title: 'Hvem får æren?',
        context:
          'Vendelboerne er folk fra Vendsyssel i Nordjylland. En folkevise går fra mund til mund. Sangerne kan ændre handlingen, men deres ros og kritik viser tydeligt, hvem de holder med.',
        prompt:
          'En senere folkevise roser vendelboerne for at blive stående, mens andre flygter. Hvad fortæller visen os med størst sikkerhed?',
        options: ['Hvor mange bønder der faldt', 'Hvem visen gør til helte', 'Hvem der først flygtede'],
        correct: [1],
        hint: 'En sanger kan vælge side. Læg mærke til, hvem der bliver rost.',
        fact: 'Kongens styrker slog bondeoprøret ned ved Sankt Jørgensbjerg i 1441. I folkevisen får bønderne fra Mors og Thy skylden for at svigte vendelboerne.',
      },
      {
        kind: 'puzzle',
        title: 'En kongelig brudgom',
        context:
          'Dit bryllup knytter Norden til en tysk fyrsteslægt. Din kommende hustru er datter af en fyrste fra Brandenburg, området omkring Berlin. Begge familier håber på en arving til tronen.',
        prompt:
          'I 1445 skal du giftes i København. Saml spillets bud på et portræt af dig til bryllupsfesten.',
        puzzleType: 'portrait',
        hint: 'Se på det samlede portræt først. Begynd med brikkerne omkring øjnene.',
        fact: 'Din brud, Dorothea af Brandenburg, bliver dronning af alle tre nordiske riger. Nogle år senere står hun igen brud i København.',
      },
    ],
  },
  {
    id: 33,
    name: 'Christian 1.',
    years: '1448–1481',
    hook: 'Hent pavens tilladelse hjem fra Rom.',
    intro:
      'Du er greve af Oldenborg, da de danske stormænd vælger dig. Nu vil du også bære de to andre kroner i Kalmarunionen.',
    legacy:
      'I 1460 vælger adelen i Slesvig og Holsten dig som fyrste. Du regerer nu flere områder med hver deres love og aftaler.',
    transition:
      'Din søn Hans er udset til at følge dig. Efter din død i 1481 varer det dog to år, før han og rigsrådet når til enighed om vilkårene.',
    relic: 'Pavens universitetsbrev',
    tasks: [
      {
        kind: 'order',
        title: 'Tre kroner på rejse',
        context:
          'Selv med en union kunne de tre riger være uenige om kongen. Da danskerne havde valgt Christian, måtte han først til Trondheim for at blive kronet i Norge og flere år senere til Stockholm i Sverige.',
        prompt:
          'Du bliver valgt første gang i 1448. Læg rigerne i den rækkefølge, du bliver konge over dem.',
        items: ['Danmark', 'Norge', 'Sverige'],
        hint: 'Du bliver først konge i Danmark. Gem Sverige til sidst.',
        fact: 'Danmark vælger dig i 1448. Du bliver norsk konge i 1450 og svensk i 1457. Allerede i 1464 mister du igen Sverige.',
      },
      {
        kind: 'dial',
        title: 'Den første forelæsning',
        context:
          'Paven i Rom er den katolske kirkes leder. Med hans tilladelse kan det nye universitet give de studerende en grad, som andre universiteter i det katolske Europa også anerkender.',
        prompt:
          'I 1474 rejser du til Rom for at få pavens ja til et universitet. Fem år senere åbner det i København. Find åbningsåret.',
        min: 1470,
        max: 1490,
        step: 1,
        value: 1479,
        unit: '',
        hint: 'Læg fem til 1474. Det sker to år før din død i 1481.',
        fact: 'Fra 1479 kan studerende på Københavns Universitet lære om kristendommen, lovene og lægekunsten. Lærere og studerende taler latin i timerne.',
      },
    ],
  },
  {
    id: 34,
    name: 'Hans',
    years: '1481–1513',
    hook: 'Giv kongerne en stemme på tryk.',
    intro:
      'Du følger din far Christian 1. på tronen. I dit rige har en ny slags håndværker slået sig ned. Bogtrykkeren kan lave mange ens bøger.',
    legacy:
      'Du bliver også svensk konge i 1497, men mister magten der i 1501. Din dronning Christine holder ud på Stockholm Slot helt ind i 1502.',
    transition:
      'Efter din død i 1513 må din søn Christian love rigsrådet indflydelse på skrift. Da aftalen er på plads, bliver han Christian 2.',
    relic: 'Et blad af Rimkrøniken',
    tasks: [
      {
        kind: 'chain',
        title: 'Hos bogtrykkeren',
        context:
          'Hver type er en lille metalklods med et spejlvendt bogstav. Trykkeren samler dem i linjer og dupper sort farve, sværte, på bogstaverne. Når han lægger papir over og presser til, vender ordene rigtigt.',
        prompt:
          'Din lærling vil trykke et ark med løse metalbogstaver. Husk mesterens arbejdsgang fra de første bogstaver til det færdige tryk.',
        steps: ['Sæt typer', 'Påfør sværte', 'Læg papir på', 'Pres arket'],
        hint: 'Sæt bogstaverne, giv dem sværte, læg papiret på og pres.',
        fact: 'I 1482 trykker Johan Snell bøger i Odense. Når et ark er trykt i nok eksemplarer, kan han skille bogstaverne ad og bruge dem til næste side.',
      },
      {
        kind: 'sort',
        title: 'To værksteder',
        context:
          'I klostret skærer skriveren spidsen af en fuglefjer til og former hvert bogstav med pen og blæk. I trykkeriet samler man løse typer i en trykform, giver dem sværte og lader pressen gøre arbejdet.',
        prompt:
          'Et kloster og et trykkeri skal hver fremstille en bog. Fordel arbejdet mellem håndskriveren og bogtrykkeren.',
        bins: ['Håndskriver', 'Bogtrykker'],
        items: [
          ['Skær en fjerpen', 0],
          ['Sæt løse typer', 1],
          ['Skriv hvert ord i hånden', 0],
          ['Giv trykformen sværte', 1],
          ['Betjen trykpressen', 1],
        ],
        hint: 'Fjerpennen hører til håndskriveren. Typer er trykkerens løse bogstaver.',
        fact: 'I 1495 trykker Gotfred af Ghemen Rimkrøniken på dansk. Her fortæller kongerne selv på vers. Deres stemmer er digterens opfindelse.',
      },
    ],
  },
  {
    id: 35,
    name: 'Christian 2.',
    years: '1513–1523',
    hook: 'Følg et brudt løfte fra Stockholm til eksil.',
    intro:
      'Du efterfølger din far Hans. I 1520 skal du krones i Stockholm. De svenske modstandere har fået løfte om tilgivelse.',
    legacy:
      'Du forsøger at ændre reglerne for handel og bøndernes vilkår. Dine reformer og din måde at bruge magten på skaffer dig stærke modstandere i adelen.',
    transition:
      'I 1523 gør jyske stormænd oprør, og du flygter ud af landet. Din farbror Frederik overtager tronen. Dit forsøg på at vinde den tilbage ender i fangenskab.',
    relic: 'Brevet om amnesti',
    tasks: [
      {
        kind: 'pick',
        title: 'Løftet i Stockholm',
        context:
          'Amnesti er et løfte om at lade tidligere modstandere slippe for straf. For at undersøge, om kongen holdt ord, må du sammenligne, hvem han lovede at skåne, med hvem der siden blev straffet.',
        prompt:
          'Efter kroningen bliver modstandere henrettet trods løftet om tilgivelse. Hvilke to kilder ville bedst dokumentere bruddet på løftet?',
        options: [
          'Listen over gæster ved festen',
          'Brevet om tilgivelse',
          'Regningen for kronen',
          'En liste over de henrettede',
        ],
        correct: [1, 3],
        hint: 'Find først det skriftlige løfte og så navnene på dem, der mistede livet.',
        fact: 'Anklager om kætteri, altså brud med kirkens lære, blev brugt til at omgå løftet. Henrettelserne i 1520 blev kendt som Det Stockholmske Blodbad.',
      },
      {
        kind: 'cipher',
        title: 'Kongen bag murene',
        context:
          'Øen Als ligger i Sønderjylland. Sønder er et gammelt ord for sydlig. Ved det smalle sund mellem øen og fastlandet ligger Sønderborg, hvor byens gamle borg er blevet til et slot.',
        prompt:
          'Spol frem til 1532. Du føres til et slot på Als. I hvilken by skal du sidde fanget de næste 17 år?',
        word: 'SØNDERBORG',
        hint: 'Begynd med SØNDER og slut med BORG.',
        fact: 'Du sidder på Sønderborg Slot til 1549. Historien om, at du sled en rille i et bord ved at gå rundt om det, er en senere fortælling.',
      },
    ],
  },
  {
    id: 36,
    name: 'Frederik 1.',
    years: '1523–1533',
    hook: 'Hør nye stemmer fra prædikestolen.',
    intro:
      'Din nevø Christian 2. er flygtet. Du har lovet at beskytte den katolske kirke, men lader flere lutherske prædikanter tale.',
    legacy:
      'Du holder ofte hof på Gottorp ved Slesvig. Kongens hverdag kan foregå langt fra København, selv om han regerer over Danmark og Norge.',
    transition:
      'Da du dør i 1533, udskyder rigsrådet kongevalget. Efter et år uden konge vælger en del af adelen din lutherske søn Christian. Borgerkrigen raser.',
    relic: 'Tausens værnebrev',
    tasks: [
      {
        kind: 'sort',
        title: 'Strid om kirken',
        context:
          'I den katolske kirke er paven øverste leder. Munke og nonner lover at leve efter klostrets regler. Martin Luther og hans tilhængere afviser både pavens ret til at bestemme over troen og livslange klosterløfter.',
        prompt:
          'I Viborg møder du to fløje. Hvem vil bevare den gamle kirke med paven i spidsen, og hvem følger Luther?',
        bins: ['Katolikker', 'Lutheranere'],
        items: [
          ['Anerkend paven', 0],
          ['Følg Luthers lære', 1],
          ['Bevar klosterløfterne', 0],
          ['Afvis pavens myndighed', 1],
        ],
        hint: 'Lutheranerne bryder med paven. Klostrene er en del af den gamle kirke.',
        fact: 'Den tidligere munk Hans Tausen prædiker i Viborg under din beskyttelse. Reformationen, overgangen til en luthersk kirke, begynder lokalt.',
      },
      {
        kind: 'puzzle',
        title: 'To sider af kongen',
        context:
          'Kirkens katolske ledere støttede dit valg til konge. Alligevel fik Hans Tausen, der udbredte Luthers tanker, et værnebrev fra dig. Brevet betød, at han stod under kongens beskyttelse.',
        prompt:
          'Katolikker og lutheranere håber begge på din støtte. Saml portrættet af kongen midt i kirkestriden.',
        puzzleType: 'portrait',
        hint: 'Brug det samlede portræt som hjælp. Sæt først ansigtet sammen.',
        fact: 'I en håndfæstning lovede kongen at overholde bestemte vilkår for sin magt. Frederiks løfte om at beskytte den gamle kirke stod på skrift.',
      },
    ],
  },
  {
    id: 37,
    name: 'Christian 3.',
    years: '1534–1559',
    hook: 'Få hele Bibelen ud på dansk.',
    intro:
      'Du bliver valgt i Jylland i 1534, mens Grevens Fejde splitter riget. Først da København overgiver sig i 1536, har du sejret.',
    legacy:
      'Kronen overtager meget af kirkens jord. Mange bønder skal nu betale deres afgifter til kongens folk i stedet for til en biskop.',
    transition:
      'Din ældste søn Frederik blev hyldet som tronfølger allerede som barn. Da du dør nytårsdag 1559, er der ingen ny kamp om kronen.',
    relic: 'Christian 3.s Bibel',
    tasks: [
      {
        kind: 'order',
        title: 'Kirken skifter hænder',
        context:
          'Grevens Fejde var en borgerkrig om tronen. To år efter dit valg gav København op. Kort efter lod du de katolske kirkeledere, bisperne, fængsle. Så kunne du indrette kirken efter Luthers lære.',
        prompt:
          'Fra dit valg i 1534 til de nye kirkeregler i 1537 går der tre år. Sæt begivenhederne i rækkefølge.',
        items: [
          'Du vælges til konge',
          'København overgiver sig',
          'Bisperne fængsles',
          'Nye kirkeregler indføres',
        ],
        hint: 'Først kongevalg, så hovedstadens overgivelse. Bisperne fængsles før de nye regler.',
        fact: 'Reformationen i Danmark regnes fra 1536. Året efter kom Kirkeordinansen, et sæt regler for blandt andet gudstjenester og undervisning.',
      },
      {
        kind: 'seal',
        title: 'Tryk den danske bibel',
        context:
          'Martin Luther mente, at folk skulle kunne forstå Bibelen på deres eget sprog. Hans tyske oversættelse blev forbillede for den danske. Med en trykpresse kunne det samme ark nå ud til hundredvis af kirker.',
        prompt:
          'Året er 1550. Hjælp bogtrykkeren med de sidste tre ark til den store danske bibeludgave.',
        mark: 'Tryk et ark',
        hint: 'Lad mærket komme ind i det orange felt, før du presser arket.',
        fact: 'Christian 3.s Bibel er den første trykte udgave af hele Bibelen på dansk. Selv folk, der ikke kan læse, kan høre ordene i kirken.',
      },
    ],
  },
  {
    id: 38,
    name: 'Frederik 2.',
    years: '1559–1588',
    hook: 'Byg ved sundet, og kig op mod stjernerne.',
    intro:
      'Du følger din far Christian 3. på tronen. Ved Øresund vil du bygge et prægtigt slot, og på øen Hven giver du plads til en stjerneforsker.',
    legacy:
      'Tycho Brahe ser i 1572 en ny lysende stjerne. Hans målinger udfordrer forestillingen om, at den fjerne stjernehimmel aldrig forandrer sig.',
    transition:
      'Da du dør, er din søn Christian knap 11 år. Et råd af fire adelsmænd styrer, indtil han selv overtager regeringen i 1596.',
    relic: 'Tycho Brahes stjernekort',
    tasks: [
      {
        kind: 'weigh',
        title: 'Sten til Kronborg',
        context:
          'En pram er en fladbundet båd til tung last. I spillet tager den ene kun små læs og den anden kun store. Tre små læs vejer lige så meget som to store. Sådan kan man fordele fem læs ad gangen.',
        prompt:
          'Fordel ti læs sten til slottet på to pramme, så lasten vejer lige meget på hver. Et lille læs vejer to enheder og et stort tre.',
        left: 'Små læs',
        right: 'Store læs',
        factor: [2, 3],
        total: 10,
        hint: 'Tre små læs vejer det samme som to store. Fordobl begge mængder.',
        fact: 'I Helsingør bygger Frederik den gamle borg Krogen om til renæssanceslottet Kronborg. Skibe på vej gennem sundet får slottet at se.',
      },
      {
        kind: 'pair',
        title: 'Gæsten på Hven',
        context:
          'Fra slottet Kronborg i Helsingør går turen ud på Øresund til øen Hven. Her har astronomen Tycho Brahe bygget Uraniborg. Det er et observatorium, et sted indrettet til at studere himlen.',
        prompt:
          'Et sendebud er på vej fra kongen til Tycho Brahe. Forbind hvert sted på rejsen med den rette beskrivelse.',
        pairs: [
          ['Kronborg', 'Helsingør'],
          ['Hven', 'Ø i Øresund'],
          ['Uraniborg', 'Observatorium'],
        ],
        hint: 'Tycho Brahe lod Uraniborg bygge på Hven for at studere himlen.',
        fact: 'Tycho Brahe måler stjernernes positioner fra Hven med store instrumenter og det blotte øje. Kikkerten er endnu ikke opfundet.',
      },
    ],
  },
  {
    id: 39,
    name: 'Christian 4.',
    years: '1588–1648',
    hook: 'Send et brev over Storebælt.',
    intro:
      'Din far dør, da du er knap 11 år. Fra 1596 styrer du selv. I 1624 vil du have breve og pakker frem ad faste ruter.',
    legacy:
      'Dine handelsplaner rækker helt til Indien. I 1620 får et dansk handelsselskab efter aftale med en lokal hersker en handelsstation i Trankebar.',
    transition:
      'Din udvalgte tronfølger, prins Christian, dør året før dig. Efter din død får hans lillebror Frederik kronen på strenge vilkår.',
    relic: 'Postforordningen',
    tasks: [
      {
        kind: 'chain',
        title: 'Post over Storebælt',
        context:
          'Fra København fører vejen gennem Roskilde til havnebyen Korsør på Sjællands vestkyst. På den anden side af Storebælt lægger båden til i Nyborg på Fyn. Herfra fortsætter posten ind i landet til Odense.',
        prompt:
          'Brevet skal fra hovedstaden til Odense. Husk ruten mod vest, først over Sjælland og så med båd til Fyn.',
        steps: ['København', 'Roskilde', 'Korsør', 'Nyborg', 'Odense'],
        hint: 'Kør til Roskilde og Korsør. Sejl til Nyborg, og slut i Odense.',
        fact: 'I 1624 opretter Christian 4. et postvæsen med ni ruter. En vigtig rute fører fra København over Fyn og videre til Hamborg.',
      },
      {
        kind: 'pair',
        title: 'Tre breve uden adresse',
        context:
          'På toppen af Rundetårn studerer astronomer stjernerne. På Børsen mødes byens købmænd for at handle. Ved slottet Rosenborg passer gartnere køkkenurter og blomster i Kongens Have.',
        prompt:
          'Vi er nu i 1642. Find den rette adresse til astronomen, købmanden og kongens gartner. Tænk på stjerner, handel og haver.',
        pairs: [
          ['Astronom', 'Rundetårn'],
          ['Købmand', 'Børsen'],
          ['Kongens gartner', 'Rosenborg'],
        ],
        hint: 'Astronomen skal op i tårnet. Kongens Have ligger ved Rosenborg.',
        fact: 'Alle tre bygninger blev opført under Christian 4. Fra 1642 kunne man følge sneglegangen i Rundetårn op til observatoriet.',
      },
    ],
  },
  {
    id: 40,
    name: 'Frederik 3.',
    years: '1648–1670',
    hook: 'Vend magtforholdet mellem konge og adel.',
    intro:
      'Da rigsrådet vælger dig i 1648, må du skrive under på en aftale, der begrænser din magt. Efter krigene mod Sverige er statskassen i krise.',
    legacy:
      'Ved freden i Roskilde i 1658 må Danmark blandt andet afstå Skåne, Halland og Blekinge. Nu ligger Helsingør og Helsingborg i hver sit rige.',
    transition:
      'Da du dør i 1670, behøver din søn Christian ingen aftale med rigsrådet. Han arver tronen som den første efter magtskiftet i 1660.',
    relic: 'Kongeloven',
    tasks: [
      {
        kind: 'sort',
        title: 'Hvem får magten?',
        context:
          'I valgkongedømmet valgte rigsrådets adelsmænd kongen. Til gengæld skulle han love at dele magten med dem. Under enevælden gik kronen i arv, og kongen kunne selv vedtage love.',
        prompt:
          'I 1660 bliver tronen arvelig, og kongen får snart enevældig magt. Sortér reglerne efter, om de hører til det gamle eller det nye styre.',
        bins: ['Valgkongedømme', 'Enevælde'],
        items: [
          ['Rigsrådet vælger kongen', 0],
          ['Tronen går i arv', 1],
          ['Kongen lover rådet magt', 0],
          ['Kongen lovgiver alene', 1],
        ],
        hint: 'I det gamle styre skal kongen forhandle med rådet. Fra 1660 går kronen i arv.',
        fact: 'Byernes borgere og kirkens præster hjælper kongen med at bryde adelens magt i 1660. Rigsrådet forsvinder, og aftalen med kongen, håndfæstningen, mister sin kraft.',
      },
      {
        kind: 'seal',
        title: 'Loven i gemmerne',
        context:
          'Med et segl af voks kan Frederik bekræfte en lov, som han aldrig selv må ændre. Selv den enevældige konge skal rette sig efter Kongeloven. Det samme skal hans efterfølgere.',
        prompt:
          'I 1665 underskriver du Kongeloven. Sæt spillets tre segl på dokumentet, før det bliver lagt væk.',
        mark: 'Forsegl',
        hint: 'Vent på det orange felt. Du har tid til at ramme det tre gange.',
        fact: 'Kongeloven fastlægger blandt andet, hvem der skal arve tronen. Først i 1709 lader Frederik 4. den trykke og offentliggøre.',
      },
    ],
  },
  {
    id: 41,
    name: 'Christian 5.',
    years: '1670–1699',
    hook: 'Find ud af, hvad bøndernes jord er værd.',
    intro:
      'Du arver enevælden fra Frederik 3. Dine embedsmænd skal finde en fælles måde at beregne skatten på landets mange gårde.',
    legacy:
      'I 1683 samles store dele af rigets lovgivning i Danske Lov. Nu kan en dommer på Sjælland og en dommer i Jylland slå op i samme lovbog.',
    transition:
      'Du dør i 1699, året efter at du blev såret under en jagt. Din ældste søn Frederik overtager enevælden som Frederik 4.',
    relic: 'Landmålerens markbog',
    tasks: [
      {
        kind: 'dial',
        title: 'Den store matrikel',
        context:
          'En matrikel er en fortegnelse over jord. Mens dommerne får en fælles lovbog i 1683, er landmålere i gang med at måle marker og enge. Deres tal skal bruges til at fordele skatten mellem gårdene.',
        prompt:
          'Fem år efter lovbogen Danske Lov fra 1683 er den nye matrikel klar. Hvilket årstal skal stå på bindet?',
        min: 1680,
        max: 1699,
        step: 1,
        value: 1688,
        unit: '',
        hint: 'Læg fem år til 1683. De to sidste cifre er ens.',
        fact: 'Christian 5.s matrikel fra 1688 bliver brugt til at beregne jordskatter i over 150 år. Først i 1844 træder en ny matrikel i kraft.',
      },
      {
        kind: 'pick',
        title: 'To lige store marker',
        context:
          'En stor mark kan give mere korn end en lille. Men selv to marker med samme areal kan give forskellig høst, hvis jorden holder bedre på vand og næring det ene sted end det andet.',
        prompt:
          'På én gård er jorden frugtbar, på nabogården sandet. Hvilke to oplysninger skal landmålerne samle om hver mark for at vurdere høsten?',
        options: ['Markens areal', 'Ejerens alder', 'Jordens kvalitet', 'Gårdens navn'],
        correct: [0, 2],
        hint: 'Hvor stor er marken, og hvor godt kan korn vokse i jorden?',
        fact: 'Landmålerne omregnede jordens værdi til tønder hartkorn. Det var et mål for, hvor meget gården skulle betale i skat, også når bonden dyrkede andet end korn.',
      },
    ],
  },
]
