import test from 'node:test'
import assert from 'node:assert/strict'
import {
  empty,
  read,
  gold,
  displayedGold,
  complete,
  calculate,
  makeRun,
  frontier,
  badges,
  starsFor,
} from '../src/progress.js'
import { rulers } from '../src/content/index.js'
import bonusGames from '../src/content/bonus.js'
import reading from '../src/content/reading.js'

test('54 regenter fra den medfølgende liste og 54 læsehenvisninger', () => {
  assert.equal(rulers.length, 54)
  assert.equal(reading.length, 54)
  assert.equal(rulers[0].name, 'Gorm den Gamle')
  assert.equal(rulers[1].name, 'Harald Blåtand')
  assert.equal(rulers.at(-1).name, 'Frederik 10.')
  assert.equal(new Set(rulers.map((r) => r.relic)).size, 54)
  assert.equal(new Set(rulers.flatMap((r) => r.tasks.map((t) => t.kind))).size, 13)
  assert.equal(Object.keys(bonusGames).length, 5)
  assert.equal(new Set(rulers.map((r) => r.tasks.map((t) => t.kind).join(','))).size >= 40, true)
  const kinds = rulers.flatMap((r) => r.tasks.map((t) => t.kind))
  for (let i = 1; i < kinds.length; i++) assert.notEqual(kinds[i - 1], kinds[i])
})
test('point, hjælp og stjernegrænser', () => {
  assert.equal(calculate(0, false), 100)
  assert.equal(calculate(1, true), 75)
  assert.equal(calculate(100, true), 50)
  assert.deepEqual([159, 160, 199, 200].map(starsFor), [1, 2, 2, 3])
})
test('første og andet svar og genspil uden dobbelte point', () => {
  let p = empty()
  const run = { ...makeRun(1), step: 1, points: 85 }
  p.run = run
  assert.equal(displayedGold(p), 85)
  assert.equal(frontier(p), 1)
  p = complete(p, run, 65)
  assert.equal(displayedGold(p), 150)
  assert.equal(frontier(p), 2)
  p = complete(p, { ...run, points: 100 }, 100)
  p = complete(p, run, 60)
  assert.equal(gold(p), 200)
  assert.equal(p.stars[1], 3)
})
test('alle bonusser, alle bedrifter og højeste score', () => {
  let p = { ...empty(), record: 5 }
  for (const { id } of rulers) {
    assert.equal(frontier(p), id)
    p = complete(p, { ...makeRun(id), step: 1, points: 100 }, 100)
    if (bonusGames[id]) p = complete(p, makeRun(id, true), 100)
  }
  assert.equal(frontier(p), 54)
  assert.equal(gold(p), 11300)
  assert.ok(badges(p).every((b) => b[2]))
})
test('defekt eller blokeret lager forhindrer ikke spilstart', () => {
  for (const data of [
    'bad',
    JSON.stringify({ ...empty(), scores: [100] }),
    JSON.stringify({ ...empty(), run: makeRun(8, true) }),
  ]) {
    globalThis.localStorage = { getItem: () => data }
    assert.deepEqual(read(), empty())
  }
  globalThis.localStorage = {
    getItem: () => {
      throw new Error()
    },
  }
  assert.deepEqual(read(), empty())
})
