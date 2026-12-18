export default [
  {
    id: 3,
    name: 'Svend Tveskæg',
    years: 'Ca. 987–1014',
    hook: 'Vej sølvet fra England, og sæt dit navn på mønten.',
    intro:
      'Du har gjort oprør mod din far, Harald Blåtand. Som konge vender du blikket mod England, hvor en konge undertiden kan købe sig til fred.',
    legacy:
      'I 1013 anerkender englænderne Svend som konge. Der går kun få uger fra den engelske kong Æthelreds flugt til Svends død i februar 1014.',
    transition:
      'Hjemme i Danmark overtager din søn Harald tronen. I England peger flåden på hans bror Knud, men englænderne kalder Æthelred hjem.',
    relic: 'Svends sølvpenning',
    tasks: [
      {
        kind: 'budget',
        title: 'Fred for sølv',
        context:
          'Et lod er et gammelt vægtmål. En armring kunne være en opsparing, som ejeren brækkede lidt af, når han skulle betale. Stumper af ringe og andre sølvting kaldes brudsølv.',
        prompt:
          'På spillets vægt skal du afmåle præcis 28 lod sølv til en fredsaftale. Hvad lægger du i vægtskålen?',
        target: 28,
        goods: [
          ['Armring', 13],
          ['Sølvtråd', 5],
          ['Spænde', 9],
          ['Mønter', 16],
          ['Brudsølv', 6],
        ],
        hint: 'Tag armringen og spændet. Nu mangler du kun 6 lod.',
        fact: 'Englænderne betalte store summer til vikingehære for at få fred. Sølv kunne skifte hænder efter vægt, selv når det var hugget i småstykker.',
      },
      {
        kind: 'seal',
        title: 'Kongens eget præg',
        context:
          'En penning var en lille mønt. Møntmesteren lagde en tynd skive sølv mellem to stempler. Et slag med hammeren pressede et billede og bogstaver ind i metallet.',
        prompt: 'Møntmesteren har skåret dit navn i stemplet. Giv tre sølvpenninge et tydeligt præg.',
        mark: 'Præg mønt',
        hint: 'Vent ved kanten af det orange felt. Slå til, når mærket er inde i feltet.',
        fact: 'På en sjælden mønt fra Svends tid kan man læse både hans navn og hans titel som danernes konge. Mønten ligner en engelsk penning.',
      },
    ],
  },
  {
    id: 4,
    name: 'Harald 2.',
    years: '1014–ca. 1018',
    hook: 'Find sporene efter kongen i sin brors skygge.',
    intro:
      'Du er Harald Svensen, søn af Svend Tveskæg. Du sidder på den danske trone, mens din bror Knud forsøger at vinde England tilbage.',
    legacy:
      'Vi ved usædvanligt lidt om Haralds få år på tronen. De engelske krøniker fortæller langt mere om hans bror Knuds vej til magten.',
    transition:
      'Da du dør omkring 1018, overtager Knud også Danmark. Din bror skal nu regere på begge sider af Nordsøen.',
    relic: 'Krønikens løse blad',
    tasks: [
      {
        kind: 'pick',
        title: 'Hvem er hvem?',
        context:
          'To i familien hedder Harald. Harald Blåtand var far til Svend Tveskæg. Da Svend døde i 1014, blev du hans efterfølger i Danmark. Din bror Knud vandt England, mens du endnu levede.',
        prompt:
          'En skriver har blandet brødrenes bedrifter sammen. Knud blev engelsk konge i 1016. Hvilke to linjer hører til din historie?',
        options: [
          'Jeg fulgte min far på den danske trone',
          'Jeg blev konge i England i 1016',
          'Min bror regerede i England, mens jeg regerede i Danmark',
          'Jeg var far til Svend Tveskæg',
        ],
        correct: [0, 2],
        hint: 'Du er Svends søn Harald. Det er Knud, der vinder England.',
        fact: 'I et par år sad to sønner af Svend Tveskæg på hver sin trone. Harald 2. delte navn med sin farfar Harald Blåtand.',
      },
      {
        kind: 'puzzle',
        title: 'Et ansigt uden vidner',
        context:
          'En krønike fortæller om begivenheder i tidsorden. En skriver kunne bruge mange sider på et slag og kun en enkelt linje på en konge. Hårfarve og næseform kan være gået tabt for altid.',
        prompt:
          'Saml spillets bud på dit portræt. Selv med alle brikkerne på plads er der noget, vi aldrig får at vide.',
        puzzleType: 'portrait',
        hint: 'Brug forhåndsvisningen. Begynd med øjnene, og følg ansigtets kontur.',
        fact: 'Vi har intet sikkert portræt af Harald 2. En kunstner kan hente tøj og smykker fra fund, men må gætte på hans ansigt.',
      },
    ],
  },
  {
    id: 5,
    name: 'Knud den Store',
    years: 'Ca. 1018–1035',
    hook: 'Bind tre kongeriger sammen over Nordsøen.',
    intro:
      'Som engelsk konge overtager du også Danmark efter din bror Harald. Mellem dine riger går den travleste vej over vandet.',
    legacy:
      'Knud giftede sig med Emma af Normandiet, enken efter den engelske kong Æthelred. Deres søn Hardeknud fik dermed tætte bånd til begge kongehuse.',
    transition:
      'Da du dør i 1035, tager din søn Hardeknud over i Danmark. Hans halvbror Harald Harefod får snart magten i England.',
    relic: 'Brevet fra Rom',
    tasks: [
      {
        kind: 'dial',
        title: 'Den tredje krone',
        context:
          'Du har allerede haft den engelske krone siden 1016 og den danske siden omkring 1018. Da paven i Rom kroner Konrad til kejser, mangler du stadig den norske krone.',
        prompt:
          'I 1027 er du i Rom til en kejserkroning. Året efter tager du magten i Norge. Find dit første år med alle tre riger.',
        min: 1014,
        max: 1035,
        step: 1,
        value: 1028,
        unit: '',
        hint: 'Læg ét år til rejsen i 1027.',
        fact: 'I 1028 blev Knud også norsk konge. Hans tre riger kaldes samlet Nordsøriget. Hvert rige havde sine egne love og magtfulde familier.',
      },
      {
        kind: 'pair',
        title: 'Bud over havet',
        context:
          'I England kan et skib følge Themsen ind til London. I Danmark når man Roskilde ad en fjord på Sjælland. Længst mod nord ligger Nidaros ved en norsk fjord.',
        prompt:
          'Tre sendebud venter ved kajen. Find det rige, hver by hører til. Nidaros er det gamle navn for Trondheim.',
        pairs: [
          ['London', 'England'],
          ['Nidaros', 'Norge'],
          ['Roskilde', 'Danmark'],
        ],
        hint: 'Trondheim ligger i Norge. Roskilde ligger på Sjælland.',
        fact: 'Fra Rom sendte Knud et brev til folk i England. Han fortalte blandt andet, at han havde forhandlet bedre vilkår for rejsende.',
      },
    ],
  },
  {
    id: 6,
    name: 'Hardeknud',
    years: '1035–1042',
    hook: 'Følg kronen, når brødrene deler arven.',
    intro:
      'Din far Knud den Store er død. Du er konge i Danmark, men må vente på den engelske trone, mens din halvbror Harald Harefod har magten.',
    legacy:
      'Hardeknud døde pludseligt ved et bryllup i England i 1042. Ifølge en engelsk krønike faldt han om, mens han stod med et drikkebæger.',
    transition:
      'Du efterlader ingen børn. I England bliver din halvbror Edvard konge. I Danmark går kronen til den norske konge Magnus.',
    relic: 'Bryllupsbægeret',
    tasks: [
      {
        kind: 'chain',
        title: 'Den engelske trone',
        context:
          'Knud den Store døde i 1035. Harald Harefod fik magten i England, mens Hardeknud blev i Danmark. Da Harald døde, kom Hardeknud over havet. Edvard fulgte ham på tronen.',
        prompt:
          'Husk den engelske kongerække. Først din far, så din halvbror, så dig selv og til sidst din mors søn Edvard.',
        steps: ['Knud den Store', 'Harald Harefod', 'Hardeknud', 'Edvard'],
        hint: 'Husk de to Knuder med Harald imellem. Edvard kommer sidst.',
        fact: 'I 1040 døde Harald Harefod. Først da kunne Hardeknud forene England og Danmark igen. Det holdt i bare to år.',
      },
      {
        kind: 'sort',
        title: 'To grene af familien',
        context:
          'Du er barn af Knud den Store og Emma. Med Ælfgifu havde Knud også sønnen Harald Harefod. Emma havde været gift med kong Æthelred, og de to fik Edvard.',
        prompt:
          'Sorter de fire sedler om dine halvbrødre efter den forælder, du har til fælles med hver af dem.',
        bins: ['Samme far', 'Samme mor'],
        items: [
          ['Harald Harefod', 0],
          ['Edvard', 1],
          ['Søn af Emma og Æthelred', 1],
          ['Søn af Knud og Ælfgifu', 0],
        ],
        hint: 'Din far var Knud, og din mor var Emma. Harald og Edvard var begge dine halvbrødre.',
        fact: 'Hardeknud og Edvard havde samme mor. Med Edvard, senere kaldt Bekenderen, vendte den gamle engelske kongeslægt tilbage.',
      },
    ],
  },
  {
    id: 7,
    name: 'Magnus den Gode',
    years: '1042–1047',
    hook: 'Hold to nordiske kroner i ligevægt.',
    intro:
      'Du er allerede konge i Norge. Ifølge sagaerne har du og Hardeknud aftalt at arve hinanden, hvis en af jer dør barnløs. Nu gælder det Danmark.',
    legacy:
      'Magnus var søn af den norske helgenkonge Olav. Hans danske rival Svend havde til gengæld en stærk forbindelse til den danske kongeslægt gennem sin mor.',
    transition:
      'Da du dør i 1047, går rigerne hver til sit. Din farbror Harald Hårderåde fortsætter som konge i Norge, og Svend Estridsen får magten i Danmark.',
    relic: 'Sagaens pergament',
    tasks: [
      {
        kind: 'weigh',
        title: 'To hoffer kalder',
        context:
          'Hoffet var de mennesker, der fulgte kongen på hans rejser. På et ting mødtes folk for at afgøre sager. I spillets rejseplan kan du nå to danske besøg på samme tid som ét norsk.',
        prompt:
          'I spillet tager en norsk rejse dobbelt så lang tid som en dansk. Fordel ni rejser, så du bruger lige lang tid i de to riger.',
        left: 'Norge',
        right: 'Danmark',
        factor: [2, 1],
        total: 9,
        hint: 'For hver norsk rejse skal du på to danske. Prøv tre til Norge.',
        fact: 'En konge rejste mellem gårde og ting for at møde sine folk. Da Magnus blev konge i Danmark i 1042, havde han allerede regeret i Norge siden 1035.',
      },
      {
        kind: 'pick',
        title: 'Spor i sagaen',
        context:
          'En saga er en nordisk fortælling om fortiden. Den kunne gå fra mund til mund, før nogen skrev den på pergament af dyrehud. En samtale i sagaen kan være forfatterens bud på, hvad der blev sagt.',
        prompt:
          'En saga nedskrevet længe efter din død fortæller om din aftale med Hardeknud. Hvilken linje kan stå på museets skilt?',
        options: [
          'Vi kender hvert ord, de to konger sagde',
          'Senere fortællinger forklarer tronskiftet med en aftale',
          'Kongerne skrev selv sagaen',
        ],
        correct: [1],
        hint: 'Skeln mellem, hvad sagaen fortæller, og hvad et øjenvidne kunne have hørt.',
        fact: 'Magnus overtog faktisk Danmark. Hvordan de to konger talte om arven, er langt mere usikkert. Sagaer kunne også forklare og forsvare magt.',
      },
    ],
  },
  {
    id: 8,
    name: 'Svend Estridsen',
    years: '1047–1076',
    hook: 'Find din mors navn, og tegn kirkens nye Danmark.',
    intro:
      'Du har kæmpet om Danmark med Magnus. Da han dør, får du kronen. Dit stærkeste slægtsbånd til de gamle danske konger går gennem din mor.',
    legacy:
      'Svend fortalte om Norden til historieskriveren Adam af Bremen. Adam gengav også nyt om et land langt mod vest, Vinland, flere hundrede år før Columbus.',
    transition:
      'Din søn Harald følger dig som den første af fem brødre på tronen. Dit dødsår er omdiskuteret. Her følger vi 1076, men 1074 ses også.',
    relic: 'Biskoppens stav',
    tasks: [
      {
        kind: 'cipher',
        title: 'Navnet i arven',
        context:
          'Endelsen »sen« betyder søn. En mand med navnet Knudsen kunne altså være søn af Knud. Hos Svend står der et kvindenavn foran »sen«, for hans mor havde kongeligt blod i årerne.',
        prompt:
          'Din mor var søster til Knud den Store. Find hendes fornavn gemt i dit eget tilnavn, Estridsen.',
        word: 'ESTRID',
        hint: 'Fjern endelsen »sen« fra Estridsen.',
        fact: 'Svends forældre var Estrid og høvdingen Ulf. Tilnavnet Estridsen fremhæver hans kongelige slægt på mors side. Hans morfar var Svend Tveskæg.',
      },
      {
        kind: 'pair',
        title: 'Bisper på vej',
        context:
          'En biskop leder kirken i et område, et bispedømme. På rejsen fra vest mod øst besøger du Viborg i Jylland, Odense på Fyn, Roskilde på Sjælland og til sidst Lund i Skåne.',
        prompt:
          'Nye bisper skal finde vej. Send dem til den rigtige landsdel. Lund lå dengang i det danske rige øst for Øresund.',
        pairs: [
          ['Roskilde', 'Sjælland'],
          ['Odense', 'Fyn'],
          ['Viborg', 'Jylland'],
          ['Lund', 'Skåne'],
        ],
        hint: 'Lund ligger i Skåne, og Viborg ligger i Jylland.',
        fact: 'Omkring 1060 fik Danmark en ny inddeling i bispedømmer. Kirken fik faste knudepunkter, hvorfra biskopper kunne føre tilsyn med præsterne.',
      },
    ],
  },
  {
    id: 9,
    name: 'Harald Hén',
    years: '1076–1080',
    hook: 'Præg en mønt, og vej dit eftermæle.',
    intro:
      'Du vinder kongevalget efter din far Svend Estridsen. Din bror Knud må vente. Hvordan vil folk huske dig, når din bror en dag bliver hyldet som helgen?',
    legacy:
      'Tilnavnet Hén betyder en slibesten. Senere forfattere har tegnet et billede af en blød konge, men den slags domme siger også noget om forfatterne.',
    transition:
      'Du dør efter få år. Din bror Knud får nu den krone, som han måtte se dig vinde ved valget efter jeres far.',
    relic: 'Slibestenen',
    tasks: [
      {
        kind: 'seal',
        title: 'Sølv med afsender',
        context:
          'En møntmester stod for at lave penge på kongens vegne. Selv en lille sølvmønt, en penning, kunne nå ud til folk, der aldrig kom i nærheden af kongen selv.',
        prompt:
          'Der er ny konge i landet. Lad møntmesteren sætte dit navn på tre penninge, som folk kan bruge på markedet.',
        mark: 'Slå penning',
        hint: 'Lad mærket svinge tilbage, hvis du misser det orange felt.',
        fact: 'Mønter fra Haralds korte regeringstid har overlevet til i dag. På nogle kan man tyde både kongens og møntmesterens navn.',
      },
      {
        kind: 'sort',
        title: 'Spor efter en konge',
        context:
          'Harald regerede fra 1076 til 1080. I de år fik han brev fra paven og lod slå mønt. Ælnoth skrev i begyndelsen af 1100-tallet. Skolebogen er fra en tid med tog og telefoner.',
        prompt:
          'Sorter museets spor efter alder. Hvilke stammer fra dine egne år som konge, og hvilke kom først til efter din død?',
        bins: ['Fra din tid', 'Skrevet senere'],
        items: [
          ['Mønt slået i dit navn', 0],
          ['Ælnoths fortælling', 1],
          ['Brev fra paven til dig', 0],
          ['En skolebog fra 1900', 1],
        ],
        hint: 'Din mønt og pavens brev til dig blev til, mens du levede.',
        fact: 'Pave Gregor 7. skrev til Harald. Munken Ælnoth ville senere hylde Haralds bror Knud som helgen. De to forfattere havde vidt forskellige grunde til at skrive.',
      },
    ],
  },
  {
    id: 10,
    name: 'Knud den Hellige',
    years: '1080–1086',
    hook: 'Giv jord til Lund, og følg vejen til helgenkåringen.',
    intro:
      'Efter din bror Haralds død får du kongemagten. Du vil styrke kirken, men langt fra alle er glade for de krav, du stiller til befolkningen.',
    legacy:
      'I 1086 blev Knud dræbt i Sankt Albani Kirke i Odense under et oprør. Hans knogler ligger i dag i et skrin under koret i Odense Domkirke.',
    transition:
      'Din bror Oluf bliver den tredje af Svend Estridsens sønner på tronen. Da høsten svigter, spørger folk, om din død har bragt ulykke over landet.',
    relic: 'Gavebrevet til Lund',
    tasks: [
      {
        kind: 'budget',
        title: 'En gave til Lund',
        context:
          'I et gavebrev stod der, hvem der skulle have hvad. En konge kunne give kirken retten til det korn, bønderne betalte for at dyrke jorden. Gårdenes navne og afgifter er opdigtet til spillet.',
        prompt:
          'Din skriver fører jord ind i et gavebrev. Vælg i spillets regnskab gårde, der tilsammen giver kirken 20 mål korn om året.',
        target: 20,
        goods: [
          ['Enggården', 8],
          ['Skovgården', 4],
          ['Møllegården', 11],
          ['Bakkegården', 7],
          ['Strandgården', 5],
        ],
        hint: 'Begynd med Enggården og Bakkegården. Find så de sidste fem mål.',
        fact: 'Knuds gavebrev fra 1085 kendes fra en senere afskrift. Jord og indtægter skulle blandt andet forsørge præsterne ved domkirken i Lund.',
      },
      {
        kind: 'order',
        title: 'Fra konge til helgen',
        context:
          'Knud fik kronen i 1080 og gav jord til kirken i Lund i 1085. I 1086 kostede et oprør i Odense ham livet. Siden arbejdede hans bror Erik for at få kirken til at anerkende ham som en hellig mand.',
        prompt:
          'Hvordan blev en konge, der døde under et oprør, til en helgen? Læg de fire begivenheder i tidsorden.',
        items: ['Knud bliver konge', 'Gavebrev til Lund', 'Drab i Odense', 'Knud kåres til helgen'],
        hint: 'Begynd ved tronen, fortsæt til Lund og Odense, og slut med helgenkåringen.',
        fact: 'Omkring år 1100 anerkendte paven Knud som helgen. Hans grav blev et mål for pilgrimme, og kongeslægten fik sin egen helgen.',
      },
    ],
  },
  {
    id: 11,
    name: 'Oluf Hunger',
    years: '1086–1095',
    hook: 'Del det sidste korn, når høsten slår fejl.',
    intro:
      'Din bror Knud er dræbt, og du bliver konge. Nu følger år med sult. På gårdene står folk med et svært valg mellem mad i dag og såsæd til næste år.',
    legacy:
      'Sulten gav Oluf tilnavnet Hunger. I fortællingerne om den dræbte Knud blev de dårlige år brugt som tegn på, at han måtte være en hellig mand.',
    transition:
      'Da du dør i 1095, går kronen videre til endnu en bror. Erik Ejegod kommer til at arbejde for, at Knud bliver anerkendt som helgen.',
    relic: 'Posen med såsæd',
    tasks: [
      {
        kind: 'weigh',
        title: 'Brød og såsæd',
        context:
          'Såsæd er den del af høsten, bonden gemmer til at så på marken. Her kommer madkornet i store sække og såsæden i små. Hver gang én stor sæk fyldes, skal to små sættes til side.',
        prompt:
          'I spillets landsby rummer en stor sæk dobbelt så meget som en lille. Fordel 12 sække, så der er lige meget korn til mad og såning.',
        left: 'Mad · stor',
        right: 'Såsæd · lille',
        factor: [2, 1],
        total: 12,
        hint: 'Brug fire store sække til mad. Hvor mange små skal der så til?',
        fact: 'Hvis en familie spiste sin såsæd for at overleve vinteren, manglede den korn til forårets marker. Én dårlig høst kunne sætte spor i flere år.',
      },
      {
        kind: 'sort',
        title: 'Hvem får skylden?',
        context:
          'Et aks er toppen af kornplanten, hvor kernerne sidder. En bonde kan se på aksene og tælle sækkene på loftet. Om Gud er vred, eller kongen bringer ulykke, er et spørgsmål om tro.',
        prompt:
          'Nogle mente, at sulten var Guds straf. Skil de tegn, man kan se i en landsby, fra folks forklaringer på dem.',
        bins: ['Kan ses', 'Fortolkning'],
        items: [
          ['Tomme kornlagre', 0],
          ['Gud straffer os', 1],
          ['Visne aks på marken', 0],
          ['Kongen bringer uheld', 1],
        ],
        hint: 'Et tomt lager kan du gå ind i. En påstand om Guds vilje er en fortolkning.',
        fact: 'I middelalderen kunne kongen få både æren for gode år og skylden for dårlige. Historier om sult fortæller også om tidens tro på kongens ansvar.',
      },
    ],
  },
  {
    id: 12,
    name: 'Erik Ejegod',
    years: '1095–1103',
    hook: 'Find kirkens nye centrum, og drag på pilgrimsfærd.',
    intro:
      'Du følger din bror Oluf på tronen. Hvorfor skal Nordens bisper rette sig efter en ærkebiskop langt mod syd? Du går til paven med sagen.',
    legacy:
      'Erik og dronning Bodil drog på pilgrimsrejse mod Jerusalem. Erik døde i 1103 på Cypern. Bodil nåede videre til Det Hellige Land.',
    transition:
      'Din søn Harald Kesja har været med til at styre riget, mens du var borte. I 1104 vælger stormændene i stedet din bror Niels til konge.',
    relic: 'Pilgrimmens stav',
    tasks: [
      {
        kind: 'cipher',
        title: 'Et nyt ærkesæde',
        context:
          'En ærkebiskop leder flere biskopper. Byen, hvor han har sin domkirke, kaldes et ærkesæde. Nu får Norden sit eget i Lund, som ligger i det dengang danske Skåne.',
        prompt:
          'Find byen i Skåne, hvor din bror Knud gav jord til domkirken. Byens navn er også et dansk ord for en lille skov.',
        word: 'LUND',
        hint: 'Navnet begynder med L og slutter med D.',
        fact: 'Omkring 1104 blev Lund sæde for Nordens første ærkebiskop. Dermed slap de nordiske bisper for at høre under ærkebiskoppen i Hamborg-Bremen.',
      },
      {
        kind: 'chain',
        title: 'Bodils lange rejse',
        context:
          'Kristne pilgrimme drog til Jerusalem, hvor Jesus ifølge Bibelen blev korsfæstet. Fra Danmark rejste Erik og Bodil til Konstantinopel, kejserens by. På øen Cypern døde Erik, og Bodil måtte videre uden ham.',
        prompt:
          'Følg dronning Bodils vej fra Danmark gennem kejserbyen Konstantinopel og via Cypern mod Jerusalem. Husk rejsemålene.',
        steps: ['Danmark', 'Konstantinopel', 'Cypern', 'Jerusalem'],
        hint: 'Konstantinopel kommer før Cypern. Bodil fortsætter derfra til Jerusalem.',
        fact: 'Konstantinopel hedder i dag Istanbul. På Eriks og Bodils tid var byen hovedstad i det østromerske rige.',
      },
    ],
  },
  {
    id: 13,
    name: 'Niels',
    years: '1104–1134',
    hook: 'Red trådene ud i en strid mellem fætre.',
    intro:
      'Som den femte af Svend Estridsens sønner bliver du valgt til konge. Efter mange år på tronen vokser striden om, hvem der en dag skal følge dig.',
    legacy:
      'Niels var gift med Margrete Fredkulla, en svensk kongedatter og enke efter en norsk konge. Hun knyttede de nordiske kongehuse tættere sammen.',
    transition:
      'Din søn Magnus falder ved Fodevig i 1134. Kort efter bliver du dræbt i Slesvig. Knud Lavards halvbror Erik Emune overtager magten.',
    relic: 'Margretes slægtstavle',
    tasks: [
      {
        kind: 'puzzle',
        title: 'Den femte bror',
        context:
          'Folk kunne vælge en voksen bror til den afdøde konge, selv om kongen efterlod sig børn. Da Erik Ejegod døde, gik tronen til hans bror Niels, mens sønnerne måtte vente.',
        prompt:
          'Saml dit portræt som den sidste af fem brødre på tronen. Tilsammen kommer I til at regere i næsten 60 år.',
        puzzleType: 'portrait',
        hint: 'Sammenlign med forhåndsvisningen. Kig efter de brikker, der mødes ved næsen.',
        fact: 'Harald, Knud, Oluf, Erik og Niels var alle sønner af Svend Estridsen. Ingen af de fem blev afløst direkte af sin egen søn.',
      },
      {
        kind: 'pair',
        title: 'Fætrenes strid',
        context:
          'Svend Estridsen var far til både dig og Erik Ejegod. Du fik Magnus, og Erik fik Knud Lavard. Din brors søn er din nevø. De to drenge havde samme farfar og var derfor fætre.',
        prompt:
          'To fætre kan begge gøre krav på tronen efter dig. Genskab slægtstavlen, som den ser ud fra din plads på tronen.',
        pairs: [
          ['Magnus', 'Min søn'],
          ['Knud Lavard', 'Min nevø'],
          ['Erik Ejegod', 'Min bror'],
          ['Svend Estridsen', 'Min far'],
        ],
        hint: 'Erik er din bror. Hans søn er din nevø. Svend er jeres far.',
        fact: 'Knud Lavard blev dræbt i Haraldsted Skov i 1131. Kongesønnen Magnus havde fjernet en rival, men drabet udløste en borgerkrig.',
      },
    ],
  },
  {
    id: 14,
    name: 'Erik Emune',
    years: '1134–1137',
    hook: 'Følg sporene fra Haraldsted til tinget.',
    intro:
      'Efter drabet på din halvbror Knud Lavard gør du oprør mod din farbror Niels. Sejren ved Fodevig i Skåne baner vej til tronen.',
    legacy:
      'Tilnavnet Emune betyder omtrent den mindeværdige. Erik forsøgte at sikre sig magten ved at rydde rivaler af vejen, også i sin egen familie.',
    transition:
      'Du bliver dræbt på et ting i 1137. Din søsters søn Erik Lam overtager tronen. Endnu en gang finder stormændene en konge i en sidegren af slægten.',
    relic: 'Tingets budstikke',
    tasks: [
      {
        kind: 'order',
        title: 'Et rige i oprør',
        context:
          'I 1131 blev Knud Lavard dræbt i Haraldsted Skov på Sjælland. Hans halvbror Erik rejste sig mod kong Niels. Tre år senere vandt Erik ved Fodevig i Skåne. Niels flygtede og døde kort efter.',
        prompt:
          'Sæt begivenhederne i rækkefølge. Et drab sætter oprøret i gang. Først efter sejren ved Fodevig får du magten i hele riget.',
        items: [
          'Knud Lavard dræbes',
          'Erik gør oprør',
          'Erik sejrer ved Fodevig',
          'Erik får hele riget',
        ],
        hint: 'Begynd i Haraldsted Skov med Knuds død. Oprøret kommer før sejren.',
        fact: 'Både Niels og Erik havde tilhængere, der anerkendte dem som konger. Et kongevalg i én landsdel gav ingen sikkerhed for støtte i resten af riget.',
      },
      {
        kind: 'cipher',
        title: 'Mødested under åben himmel',
        context:
          'For at indkalde til et landsting kunne man sende en budstikke fra gård til gård. Den lille træstav bar besked om mødet. Det sidste led i ordet landsting betyder forsamling.',
        prompt:
          'Her mødes frie mænd om retssager og kongevalg. Find det gamle ord på fire bogstaver, der også indgår i navnet Folketinget.',
        word: 'TING',
        hint: 'Tag de fire bogstaver mellem »Folke« og »et« i Folketinget.',
        fact: 'På tinget skulle kongen møde folk ansigt til ansigt. Netop ved en sådan forsamling blev Erik dræbt i 1137.',
      },
    ],
  },
  {
    id: 15,
    name: 'Erik Lam',
    years: '1137–1146',
    hook: 'Læg kronen fra dig, og ring til bøn i Odense.',
    intro:
      'Din morbror Erik Emune er død. Du vælges til konge, men efter ni år vælger du selv en helt anden hverdag bag klostrets mure.',
    legacy:
      'Erik døde samme år, som han trådte tilbage. Der skulle gå næsten 900 år, før en dansk regent igen frivilligt gav tronen videre. Det skete i 2024.',
    transition:
      'Efter din afgang i 1146 vælger sjællænderne Svend Grathe og jyderne Knud Magnussen. Nu følger du først Svend og så Knud i de samme år.',
    relic: 'Klosterklokken',
    tasks: [
      {
        kind: 'seal',
        title: 'Klokken i Odense',
        context:
          'Munkene i Odense fulgte Benedikts klosterregel. De kaldte hinanden brødre, og når klokken lød, skulle selv en tidligere konge afbryde sit arbejde og møde til fælles bøn.',
        prompt:
          'Du er trådt ind i Sankt Knuds Kloster. Ring tre klare slag, så brødrene ved, at det er tid til bøn.',
        mark: 'Ring til bøn',
        hint: 'Rytmen hjælper. Ram det orange felt, hver gang mærket passerer.',
        fact: 'I 1146 gav Erik afkald på kongemagten og blev munk i Odense. I klostret delte faste bedetider dagen og natten op.',
      },
      {
        kind: 'pick',
        title: 'To bud ved porten',
        context:
          'På et landsting kunne én landsdel hylde en ny konge uden at vente på de andre. I 1146 holdt sjællænderne på Erik Emunes søn Svend. I Jylland foretrak man kong Niels’ barnebarn Knud.',
        prompt:
          'Et bud fra Sjælland hylder Svend, et andet fra Jylland hylder Knud. Hvad kan du med sikkerhed skrive i klostrets årbog om kongevalget?',
        options: [
          'Hele riget har valgt Svend',
          'De to landsdele støtter hver sin konge',
          'Den ældste kongesøn arver altid tronen',
        ],
        correct: [1],
        hint: 'Begge bud kan tale sandt. Landsdelene kunne vælge forskellige konger.',
        fact: 'Danmark var et valgkongedømme. Slægt betød meget, men uden opbakning på tingene var det svært at blive konge over hele landet.',
      },
    ],
  },
]
