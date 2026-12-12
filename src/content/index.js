import first from './start.js'
import a from './partA.js'
import b from './partB.js'
import c from './partC.js'
import d from './partD.js'
export const eras = [
  [1, 'Vikingetiden'],
  [8, 'Kirkens vækst'],
  [16, 'Valdemarernes tid'],
  [24, 'Magt og pant'],
  [29, 'Unionstiden'],
  [36, 'Reformation og renæssance'],
  [40, 'Enevælden'],
  [47, 'Folkestyrets vej'],
  [51, 'Det moderne Danmark'],
]
export const rulers = [...first, ...a, ...b, ...c, ...d].map((r) => ({
  ...r,
  era: eras.findLast(([n]) => r.id >= n)[1],
  land: [1, 8, 16, 24, 36, 40, 47, 51].filter((x) => x <= r.id).length,
}))
export const getRuler = (id) => rulers[id - 1]
export const total = rulers.length
