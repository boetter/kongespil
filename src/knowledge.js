import words from './content/ordbog.js'

const lower = (s) => s.normalize('NFC').toLocaleLowerCase('da-DK')
const tokenized = (s) =>
  ' ' +
  lower(s)
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim() +
  ' '
const list = words
  .map(([word, meaning, variants]) => ({
    word,
    meaning,
    forms: [word, ...variants].map(lower),
  }))
  .sort((a, b) => a.word.localeCompare(b.word, 'da-DK'))

// Match whole words in the current text, including inflections such as "tinget".
// Avoid treating every occurrence of "lod" (the verb) as a unit of weight.
export function nearbyTerms(text) {
  const passage = tokenized(text)
  return list.filter(({ forms }) => forms.some((form) => passage.includes(tokenized(form))))
}
export function lookup(query) {
  const q = lower(query.trim())
  if (!q) return list
  const rank = ({ forms, meaning }) =>
    forms.includes(q)
      ? 0
      : forms.some((f) => f.startsWith(q))
        ? 1
        : forms.some((f) => f.includes(q))
          ? 2
          : lower(meaning).includes(q)
            ? 3
            : 4
  return list.filter((entry) => rank(entry) < 4).sort((a, b) => rank(a) - rank(b))
}

export const instructions = {
  cipher:
    'Tryk på bogstaverne for at danne ordet. Tryk på et udfyldt felt for at fjerne bogstavet. Vælg Svar, når alle felter er fyldt.',
  runes:
    'Find tegnet i den orange ramme i rækken øverst. Tryk på den samme rune blandt de seks knapper. Du kan bruge den samme knap flere gange.',
  fort: 'Tryk på Ring eller Midte for at dreje én del ad gangen. Den yderste kant med portene står fast.',
  order:
    'Tryk på det, der kommer først, og fortsæt, til alt har fået et nummer. Tryk på et nummereret svar igen for at fjerne det.',
  pair: 'Vælg en brik i hver side, der passer sammen. Rigtige par bliver stående i grønt. Du kan starte i begge sider.',
  pick: 'Vælg det antal svar, der står over mulighederne. Du kan ændre dine valg, indtil du trykker Svar.',
  sort: 'Placér kortet i én af to bunker. Tryk på en bunke, eller stryg kortet mod den. Du ser ét kort ad gangen.',
  dial: 'Træk i skyderen eller brug minus og plus til at justere tallet. Tjek derefter dit svar.',
  budget:
    'Tryk på de poster, du vil bruge. Tryk igen for at fjerne en post. Du kan bruge hver post én gang. Summen skal ramme målet præcist.',
  chain:
    'Vælg Vis rækken, og læg mærke til, hvad der lyser op. Gentag rækken ved at trykke i samme orden. Du kan se rækken igen uden at miste point.',
  seal: 'Ram det orange felt tre gange. I Roligt spil kan du flytte mærket med skyderen i dit eget tempo.',
  puzzle:
    'Tryk på to brikker for at bytte dem. Vis forlæg viser det færdige billede. Dine brikker ligger stadig, hvor du lagde dem, når du går tilbage.',
  weigh:
    'Brug skyderen eller knapperne til at fordele lasten. Gang antallet på hver side med vægten pr. styk. De to resultater skal være ens.',
}
export const extraInstructions = {
  8: 'Et tryk tænder de slukkede klokker og slukker de tændte i et lille kryds. Et ekstra tryk på den samme klokke ophæver ændringen.',
  18: 'Brug pilene i hver side af muren. Nederst er stenene låst fast. Når de røde mærker er væk, kan du kontrollere muren.',
  30: 'Et tryk på en brik drejer den en kvart omgang. Begynd ved kronen, og følg en forbindelse til hvert af de tre riger.',
  39: 'Vælg et eller to bude på den side, hvor lygten er. Bekræft turen, og lad nogen tage lygten med tilbage, hvis der er flere tilbage i byen.',
  48: 'Prøv dig frem. Når du ændrer ét af de tre valg, viser de to rækker ovenover, hvor mange der vil stemme ja i hver forsamling.',
}
