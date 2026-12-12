export default [
  {
    id: 1,
    name: 'Gorm den Gamle',
    years: 'Død ca. 958',
    hook: 'Rejs en runesten til minde om Thyra.',
    intro:
      'Jelling i 900-tallet. Din dronning Thyra er død. Du vil have, at hendes navn skal kunne læses, længe efter at jeres hal er forsvundet.',
    legacy:
      'Der var konger i Danmark før Gorm. Men fra ham kan vi følge en næsten ubrudt række af navngivne regenter. Hvornår han selv blev konge, ved vi ikke.',
    transition:
      'Din søn Harald Blåtand tager over. Ved siden af din sten får han rejst en langt større sten. Nu handler budskabet om både familien og hele riget.',
    relic: 'Den lille Jellingsten',
    tasks: [
      {
        kind: 'cipher',
        title: 'Thyras sten',
        word: 'THYRA',
        prompt: 'Sæt din dronnings navn på stenen. Vælg bogstaverne i rækkefølge.',
        hint: 'Dronningen hed Thyra. Vi bruger nutidens bogstaver her.',
        fact: 'Gorm lod den lille Jellingsten rejse til minde om sin kone Thyra. På stenen kalder han hende Danmarks pryd. Den korte tekst er en af de få kilder til Gorm selv.',
      },
      {
        kind: 'runes',
        title: 'Et land i runer',
        steps: ['ᛏ', 'ᛅ', 'ᚾ', 'ᛘ', 'ᛅ', 'ᚱ', 'ᚴ'],
        prompt: 'Rist navnet Danmark. Find de syv runer nedenfor i den viste rækkefølge.',
        hint: 'Den samme rune kan bruges flere gange. Tryk på den, som lyser i rækken.',
        fact: 'På Gorms sten står navnet i en form, vi gengiver som tanmarkaʀ. Vikingernes runealfabet havde kun 16 tegn. Én rune kunne stå for flere lyde, fx både t og d.',
      },
    ],
  },
  {
    id: 2,
    name: 'Harald Blåtand',
    years: 'Ca. 958–987',
    hook: 'Byg en ringborg, og lad den store sten tale.',
    intro:
      'Du er Gorm og Thyras søn. I din tid bliver der bygget enorme ringborge i Danmark. De er anlagt med en præcision, der stadig kan ses fra luften.',
    legacy:
      'Mennesker i Norden kendte kristendommen længe før Harald. Da kongemagten støttede den nye tro, fik kirker og præster efterhånden en større plads i hverdagen.',
    transition:
      'Din søn Svend gør oprør. Du mister magten og dør omkring 986–987. Svend Tveskæg vender blikket mod det rige England.',
    relic: 'Et sølvkors',
    tasks: [
      {
        kind: 'fort',
        title: 'Ringborgens fire porte',
        prompt:
          'Drej de to inderste dele af borgen, så vejene mødes i et kors og fører lige ud til alle fire porte.',
        hint: 'Ret først den brede ring ind efter portene. Drej så midten, til vejene hænger sammen.',
        fact: 'På Trelleborg ved Slagelse krydser to veje hinanden midt i en cirkelrund vold. De fører til fire porte. Sådanne byggerier krævede både planlægning og mange hænder.',
      },
      {
        kind: 'pick',
        title: 'Haralds store ord',
        prompt:
          'Du vil fortælle om din magt og din tro. Hvilke to bedrifter tager du æren for på den store Jellingsten?',
        options: [
          'At have vundet hele Danmark og Norge',
          'At have gjort danerne kristne',
          'At have indført Grundloven',
          'At have erobret England',
        ],
        correct: [0, 1],
        hint: 'Se mod nord, og tænk på korset. England bliver din søns store projekt.',
        fact: 'Harald siger selv, at han vandt sig hele Danmark og Norge og gjorde danerne kristne. Stenen fortæller os, hvordan kongen ville huskes. Trosskiftet tog flere generationer.',
      },
    ],
  },
]
