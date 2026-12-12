import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import bonus from '../src/content/bonus.js'
import { rulers } from '../src/content/index.js'

const text = (s) => typeof s === 'string' && s.trim().length > 0
const positive = (n) => Number.isSafeInteger(n) && n > 0
const unique = (a) => new Set(a).size === a.length

function list(a, min, max) {
  assert(Array.isArray(a) && a.length >= min && a.length <= max, `Forventede ${min}–${max} elementer`)
}
function labels(a, min, max) {
  list(a, min, max)
  assert(a.every(text) && unique(a), 'Tomme eller gentagne valgmuligheder')
}
function rows(a, min, max) {
  list(a, min, max)
  for (const row of a) list(row, 2, 2)
  labels(
    a.map(([label]) => label),
    min,
    max
  )
}
function fields(obj, keys) {
  for (const key of keys) assert(text(obj[key]), `Mangler teksten i ${key}`)
}

const taskFields = ['kind', 'title', 'prompt', 'context', 'hint', 'fact']
function verifyTask(t) {
  fields(t, taskFields)
  switch (t.kind) {
    case 'cipher':
      assert(/^[A-ZÆØÅ]{4,10}$/.test(t.word) && new Set(t.word).size > 1)
      break
    case 'runes':
      list(t.steps, 3, 16)
      assert(t.steps.every((s) => /^\p{Script=Runic}$/u.test(s)))
      break
    case 'fort':
      break // Løsningen er fastlagt i selve ringborgspillet.
    case 'pick':
      labels(t.options, 3, 5)
      list(t.correct, 1, t.options.length - 1)
      assert(
        unique(t.correct) &&
          t.correct.every((i) => Number.isInteger(i) && i >= 0 && i < t.options.length)
      )
      break
    case 'budget': {
      rows(t.goods, 4, 6)
      assert(positive(t.target) && t.goods.every(([, n]) => positive(n)))
      // Hver vare kan højst bruges én gang.
      const sums = new Set([0])
      for (const [, n] of t.goods) {
        for (const s of [...sums]) sums.add(s + n)
      }
      assert(sums.has(t.target), 'Ingen kombination rammer beløbet')
      break
    }
    case 'seal':
      fields(t, ['mark'])
      assert(t.mark.length <= 16)
      break
    case 'puzzle':
      assert(['portrait', 'artifact'].includes(t.puzzleType))
      break
    case 'dial':
      assert(
        [t.min, t.max, t.value].every(Number.isSafeInteger) &&
          positive(t.step) &&
          typeof t.unit === 'string'
      )
      assert(
        t.min < t.max && t.min <= t.value && t.value <= t.max && (t.value - t.min) % t.step === 0,
        'Skyderen kan ikke ramme svaret'
      )
      break
    case 'pair':
      rows(t.pairs, 3, 4)
      labels(
        t.pairs.map(([, right]) => right),
        3,
        4
      )
      break
    case 'chain':
      labels(t.steps, 3, 5)
      break
    case 'sort':
      labels(t.bins, 2, 2)
      rows(t.items, 4, 6)
      assert(
        t.items.every(([, i]) => i === 0 || i === 1) && new Set(t.items.map(([, i]) => i)).size === 2
      )
      break
    case 'weigh': {
      labels([t.left, t.right], 2, 2)
      list(t.factor, 2, 2)
      assert(positive(t.total) && t.factor.every(positive))
      const [a, b] = t.factor
      assert((t.total * b) % (a + b) === 0, 'Vægten kan ikke gå op med hele lodder')
      break
    }
    case 'order':
      labels(t.items, 3, 5)
      break
    default:
      assert.fail(`Ukendt opgavetype ${t.kind}`)
  }
}

assert.equal(rulers.length, 54)
assert.equal(rulers[0].name, 'Gorm den Gamle')
assert.equal(rulers[1].name, 'Harald Blåtand')
assert.equal(rulers.at(-1).name, 'Frederik 10.')
assert(unique(rulers.map((r) => r.name)), 'En regent er gentaget')
assert(unique(rulers.map((r) => r.relic)), 'En skat er gentaget')

let lastYear = 0
const kinds = []
for (const [i, r] of rulers.entries()) {
  let context = `Regent ${i + 1} (${r.name})`
  try {
    assert.equal(r.id, i + 1)
    fields(r, ['name', 'years', 'era', 'hook', 'intro', 'legacy', 'transition', 'relic'])
    assert(positive(r.land) && r.land <= 8)
    // Samtidige regenter og gentagne regeringsperioder kræver kun orden efter første årstal.
    const year = Number(r.years.match(/\d{3,4}/)?.[0])
    assert(year >= lastYear && year <= 2024, 'Forkert rækkefølge af årstal')
    lastYear = year
    list(r.tasks, 2, 2)
    for (const t of r.tasks) {
      context = `${r.name} · ${t.title}`
      verifyTask(t)
      assert.notEqual(t.kind, kinds.at(-1), 'To opgaver af samme type i træk')
      kinds.push(t.kind)
    }
  } catch (error) {
    throw new Error(`${context} — ${error.message}`, { cause: error })
  }
}

for (const [id, task] of Object.entries(bonus)) {
  assert(
    rulers.some((r) => r.id === Number(id)),
    'Bonusspil uden regent'
  )
  fields(task, taskFields)
}
const images = rulers.flatMap(({ id }) => [String(id), 'r' + id])
for (let i = 1; i <= 8; i++) images.push('land' + i)
images.push('borg', 'gorm', 'phone1', 'phone2', 'phone3')
for (const name of images) {
  const file = `public/art/${name}.webp`
  const b = readFileSync(file)
  assert(
    b.length > 20 &&
      b.toString('ascii', 0, 4) === 'RIFF' &&
      b.toString('ascii', 8, 12) === 'WEBP' &&
      b.readUInt32LE(4) + 8 === b.length,
    `Ufuldstændig WebP-fil ${file}`
  )
}
console.log(
  `Tjekket ${rulers.length} regenter, ${kinds.length} opgaver, ${Object.keys(bonus).length} bonusspil, ${new Set(kinds).size} spiltyper og ${images.length} billeder.`
)
