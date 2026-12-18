import test from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { rulers } from '../src/content/index.js'
import bonusGames from '../src/content/bonus.js'
import words from '../src/content/ordbog.js'
import { instructions, extraInstructions, lookup, nearbyTerms } from '../src/knowledge.js'
import { calculate, makeRun } from '../src/progress.js'

const tasks = rulers.flatMap((r) => {
  const games = r.tasks.map((task, step) => ({ r, task, step }))
  if (bonusGames[r.id]) games.push({ r, task: bonusGames[r.id], step: 0 })
  return games
})
const normalize = (s) =>
  s
    .normalize('NFC')
    .toLocaleLowerCase('da-DK')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
const names = (entries) => entries.map(({ word }) => word)

test('113 forskellige baggrundstekster supplerer spørgsmål, spor og forklaringer', () => {
  assert.equal(tasks.length, 113)
  assert.equal(tasks.filter(({ task }) => task.kind === 'bonus').length, 5)
  const seen = new Map()
  for (const { r, task } of tasks) {
    const label = r.name + ' · ' + task.title
    assert.equal(typeof task.context, 'string', label)
    const text = normalize(task.context)
    assert.ok(text.split(' ').length >= 12, 'For lidt baggrund til ' + label)
    assert.doesNotMatch(text, /\b(?:todo|placeholder|lorem ipsum)\b/, label)
    for (const field of ['prompt', 'hint', 'fact']) {
      assert.notEqual(text, normalize(task[field]), label + ' gentager ' + field)
    }
    assert.ok(!seen.has(text), label + ' gentager baggrunden fra ' + seen.get(text))
    seen.set(text, label)
  }
})

test('alle almindelige spiltyper og bonusspil har en særskilt vejledning', () => {
  const kinds = new Set(rulers.flatMap((r) => r.tasks.map(({ kind }) => kind)))
  assert.deepEqual(new Set(Object.keys(instructions)), kinds)
  assert.deepEqual(Object.keys(extraInstructions), Object.keys(bonusGames))
  const guides = [...Object.values(instructions), ...Object.values(extraInstructions)]
  assert.equal(new Set(guides.map(normalize)).size, guides.length)
  for (const guide of guides) assert.ok(normalize(guide).split(' ').length >= 6, guide)
})

test('ordbogens opslag og bøjningsformer er entydige og kan findes uden hensyn til store bogstaver', () => {
  const forms = new Set()
  for (const [word, meaning, aliases] of words) {
    assert.ok(meaning.trim().length > 20, word)
    assert.ok(Array.isArray(aliases), word)
    for (const form of [word, ...aliases]) {
      const key = normalize(form)
      assert.ok(key && !forms.has(key), 'Tom eller gentaget ordform for ' + word + ' · ' + form)
      forms.add(key)
      const [hit] = lookup('  ' + form.toLocaleUpperCase('da-DK').normalize('NFD') + '  ')
      assert.equal(hit?.word, word, form)
      assert.equal(hit.meaning, meaning, form)
      assert.ok(names(nearbyTerms('»' + form + '«')).includes(word), form)
    }
  }
})

test('ordbogen sorterer på dansk og prioriterer ord frem for træf i forklaringer', () => {
  const alphabetic = words.map(([word]) => word).sort((a, b) => a.localeCompare(b, 'da-DK'))
  assert.deepEqual(names(lookup('   ')), alphabetic)
  assert.deepEqual(lookup('zzzzzzzz'), [])
  assert.equal(lookup('håndf')[0].word, 'Håndfæstning')
  assert.equal(lookup('tinget')[0].word, 'Ting')
  assert.ok(names(lookup('Viborg')).includes('Bispesæde'))
  assert.deepEqual(names(lookup('')), alphabetic)
})

test('kapitlets ord følger ordgrænser, hele udtryk og runer uden dubletter', () => {
  assert.deepEqual(names(nearbyTerms('Tinget, tinget og TING!')), ['Ting'])
  const unrelated = names(nearbyTerms('Han lod Folketinget holde møde.'))
  assert.ok(!unrelated.includes('Ting'))
  assert.ok(!unrelated.includes('Lod sølv'))
  assert.deepEqual(names(nearbyTerms('28 lod sølv')), ['Lod sølv'])
  assert.deepEqual(names(nearbyTerms('ᛏ og tanmarkaʀ')), ['ᛏ'])
  assert.ok(names(nearbyTerms('Kongen udstedte Jyske\nLov.')).includes('Jyske Lov'))
  assert.ok(names(nearbyTerms('Øresundstolden i Helsingør.')).includes('Øresundstold'))
})

test('alle opgaveskærme viser gratis baggrund og hjælp adskilt fra det betalte spor', async (t) => {
  // Indlæs spillets egne JSX-filer uden at åbne en port eller skrive et build til disk.
  const vite = await createServer({
    root: fileURLToPath(new URL('../', import.meta.url)),
    configFile: false,
    appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  })
  t.after(() => vite.close())
  globalThis.window = {}
  globalThis.document = { baseURI: 'https://example.test/' }
  globalThis.matchMedia = () => ({ matches: true })
  t.after(() => {
    delete globalThis.window
    delete globalThis.document
    delete globalThis.matchMedia
  })
  const { Challenge } = await vite.ssrLoadModule('/src/Scenes.jsx')
  for (const { r, task, step } of tasks) {
    const label = r.name + ' · ' + task.title
    const bonus = task.kind === 'bonus'
    const run = Object.freeze({ ...makeRun(r.id, bonus), step })
    const guide = bonus ? extraInstructions[r.id] : instructions[task.kind]
    const free = renderToStaticMarkup(createElement(Challenge, { r, run }))
    assert.ok(free.includes(renderToStaticMarkup(task.context)), label)
    assert.ok(free.includes(renderToStaticMarkup(guide)), label)
    if (task.kind === 'runes') {
      assert.match(free, /<details[^>]*open=/, label)
      assert.match(task.context, /ᛏ/)
      assert.match(task.context, /\bt\b/i)
      assert.match(task.context, /\bd\b/i)
    }
    assert.match(free, /aria-controls="help"/, label)
    assert.match(free, /Ordbog/, label)
    assert.doesNotMatch(free, /id="hint"/, label)
    assert.ok(!free.includes(renderToStaticMarkup(task.hint)), label)
    assert.equal(calculate(run.misses, run.help), 100, label)
    const cost = calculate(run.misses, false) - calculate(run.misses, true)
    assert.ok(free.includes('Vis spor · −' + cost + ' mønter'), label)
    const paid = renderToStaticMarkup(createElement(Challenge, { r, run: { ...run, help: true } }))
    assert.ok(paid.includes(renderToStaticMarkup(task.hint)), label)
    assert.doesNotMatch(paid, /Vis spor/, label)
  }
})
