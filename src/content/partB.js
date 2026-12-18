export default [
  {
    id: 16,
    name: 'Svend Grathe',
    years: '1146–1157',
    hook: 'Find din del af et rige med tre konger.',
    intro:
      'Erik Lam går i kloster. På Sjælland vælger man dig, Erik Emunes søn, til konge. Men jyderne har valgt Knud. Hvem skal nu bestemme?',
    legacy:
      'Et landsting var en forsamling for en hel landsdel. Her kunne folk hylde en ny konge uden at vide, hvem man havde valgt i den anden ende af landet.',
    transition:
      'Vi spoler tilbage til striden om tronen i 1146. Nu ser du de elleve år fra din rival Knuds side af Storebælt.',
    relic: 'Aftalen om tredelingen',
    tasks: [
      {
        kind: 'order',
        title: 'En krone til deling',
        context:
          'Da Erik Lam gik i kloster i 1146, hyldede jyderne Knud og sjællænderne Svend som konge. Først flere år senere blev Valdemar også konge. Nu skulle der findes plads til alle tre.',
        prompt:
          'Hvad skete først? Genskab vejen fra Erik Lams sidste dag på tronen til aftalen om at dele Danmark.',
        items: [
          'Erik Lam træder tilbage',
          'Svend og Knud vælges',
          'Valdemar gør også krav på kronen',
          'Riget deles i tre',
        ],
        hint: 'Først forlader Erik tronen. Så kommer Svend og Knud, og senere slutter Valdemar sig til.',
        fact: 'Valdemar støttede først Svend. I 1154 skiftede han side og gik sammen med Knud. Tre år senere enedes kongerne om hver sin del af landet.',
      },
      {
        kind: 'cipher',
        title: 'Landet over sundet',
        context:
          'Fra Helsingør kan du i klart vejr se Helsingborg. Byen ligger i Skåne, som i dag er den sydligste del af Sverige. Længere inde i landet ligger Lund, hvor Danmarks øverste biskop boede.',
        prompt:
          'Du står på Sjælland og ser mod øst. Stav navnet på din del af riget på den anden side af Øresund, hvor Lund ligger.',
        word: 'SKÅNE',
        hint: 'I dag ligger området i Sydsverige. Navnet begynder med SK.',
        fact: 'Det var et rigt område, Svend fik. Siden kom købmænd langvejsfra for at købe saltede sild på Skånes markeder.',
      },
    ],
  },
  {
    id: 17,
    name: 'Knud 5.',
    years: '1146–1157',
    hook: 'Fordel landet før gildet i Roskilde.',
    intro:
      'Du er Knud Magnussen, kong Niels’ barnebarn og jydernes valg. Efter mange års strid er der endelig udsigt til fred. I skal fejre aftalen i Roskilde.',
    legacy:
      'Din søn Valdemar fik en helt anden vej til magten. Han blev biskop i Slesvig og kom selv i strid med den danske konge.',
    transition:
      'Du dør ved gildet. Din medkonge Valdemar slipper bort og besejrer Svend på Grathe Hede samme efterår. Nu har Danmark én konge.',
    relic: 'Bægeret fra Roskilde',
    tasks: [
      {
        kind: 'pair',
        title: 'Tre pladser ved bordet',
        context:
          'Tre domkirker viser vej. Lunds domkirke ligger i Skåne øst for Øresund, Roskilde Domkirke på Sjælland og Viborg Domkirke i hjertet af Jylland. Hver af de tre konger fik en af byerne.',
        prompt:
          'Find hver konges del af riget. Ved delingen får Svend Lund, Knud får Roskilde, og Valdemar får Viborg.',
        pairs: [
          ['Svend', 'Skåne'],
          ['Knud', 'Sjælland'],
          ['Valdemar', 'Jylland'],
        ],
        hint: 'Roskilde ligger på Sjælland. Viborg ligger i Jylland.',
        fact: 'Den jyske konge Knud fik blandt andet Sjælland ved delingen i 1157. Få måneder senere var hele aftalen faldet fra hinanden.',
      },
      {
        kind: 'chain',
        title: 'Blodgildet',
        context:
          'Blodgildet er navnet på festen i Roskilde i august 1157. Knud blev dræbt, men Valdemar kom såret væk. Senere på året mødte han Svend på Grathe Hede i Jylland.',
        prompt:
          'Husk den rækkefølge, begivenhederne lyser op i. Historien begynder ved et gilde og ender på en jysk hede.',
        steps: ['Roskilde', 'Knud dør', 'Valdemar flygter', 'Grathe Hede'],
        hint: 'Efter Knuds død flygter Valdemar. Grathe Hede kommer sidst.',
        fact: 'Historikeren Saxo lagde skylden på Svend. Men han skrev årtier senere for Absalon, der var en nær ven af Svends rival Valdemar.',
      },
    ],
  },
  {
    id: 18,
    name: 'Valdemar den Store',
    years: '1157–1182',
    hook: 'Byg i tegl, og skaf din søn et forspring.',
    intro:
      'Du er nu enekonge. Din far, Knud Lavard, blev dræbt få dage før din fødsel. I Ringsted vil du give både din far og din søn en plads i historien.',
    legacy:
      'Den 25. juni 1170 kunne folk i Ringsted opleve to sjældne begivenheder på én dag. En helgens knogler blev lagt i et skrin, og en dreng fik en krone.',
    transition:
      'Da du dør i 1182, har din søn Knud allerede været kronet i næsten tolv år. Han fortsætter som enekonge med Absalon som rådgiver.',
    relic: 'En rød munkesten',
    tasks: [
      {
        kind: 'seal',
        title: 'Rødt ved Danevirke',
        context:
          'Danevirke er en lang række volde og mure ved byen Slesvig i det nuværende Nordtyskland. Til sin mur lod Valdemar folk forme ler til store sten og brænde dem hårde i ovne.',
        prompt:
          'Læg de store teglsten på række ved Danevirke i syd. Ram det orange felt, hver gang den næste sten skal på plads.',
        mark: 'Læg en sten',
        hint: 'Vent, til mærket er på vej ind i det orange felt.',
        fact: 'De store røde tegl kaldes munkesten. Da Valdemarsmuren blev til, havde man kun bygget med brændte mursten i Danmark i få årtier.',
      },
      {
        kind: 'pair',
        title: 'To Knuder i Ringsted',
        context:
          'I Ringsted ærede man Valdemars afdøde far Knud Lavard som helgen. Valdemars søn Knud 6. var stadig et barn, da han fik kronen. Eskil var ærkebiskop i Lund og ledede kirken i Danmark.',
        prompt:
          'Din far og din søn hedder begge Knud. Hvem skal kirken ære, hvem skal bære kronen, og hvem skal sætte den på?',
        pairs: [
          ['Knud Lavard', 'Helgenen'],
          ['Knud 6.', 'Den unge konge'],
          ['Eskil', 'Ærkebiskoppen'],
        ],
        hint: 'Knud Lavard er din far. Sønnen er den Knud, der har et tal efter navnet.',
        fact: 'En konge skulle stadig vælges. Da Valdemar fik sin søn kronet, mens han selv regerede, blev det svært for andre at overtage tronen.',
      },
    ],
  },
  {
    id: 19,
    name: 'Knud 6.',
    years: '1182–1202',
    hook: 'Find dyrene, der stadig pryder rigsvåbenet.',
    intro:
      'Du var kun en dreng, da Eskil satte kronen på dit hoved. Nu er din far død, og du skal som voksen vise, hvem der står bag kongens breve.',
    legacy:
      'Venderne var slaviske folk ved Østersøens sydkyst. Du kaldte dig »de venders konge«. Først i 1972 forsvandt de ord fra den danske regents titel.',
    transition:
      'Du efterlader ingen børn. Din lillebror Valdemar er allerede hertug i Slesvig. I 1202 får han også kronen.',
    relic: 'Løveseglet',
    tasks: [
      {
        kind: 'puzzle',
        puzzleType: 'portrait',
        title: 'Ansigtet bag seglet',
        context:
          'Et segl var et mærke, man trykkede i voks og fæstede til et brev. Ligesom en underskrift i dag kunne det fortælle, hvem der stod inde for teksten. Kongens kendetegn kunne rejse i hans sted.',
        prompt:
          'Byt to brikker ad gangen, og saml spillets bud på den voksne Knud. Hvor meget ved vi egentlig om hans udseende?',
        hint: 'Saml først ansigtet. Brug forhåndsvisningen til at finde kanterne.',
        fact: 'Ingen kan sige med sikkerhed, hvordan Knud så ud. Men et bevaret aftryk af hans segl viser præcis, hvad der var på hans skjold.',
      },
      {
        kind: 'pick',
        title: 'En konges aftryk',
        context:
          'Et rigsvåben er landets kendetegn på et skjold. På Knuds skjold går tre løver mellem små tegn, der ligner hjerter. Isbjørnen, der står for Grønland, kom først med i kongens våben århundreder senere.',
        prompt:
          'Find de to motiver på seglet fra omkring 1190. Tænk på tre store katte med manker og en flok små kærlighedstegn.',
        options: ['Tre løver', 'Hjerteformede figurer', 'En isbjørn', 'Tre kroner'],
        correct: [0, 1],
        hint: 'De store katte brøler. De små tegn ligner hjerter.',
        fact: 'Knuds segl er det ældste kendte eksempel på de danske løver. Antallet af små hjerteformede figurer blev først fastlagt langt senere.',
      },
    ],
  },
  {
    id: 20,
    name: 'Valdemar Sejr',
    years: '1202–1241',
    hook: 'Skil sagn fra historie, og giv Jylland en lov.',
    intro:
      'Du følger din bror Knud på tronen. Rejs over Østersøen til Estland i 1219, hvor en af Danmarks mest sejlivede fortællinger tager sin begyndelse.',
    legacy:
      'I 1223 blev du og din søn taget til fange under en jagt på Lyø. En stor løsesum og tab af landområder blev prisen for at komme fri.',
    transition:
      'Din søn og medkonge Valdemar den Unge dør før dig efter en jagtulykke. I stedet bliver hans lillebror Erik enekonge i 1241.',
    relic: 'Jyske Lov',
    tasks: [
      {
        kind: 'sort',
        title: 'Et flag fra himlen',
        context:
          'Lyndanise lå, hvor Estlands hovedstad Tallinn ligger i dag. En forfatter på Valdemars tid beskrev rejsen og slaget. Senere kom historierne om Dannebrog og biskoppens løftede arme til.',
        prompt:
          'Hvilke dele af fortællingen om 1219 kender vi fra kongens egen tid, og hvilke hører til et senere sagn?',
        bins: ['Historie', 'Sagn'],
        items: [
          ['Valdemar drog til Estland', 0],
          ['Et flag dalede fra himlen', 1],
          ['Der var et slag ved Lyndanise', 0],
          ['En biskops løftede arme vendte slaget', 1],
        ],
        hint: 'Flaget fra himlen og biskoppens særlige kraft hører begge til sagnet.',
        fact: 'Historien om Dannebrog, der faldt ned fra himlen, kendes først fra tekster omkring 300 år efter slaget i det nuværende Tallinn.',
      },
      {
        kind: 'seal',
        title: 'Med lov skal land bygges',
        context:
          'En landskabslov var en samling regler for én del af riget. Den kunne afgøre, hvem der arvede gården, eller hvordan naboer skulle løse en strid om jord. Seglet var kongens mærke i voks.',
        prompt:
          'I Vordingborg i 1241 ligger Jyske Lov klar. Sæt kongens segl i spillet, når mærket rammer det orange felt.',
        mark: 'Sæt segl',
        hint: 'Vent på næste tur gennem det orange felt, hvis mærket er kommet forbi.',
        fact: 'Jyske Lov gjaldt i Jylland, på Fyn og på øerne omkring Fyn. Skåne og Sjælland havde egne love, selv om kongen var den samme.',
      },
    ],
  },
  {
    id: 21,
    name: 'Erik Plovpenning',
    years: '1241–1250',
    hook: 'Tæl plove, og følg sporet til din brors by.',
    intro:
      'Din far Valdemar Sejr har efterladt dig kronen. Dine brødre har fået hver sit område, og især hertug Abel i syd vil selv bestemme.',
    legacy:
      'Efter din død fortalte man om mirakler ved din grav. Nogle forsøgte at få dig anerkendt som helgen, men det lykkedes aldrig.',
    transition:
      'I 1250 bliver du dræbt under et besøg hos Abel i Slesvig. Mistanken falder på din bror, som kort efter selv vælges til konge.',
    relic: 'En plovpenning',
    tasks: [
      {
        kind: 'budget',
        title: 'En mønt pr. plov',
        context:
          'En penning var en lille mønt. Med ploven vendte bonden jorden før såning. Gårdene her er opdigtede, og tallet ved hver gård viser hele dens bidrag til skatten.',
        prompt:
          'I spillets skatteregnskab giver hver plov én mønt. Find gårde med tilsammen 11 plove, så regnskabet går op.',
        target: 11,
        goods: [
          ['Møllegården', 2],
          ['Østergård', 3],
          ['Hovgården', 6],
          ['Enggården', 4],
          ['Søndergård', 9],
        ],
        hint: 'Start med Søndergårds ni plove. Hvor mange mangler du så?',
        fact: 'Eriks tilnavn knyttes til en skat, der blev beregnet efter antallet af plove. Plovene gav et mål for, hvor meget jord man kunne dyrke.',
      },
      {
        kind: 'cipher',
        title: 'Besøget ved Slien',
        context:
          'Slien er den lange, smalle fjord, der går fra Østersøen ind til byen Slesvig. En hertug var en fyrste, som styrede en del af et kongerige. Abel havde magten her i syd.',
        prompt:
          'Din bror Abel er hertug. Stav navnet på byen ved fjorden Slien, der også har givet navn til hans hertugdømme.',
        word: 'SLESVIG',
        hint: 'Byens navn begynder med SLE og ender på VIG.',
        fact: 'Slesvig blev også navnet på det område, hertugen styrede. Her havde Abel sine egne indtægter og folk, der støttede ham i striden med Erik.',
      },
    ],
  },
  {
    id: 22,
    name: 'Abel',
    years: '1250–1252',
    hook: 'Undersøg, hvad en ed kan bevise om et kongemord.',
    intro:
      'Din bror Erik er død, og nu vil du være konge. Først må du rense dig for mistanken om at stå bag drabet. Andre mænd sværger med dig.',
    legacy:
      'Dine efterkommere beholdt i flere generationer magten i Slesvig. Fra nu af kunne en konge og en hertug af samme slægt have vidt forskellige interesser.',
    transition:
      'Da du dør, sidder din søn Valdemar fanget hos ærkebispen af Köln. Din lillebror Christoffer bliver valgt, før sønnen kommer fri.',
    relic: 'Edens pergament',
    tasks: [
      {
        kind: 'pick',
        title: 'Ed eller bevis?',
        context:
          'En ed er et højtideligt løfte om, at man taler sandt. Abel svor sig fri for anklagen om mord og fik kronen. Vi kan stadig ikke vide, om hans forklaring holdt, eller hvem der bestilte drabet.',
        prompt:
          'Abel bliver mistænkt for at stå bag sin brors død. Hvilke to ting ved vi med sikkerhed?',
        options: [
          'Abel rensede sig ved ed',
          'Abel fik kronen',
          'Abel var bevisligt uskyldig',
          'Abel gav ordren til drabet',
        ],
        correct: [0, 1],
        hint: 'Hold dig til eden og kongevalget. Ingen af delene afslører, hvem der gav ordren.',
        fact: 'De mænd, der svor med Abel, blev kaldt mededsmænd. De kunne stå inde for, at han talte sandt, uden selv at have set, hvad der skete.',
      },
      {
        kind: 'dial',
        title: 'Tre brødres tid',
        context:
          'Tre af Valdemar Sejrs sønner blev efter tur enekonger. Erik sad på tronen i ni år fra 1241 til 1250. Abel fik kun to år, før Christoffer fulgte efter.',
        prompt:
          'Find det år, hvor kronen går videre til den tredje bror. Der er gået elleve år siden jeres fars død i 1241.',
        min: 1240,
        max: 1260,
        step: 1,
        value: 1252,
        unit: '',
        hint: 'Læg først ti år til 1241 og så ét til.',
        fact: 'I 1252 drog Abel mod friserne ved Vadehavet for at kræve skat. Han blev dræbt, og hans lillebror Christoffer fik kronen.',
      },
    ],
  },
  {
    id: 23,
    name: 'Christoffer 1.',
    years: '1252–1259',
    hook: 'Find den mand, der kan nægte at krone din søn.',
    intro:
      'Efter dine brødre Erik og Abel bliver du nu enekonge. For at sikre din egen søn kronen har du brug for kirkens hjælp.',
    legacy:
      'Da du lod ærkebiskoppen fængsle i 1259, gik striden helt til paven. Den fortsatte længe efter din død og blev din søns problem.',
    transition:
      'Du dør i Ribe i 1259. Din søn Erik er omkring ti år, så hans mor Margrete Sambiria tager sig af regeringen.',
    relic: 'Ærkebispens brev',
    tasks: [
      {
        kind: 'pair',
        title: 'Hvem har magten?',
        context:
          'En tronarving står til at få kronen. Christoffer og hans dronning Margrete Sambiria ønskede netop det for deres søn Erik Klipping. Ærkebiskop Jakob Erlandsen kunne stå i vejen.',
        prompt:
          'Tre personer er afgørende for kronens fremtid. Find dronningen, hendes søn og kirkens øverste mand.',
        pairs: [
          ['Margrete Sambiria', 'Dronning'],
          ['Erik Klipping', 'Tronarving'],
          ['Jakob Erlandsen', 'Ærkebiskop'],
        ],
        hint: 'Margrete er gift med kongen. Jakob leder kirken, og Erik er kongens søn.',
        fact: 'Jakob Erlandsen ville ikke krone den unge Erik. En kroning var en kirkelig handling, og en ærkebiskop kunne derfor spænde ben for kongens planer.',
      },
      {
        kind: 'puzzle',
        puzzleType: 'portrait',
        title: 'Et splittet eftermæle',
        context:
          'Ribe ligger ved Vadehavet i det sydvestlige Jylland. I byens domkirke finder du Christoffers grav. Hans strid med kirken gav næring til et rygte om den vin, som præsten bruger ved nadveren.',
        prompt:
          'Saml portrættet af Christoffer. Mens brikkerne falder på plads, går der rygter om kongens pludselige død i Ribe.',
        hint: 'Se på forhåndsvisningen, og læg mærke til lyset på hver side af ansigtet.',
        fact: 'Ifølge et sagn blev Christoffer forgiftet med altervin. Vi kender hverken den præcise dødsårsag eller kongens ansigt med sikkerhed.',
      },
    ],
  },
  {
    id: 24,
    name: 'Erik Klipping',
    years: '1259–1286',
    hook: 'Sæt grænser for kronen, og gransk en morddom.',
    intro:
      'Du er barn, da din far dør. Din mor styrer først for dig. Som voksen møder du stormænd, der vil have på skrift, hvad en konge må.',
    legacy:
      'Stormændenes møde med kongen blev kendt som danehoffet. I 1282 fik de løfte om et møde hvert år, længe før danskerne fik et folkevalgt parlament.',
    transition:
      'Du bliver dræbt i Finderup i november 1286. Din søn Erik Menved er omkring tolv år, og dronning Agnes må tage ansvar for riget.',
    relic: 'Håndfæstningen fra 1282',
    tasks: [
      {
        kind: 'seal',
        title: 'Kongens løfte',
        context:
          'Stormændene var rigets mest magtfulde mænd. De fik kongen til at give en række løfter på skrift. Sådan et dokument kalder vi en håndfæstning. Kongens mærke i voks var hans segl.',
        prompt:
          'Stormændene venter i Nyborg. Sæt segl på dit løfte om, at du ikke bare kan fængsle folk, som det passer dig.',
        mark: 'Godkend løftet',
        hint: 'Tryk, når mærket er inde i det orange felt. Hvert træf bringer aftalen nærmere.',
        fact: 'Håndfæstningen fra 1282 er den ældste bevarede danske af sin slags. I den lovede kongen blandt andet at følge landets love.',
      },
      {
        kind: 'pick',
        title: 'Mysteriet i Finderup',
        context:
          'En krønike fortæller om fortiden. Vi ved, at Erik blev dræbt i Finderup i 1286, og at ni mænd blev dømt året efter. Hvad der præcis skete i laden, og hvem der var til stede, er uvist.',
        prompt:
          'Kongen er myrdet. Hvilke to oplysninger om sagen er sikre nok til, at du kan føre dem ind i krøniken?',
        options: [
          'Erik døde i Finderup',
          'Ni mænd blev dømt',
          'Alle ni var i laden',
          'Vi kender hele mordplanen',
        ],
        correct: [0, 1],
        hint: 'Vi kender stedet og antallet af dømte. Selve mordet er langt sværere at opklare.',
        fact: 'De ni mænd blev dømt fredløse. Det betød, at de mistede lovens beskyttelse. Hvem der faktisk stod bag mordet, er stadig et åbent spørgsmål.',
      },
    ],
  },
  {
    id: 25,
    name: 'Erik Menved',
    years: '1286–1319',
    hook: 'Få styr på far og søn, og gør gælden op.',
    intro:
      'Du hedder Erik ligesom din myrdede far. Din mor Agnes hjælper dig i de første år. Senere rækker dine ambitioner langt ind i Nordtyskland.',
    legacy:
      'I 1313 gjorde jyske bønder oprør. Kongens dyre politik kunne mærkes langt fra hoffet, når skatter og krav om tjeneste voksede.',
    transition:
      'Ingen af dine børn overlever dig. Din bror Christoffer må forhandle med stormændene om vilkårene, før han kan vælges i 1320.',
    relic: 'Kongens gældsbrev',
    tasks: [
      {
        kind: 'sort',
        title: 'Far eller søn?',
        context:
          'Som barn fik Erik Klipping hjælp af sin mor Margrete. I Nyborg gav han senere løfter på skrift i en håndfæstning. Hans søn Erik Menved oplevede både retssagen efter mordet og de jyske bønders oprør.',
        prompt:
          'To konger hedder Erik. Læg brevene fra før mordet i november 1286 hos faren, og giv sønnen de senere breve.',
        bins: ['Erik Klipping', 'Erik Menved'],
        items: [
          ['1282 · Håndfæstning i Nyborg', 0],
          ['1287 · Dom over ni mænd', 1],
          ['1313 · Oprør i Jylland', 1],
          ['1259 · Margrete styrer for sin søn', 0],
        ],
        hint: 'Brevene fra 1259 og 1282 hører til Erik Klipping.',
        fact: 'Begge Eriker blev konger som børn, og begge fik hjælp af deres mødre. Margrete Sambiria var Erik Menveds farmor.',
      },
      {
        kind: 'weigh',
        title: 'Jord for lån',
        context:
          'Bønder, der brugte kongens jord, betalte ham for det. Forestil dig, at gårdene ligger i grupper på fire. I hver gruppe kan indtægten fra én stor gård opveje indtægten fra de tre små.',
        prompt:
          'I spillets regnskab giver en stor gård lige så meget som tre små. Fordel 12 gårde, så de to grupper giver lige meget.',
        left: 'Store gårde',
        right: 'Små gårde',
        factor: [3, 1],
        total: 12,
        hint: 'For hver stor gård skal der være tre små. Prøv med tre store.',
        fact: 'Erik skaffede blandt andet penge ved at pantsætte jord. Långiveren kunne få indtægterne fra et helt område, indtil gælden blev betalt.',
      },
    ],
  },
  {
    id: 26,
    name: 'Christoffer 2.',
    years: '1320–1326 og 1330–1332',
    hook: 'Mist kronen, og find vejen tilbage til den.',
    intro:
      'Din bror Erik Menved har efterladt dig en stor gæld. Stormændene vil kun vælge dig, hvis du lover at give afkald på en del af din magt.',
    legacy:
      'Et kongenavn gav ingen garanti for indtægter. Ved din død var næsten hele landet pantsat, og andre sad på indtægterne fra krongodset.',
    transition:
      'Vi går tilbage til hullet i din regeringstid. I 1326 tog en dreng fra Slesvig din plads, mens hans morbror trak i trådene.',
    relic: 'Pantebrevet',
    tasks: [
      {
        kind: 'budget',
        title: 'Den tomme kiste',
        context:
          'En mark var et mål for værdi. Krongods var kongens jord. Folk betalte told og afgifter for at handle eller bruge en mølle. Satte du en indtægt i pant, fik långiveren ret til pengene.',
        prompt:
          'Du mangler 14 mark i spillets kasse. Hvilke indtægter kan du sætte i pant for at låne præcis det beløb?',
        target: 14,
        goods: [
          ['Havnetold', 8],
          ['Mølleafgift', 3],
          ['Krongods', 10],
          ['Torveafgift', 2],
          ['Færgepenge', 4],
        ],
        hint: 'Krongodset skaffer ti mark. Find én indtægt, der giver de sidste fire.',
        fact: 'Et lån kunne løse dagens pengemangel, men næste år gik indtægterne til den, der havde ydet lånet. Det blev stadig sværere at styre riget.',
      },
      {
        kind: 'order',
        title: 'Konge ad to omgange',
        context:
          'Christoffer blev valgt i 1320 efter sin bror Erik Menved og jaget væk i 1326. Da Valdemar 3. trådte tilbage i 1330, fik Christoffer kronen i de sidste to år af sit liv.',
        prompt:
          'Genskab dine to regeringstider. Et oprør sender dig i landflygtighed, indtil det lykkes dig at vende tilbage.',
        items: [
          'Du vælges efter din bror',
          'Du mister tronen',
          'Valdemar 3. regerer',
          'Du får kronen igen',
          'Du dør i 1332',
        ],
        hint: 'Valdemars regeringstid ligger mellem dit nederlag i 1326 og din tilbagekomst i 1330.',
        fact: 'Da Christoffer kom tilbage, var han afhængig af greverne fra Holsten syd for Slesvig. De havde store dele af riget i pant.',
      },
    ],
  },
  {
    id: 27,
    name: 'Valdemar 3.',
    years: '1326–1330',
    hook: 'Find din formynder, og tæl årene uden konge.',
    intro:
      'Du er omkring tolv år og allerede hertug af Slesvig. Da Christoffer bliver afsat, gør din morbror, grev Gerhard, dig til konge.',
    legacy:
      'Du levede videre som hertug af Slesvig i mere end 30 år. En konge kunne altså godt forlade tronen og stadig være en af rigets mægtigste mænd.',
    transition:
      'Christoffer 2. kommer tilbage i 1330 og dør i 1332. Efter otte år uden konge vælges hans søn, den næste Valdemar, i 1340.',
    relic: 'Hertugens segl',
    tasks: [
      {
        kind: 'pair',
        title: 'Drengen og greven',
        context:
          'Din forgænger på tronen var Christoffer 2. Du var selv hertug af Slesvig. Din morbror grev Gerhard var din formynder, en voksen, som træffer beslutninger på et barns vegne.',
        prompt:
          'Hvem regerer på dine vegne, hvem havde kronen før dig, og hvilken titel havde du selv, før du blev konge?',
        pairs: [
          ['Din formynder', 'Grev Gerhard'],
          ['Din forgænger', 'Christoffer 2.'],
          ['Din gamle titel', 'Hertug af Slesvig'],
        ],
        hint: 'En formynder handler på et barns vegne. Din forgænger må afgive sin krone til dig.',
        fact: 'Gerhard blev selv hertug af Slesvig, da Valdemar blev konge. I 1330 fik Valdemar hertugdømmet tilbage.',
      },
      {
        kind: 'dial',
        title: 'Den tomme trone',
        context:
          'Efter dig regerede Christoffer 2. i to år mere. Da han døde, blev ingen straks valgt. Først da hans søn Valdemar Atterdag kom til magten, fik riget en konge igen.',
        prompt:
          'Christoffer dør i 1332. Den næste konge vælges i 1340. Hvor mange år er der fra 1332 til 1340?',
        min: 1,
        max: 21,
        step: 1,
        value: 8,
        unit: 'år',
        hint: 'Træk 1332 fra 1340.',
        fact: 'De otte år kaldes den kongeløse tid. Greverne fra Holsten syd for Slesvig havde stor magt. Folk betalte stadig afgifter, selv uden en konge.',
      },
    ],
  },
  {
    id: 28,
    name: 'Valdemar Atterdag',
    years: '1340–1375',
    hook: 'Sælg jorden i Estland, og saml riget igen.',
    intro:
      'Otte år efter din far Christoffers død bliver du valgt til konge. Store dele af Danmark er på fremmede hænder, og du må købe dig tilbage, bid for bid.',
    legacy:
      'Midt under din samling af riget ramte den sorte død Danmark omkring 1350. Mange gårde stod øde, og der blev færre hænder til at dyrke jorden.',
    transition:
      'Din søn er død før dig. I 1376 bliver dit barnebarn Oluf, søn af Margrethe og den norske konge Håkon, valgt til dansk konge.',
    relic: 'Skødet på Estland',
    tasks: [
      {
        kind: 'chain',
        title: 'Langs Østersøen',
        context:
          'Efter salget af jord i Estland fik kongen først Skåne og året efter øen Gotland. Hansestæderne var byer, der handlede sammen. I en af dem, Stralsund, sluttede de fred med Danmark.',
        prompt:
          'Husk rækkefølgen af fire steder, der får betydning for riget. Først sælger du jord, til sidst slutter dit råd fred.',
        steps: ['Estland', 'Skåne', 'Gotland', 'Stralsund'],
        hint: 'Først Estland, så Skåne. Øen Gotland kommer før freden i Stralsund.',
        fact: 'Valdemar solgte de danske områder i Estland i 1346, vandt Skåne tilbage i 1360 og tog Gotland i 1361. Hans råd sluttede fred i Stralsund i 1370.',
      },
      {
        kind: 'sort',
        title: 'To Valdemarer i øst',
        context:
          'Sagnet om Dannebrog handler om Valdemar Sejrs togt i 1219. Han gav siden Jyske Lov. Under Valdemar Atterdag kom pesten til Danmark, og kongen fik magten over Gotland.',
        prompt:
          'Skriveren har blandet to konger sammen. Sejr drog til Estland i 1219. Atterdag solgte de danske områder godt 100 år senere.',
        bins: ['Valdemar Sejr', 'Valdemar Atterdag'],
        items: [
          ['Salget af Estland', 1],
          ['Sagnet om Dannebrog', 0],
          ['Jyske Lov i 1241', 0],
          ['Pesten omkring 1350', 1],
          ['Gotland i 1361', 1],
        ],
        hint: 'Sejr hører til i 1200-tallet. Atterdag regerede i 1300-tallet.',
        fact: 'Det var den nordlige del af Estland, Valdemar Atterdag solgte i 1346. Køberen var et fællesskab af riddere, Den Tyske Orden.',
      },
    ],
  },
]
