import { total } from './content/index.js'
import bonusGames from './content/bonus.js'
export const key = 'kongeraekken.v1'
export const empty = () => ({ scores: {}, stars: {}, bonus: {}, run: null, record: 0, sound: true })
export const sum = (dict) => Object.values(dict).reduce((a, b) => a + b, 0)
export const gold = (p) => sum(p.scores) + sum(p.bonus)
export function displayedGold(p) {
  // Bank the first task once. A replay only counts if the final score improves.
  const unbanked = p.run && !p.run.bonus && !p.scores[p.run.id] ? p.run.points : 0
  return gold(p) + unbanked
}
export function frontier(p) {
  let id = 1
  while (id < total && p.scores[id]) id++
  return id
}
export function read() {
  try {
    const p = JSON.parse(localStorage.getItem(key))
    if (p && p.scores && p.bonus && p.stars) {
      if (
        ![p.scores, p.bonus, p.stars].every(
          (o) => typeof o === 'object' && !Array.isArray(o) && Object.values(o).every(Number.isFinite)
        )
      )
        return empty()
      if (
        p.run &&
        (!Number.isInteger(p.run.id) ||
          p.run.id < 1 ||
          p.run.id > frontier(p) ||
          (p.run.bonus && !bonusGames[p.run.id]) ||
          ![0, 1].includes(p.run.step) ||
          !Number.isFinite(p.run.points) ||
          !Number.isInteger(p.run.misses))
      )
        p.run = null
      return { ...empty(), ...p }
    }
  } catch {
    /* Ephemeral storage is also supported. */
  }
  return empty()
}
export const calculate = (misses, help) => Math.max(50, 100 - 10 * misses - (help ? 15 : 0))
export const makeRun = (id, bonus = false) => ({
  id,
  bonus,
  step: 0,
  points: 0,
  misses: 0,
  help: false,
})
export const starsFor = (score) => (score >= 200 ? 3 : score >= 160 ? 2 : 1)
export function complete(p, run, points) {
  const n = run.id
  if (run.bonus)
    return { ...p, run: null, bonus: { ...p.bonus, [n]: Math.max(p.bonus[n] || 0, points) } }
  const score = Math.max(p.scores[n] || 0, run.points + points)
  return {
    ...p,
    run: null,
    scores: { ...p.scores, [n]: score },
    stars: { ...p.stars, [n]: starsFor(score) },
  }
}
export function shuffled(arr) {
  const out = [...arr]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  if (out.length > 1 && arr.every((v, i) => out[i] === v)) out.push(out.shift())
  return out
}
export function badges(p) {
  const done = Object.keys(p.scores).length
  return [
    ['Stenhugger', 'Gennemfør Gorms regeringstid', done >= 1, 'r1'],
    ['Nordsøkonge', 'Gennemfør de første syv regenter', done >= 7, 'r5'],
    ['Unionsmager', 'Nå gennem Margrethe 1.s tid', done >= 30, 'r30'],
    ['Borger', 'Sæt dit navn på Grundloven', done >= 48, 'r48'],
    ['Krønikeskriver', 'Gennemfør alle 54 regenter', done >= total, 'crown'],
    [
      'Guldregn',
      'Få tre stjerner hos fem regenter',
      Object.values(p.stars).filter((s) => s === 3).length >= 5,
      'star',
    ],
    ['Tronarving', 'Få fem rigtige i en træningsrunde', p.record === 5, 'laurel'],
    ['Rigsråd', 'Klar de fem bonusspil', Object.keys(p.bonus).length === 5, 'trophy'],
  ]
}
