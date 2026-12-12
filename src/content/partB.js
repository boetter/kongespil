export default [
  {
    id: 16,
    name: 'Svend Grathe',
    years: '1146–1157',
    hook: 'Find din del af et rige med tre konger.',
    intro:
      'Erik Lam går i kloster. På Sjælland vælger man dig, Erik Emunes søn, til konge. Men jyderne har valgt Knud. Hvem skal nu bestemme?',
    legacy:
      'Der var ingen fælles valgdag. Når folk mødtes på hver sit landsting for at hylde en konge, kunne de ende med at hylde hver sin.',
    transition:
      'Vi spoler tilbage til samme kongevalg i 1146. Nu ser du de elleve år fra din rival Knuds side af Storebælt.',
    relic: 'Aftalen om tredelingen',
    tasks: [
      {
        kind: 'order',
        title: 'En krone til deling',
        prompt:
          'Følg kronen fra én konge til to og så tre. Til sidst får hver af de tre sin egen del af Danmark.',
        items: [
          'Erik Lam træder tilbage',
          'Svend og Knud vælges',
          'Valdemar gør også krav på kronen',
          'Riget deles i tre',
        ],
        hint: 'Først forlader Erik tronen. Så kommer Svend og Knud, og senere slutter Valdemar sig til.',
        fact: 'Valdemar støttede først Svend. Siden skiftede han side og blev selv konge. I 1157 forsøgte de tre at dele sig ud af striden.',
      },
      {
        kind: 'cipher',
        title: 'Landet over sundet',
        prompt:
          'Du står på Sjælland og ser mod øst. Stav navnet på din del af riget på den anden side af Øresund, hvor Lund ligger.',
        word: 'SKÅNE',
        hint: 'I dag ligger området i Sydsverige. Navnet begynder med SK.',
        fact: 'Svend fik Skåne ved delingen. Lund var ærkebiskoppens by, og Skåne var i århundreder en central del af Danmark.',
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
      'Du dør ved gildet. Valdemar slipper bort og besejrer Svend på Grathe Hede samme efterår. Nu har Danmark én konge.',
    relic: 'Bægeret fra Roskilde',
    tasks: [
      {
        kind: 'pair',
        title: 'Tre pladser ved bordet',
        prompt:
          'Læg et landskab ved hver konges plads. Svend har Lund, du har Roskilde, og Valdemar har Viborg.',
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
        prompt:
          'Husk den rækkefølge, begivenhederne lyser op i. Historien begynder ved et gilde og ender på en jysk hede.',
        steps: ['Roskilde', 'Knud dør', 'Valdemar flygter', 'Grathe Hede'],
        hint: 'Efter Knuds død flygter Valdemar. Grathe Hede kommer sidst.',
        fact: 'Saxo beskrev gildet årtier senere. Han stod sejrherrens kreds nær, så historikere læser hans skildring af Svends skyld med forsigtighed.',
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
      'Den 25. juni 1170 kunne folk i Ringsted opleve to sjældne begivenheder på én dag. En helgens knogler kom i skrin, og en dreng fik en krone.',
    transition:
      'Da du dør i 1182, har din søn Knud allerede været kronet i tolv år. Han fortsætter som enekonge med Absalon som rådgiver.',
    relic: 'En rød munkesten',
    tasks: [
      {
        kind: 'seal',
        title: 'Rødt ved Danevirke',
        prompt:
          'Læg de store teglsten på række ved Danevirke i syd. Ram guldfeltet, hver gang den næste sten skal på plads.',
        mark: 'Læg en sten',
        hint: 'Vent, til mærket er på vej ind i det gyldne felt.',
        fact: 'Brændte mursten var en nyhed i 1100-tallets Danmark. Valdemarsmuren ved Danevirke var et af de første store byggerier i tegl.',
      },
      {
        kind: 'pair',
        title: 'To Knuder i Ringsted',
        prompt:
          'Din far er blevet helgen. Din lille søn skal krones, og ærkebiskop Eskil skal gøre det. Fordel rollerne.',
        pairs: [
          ['Knud Lavard', 'Helgenen'],
          ['Knud 6.', 'Den unge konge'],
          ['Eskil', 'Ærkebiskoppen'],
        ],
        hint: 'Knud Lavard er din far. Sønnen er den Knud, der har et tal efter navnet.',
        fact: 'En konge skulle stadig vælges. Ved at få sin søn kronet i levende live gjorde Valdemar det svært for andre at overtage tronen.',
      },
    ],
  },
  {
    id: 19,
    name: 'Knud 6.',
    years: '1182–1202',
    hook: 'Find dyrene, der stadig pryder rigets våben.',
    intro:
      'Du var kun en dreng, da Eskil satte kronen på dit hoved. Nu er din far død, og du skal som voksen vise, hvem der står bag kongens breve.',
    legacy:
      'Du tog titlen de venders konge som tegn på din magt ved Østersøens sydkyst. Først i 1972 forsvandt den fra den danske monarks lange titel.',
    transition:
      'Du efterlader ingen børn. Din lillebror Valdemar er allerede hertug i Slesvig. I 1202 får han også kronen.',
    relic: 'Løveseglet',
    tasks: [
      {
        kind: 'puzzle',
        puzzleType: 'portrait',
        title: 'Ansigtet bag seglet',
        prompt:
          'Saml spillets bud på den voksne Knud ved at bytte to brikker ad gangen. Læg mærke til, hvad maleren har måttet gætte.',
        hint: 'Saml først ansigtet. Brug forhåndsvisningen til at finde kanterne.',
        fact: 'Ingen kan sige med sikkerhed, hvordan Knud så ud. Men et bevaret aftryk af hans segl viser præcis, hvad der var på hans skjold.',
      },
      {
        kind: 'pick',
        title: 'En konges aftryk',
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
        prompt:
          'Sorter beretningerne fra 1219. Rejsen og slaget er historiske. Miraklerne dukker op i senere fortællinger.',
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
        prompt:
          'I Vordingborg i 1241 ligger Jyske Lov klar. Giv loven dit segl i spillet, når mærket rammer guldfeltet.',
        mark: 'Sæt segl',
        hint: 'Lad mærket komme tilbage, hvis du misser et forsøg.',
        fact: 'Jyske Lov gjaldt i Jylland og på Fyn med omliggende øer. Skåne og Sjælland havde egne love, selv om kongen var den samme.',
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
        prompt:
          'Din bror Abel er hertug. Stav navnet på byen ved fjorden Slien, der også har givet navn til hans hertugdømme.',
        word: 'SLESVIG',
        hint: 'Byens navn begynder med SLE og ender på VIG.',
        fact: 'Slesvig var både en by og et hertugdømme. En hertug af kongeslægten havde sin egen magtbase og kunne blive kongens farligste rival.',
      },
    ],
  },
  {
    id: 22,
    name: 'Abel',
    years: '1250–1252',
    hook: 'Aflæg ed, og prøv rygtet om kongemordet.',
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
        prompt:
          'Din ed bliver godtaget, og du bliver valgt. Hvilke to ting kan en historiker roligt skrive på det grundlag?',
        options: [
          'Abel rensede sig ved ed',
          'Abel fik kronen',
          'Abel var bevisligt uskyldig',
          'Abel gav ordren til drabet',
        ],
        correct: [0, 1],
        hint: 'Hold dig til eden og kongevalget. Ingen af delene afslører, hvem der gav ordren.',
        fact: 'Mededsmænd kunne stå inde for, at en ed var troværdig, uden at de selv var øjenvidner. Abels rolle i drabet er stadig omdiskuteret.',
      },
      {
        kind: 'dial',
        title: 'Tre brødres tid',
        prompt:
          'Find det år, hvor kronen går videre til den tredje bror. Der er gået elleve år siden jeres fars død i 1241.',
        min: 1240,
        max: 1260,
        step: 1,
        value: 1252,
        unit: '',
        hint: 'Læg først ti år til 1241 og så ét til.',
        fact: 'Abel faldt i 1252 på et togt mod friserne. På blot elleve år havde først Erik, så Abel og nu Christoffer fået deres fars trone.',
      },
    ],
  },
  {
    id: 23,
    name: 'Christoffer 1.',
    years: '1252–1259',
    hook: 'Find ud af, hvem der kan nægte dig en kroning.',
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
        prompt:
          'Margrete er din dronning, Erik er jeres søn, og Jakob leder kirken. Fordel de tre roller ved hoffet.',
        pairs: [
          ['Margrete Sambiria', 'Dronning'],
          ['Erik Klipping', 'Tronarving'],
          ['Jakob Erlandsen', 'Ærkebiskop'],
        ],
        hint: 'Margrete er gift med kongen. Jakob er den eneste gejstlige af de tre.',
        fact: 'Jakob Erlandsen ville ikke krone den unge Erik. En kroning var en kirkelig handling, og en ærkebiskop kunne derfor spænde ben for kongens planer.',
      },
      {
        kind: 'puzzle',
        puzzleType: 'portrait',
        title: 'Et splittet eftermæle',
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
        prompt:
          'Stormændene venter i Nyborg. Besegl en håndfæstning, der blandt andet skal beskytte folk mod vilkårlige fængslinger.',
        mark: 'Godkend løftet',
        hint: 'Tryk, når mærket er inde i guldfeltet. Hvert træf bringer aftalen nærmere.',
        fact: 'Håndfæstningen fra 1282 er den ældste bevarede danske af sin slags. I den lovede kongen blandt andet at følge landets love.',
      },
      {
        kind: 'pick',
        title: 'Mysteriet i Finderup',
        prompt:
          'Ni mænd dømmes efter mordet. En dom fortæller, hvem retten gav skylden. Hvad kan du med sikkerhed føre ind i krøniken?',
        options: [
          'Erik døde i Finderup',
          'Ni mænd blev dømt',
          'Alle ni var i laden',
          'Vi kender hele mordplanen',
        ],
        correct: [0, 1],
        hint: 'Skeln mellem dødsstedet og dommen på den ene side og morderens identitet på den anden.',
        fact: 'I 1287 blev ni mænd dømt fredløse, blandt dem marsk Stig. Hvem der faktisk stod bag mordet på kongen, er aldrig blevet sikkert opklaret.',
      },
    ],
  },
  {
    id: 25,
    name: 'Erik Menved',
    years: '1286–1319',
    hook: 'Skil de to Eriker, og gør gælden op.',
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
      'Din bror Erik Menved har efterladt et dyrt regnskab. For at blive valgt må du love stormændene store begrænsninger i kongens magt.',
    legacy:
      'Et kongenavn gav ingen garanti for indtægter. Ved din død var næsten hele landet pantsat, og andre sad på indtægterne fra krongodset.',
    transition:
      'Vi går tilbage til hullet i din regeringstid. I 1326 tog en dreng fra Slesvig din plads, mens hans morbror trak i trådene.',
    relic: 'Pantebrevet',
    tasks: [
      {
        kind: 'budget',
        title: 'Den tomme kiste',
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
        fact: 'Christoffer blev afsat i 1326. Da han igen var konge i 1330, var han afhængig af de holstenske grever, som havde store dele af riget i pant.',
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
        prompt:
          'Grev Gerhard er din mors bror og regerer for dig. Find ham, den afsatte konge og din egen titel før kongevalget.',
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
        prompt:
          'Christoffer dør i 1332. Den næste konge vælges i 1340. Hvor mange år skal skriveren lade stå tomme i kongerækken?',
        min: 1,
        max: 21,
        step: 1,
        value: 8,
        unit: 'år',
        hint: 'Træk 1332 fra 1340.',
        fact: 'De otte år kaldes ofte den kongeløse tid. Magten lå blandt andet hos de holstenske grever. Folk betalte stadig afgifter, selv uden en konge.',
      },
    ],
  },
  {
    id: 28,
    name: 'Valdemar Atterdag',
    years: '1340–1375',
    hook: 'Sælg Estland, og saml det pantsatte rige.',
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
        prompt:
          'Husk rejsen fra salget af Estland over Skåne og Gotland til fredsslutningen med hansestæderne i Stralsund.',
        steps: ['Estland', 'Skåne', 'Gotland', 'Stralsund'],
        hint: 'Først Estland, så Skåne. Øen Gotland kommer før freden i Stralsund.',
        fact: 'Valdemar solgte de danske områder i Estland i 1346, vandt Skåne tilbage i 1360 og tog Gotland i 1361. Hans råd sluttede fred i Stralsund i 1370.',
      },
      {
        kind: 'sort',
        title: 'To Valdemarer i øst',
        prompt:
          'Skriveren har blandet to konger sammen. Sejr drog til Estland i 1219. Atterdag solgte besiddelserne godt 100 år senere.',
        bins: ['Valdemar Sejr', 'Valdemar Atterdag'],
        items: [
          ['Salget af Estland', 1],
          ['Sagnet om Dannebrog', 0],
          ['Jyske Lov i 1241', 0],
          ['Pesten omkring 1350', 1],
          ['Gotland i 1361', 1],
        ],
        hint: 'Sejr hører til i 1200-tallet. Atterdag regerede i 1300-tallet.',
        fact: 'Valdemar Sejr var søn af Valdemar den Store. Hans navnebror Atterdag solgte de danske områder i Estland til Den Tyske Orden.',
      },
    ],
  },
]
