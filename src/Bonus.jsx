import React, { useRef, useState } from 'react'
import {
  Bell,
  BellRing,
  ChevronLeft,
  ChevronRight,
  Crown,
  Lamp,
  Lock,
  RotateCcw,
  Undo2,
} from 'lucide-react'
import { play } from './sounds.js'
import './bonus.css'

function ResultBar({ label, reset, undo }) {
  return (
    <div className="bonus-result">
      <strong aria-live="polite">{label}</strong>
      {undo && (
        <button type="button" onClick={undo}>
          <Undo2 size={16} />
          Fortryd
        </button>
      )}
      <button type="button" onClick={reset}>
        <RotateCcw size={15} />
        Forfra
      </button>
    </div>
  )
}

function Submit({ onClick, children, disabled }) {
  return (
    <button type="button" className="primary bonus-submit" onClick={onClick} disabled={disabled}>
      {children}
    </button>
  )
}

const places = [
  'Vendsyssel',
  'Viborg',
  'Aarhus',
  'Ribe',
  'Odense',
  'Roskilde',
  'Slesvig',
  'Lund',
  'Dalby',
]
const bellsToGo = [1, 5, 6]
function BellChoir({ win, miss, help }) {
  // The pending presses describe a solvable board, even after an arbitrary move.
  const [pending, setPending] = useState(bellsToGo)
  const lit = places.map(
    (_, i) =>
      pending.filter(
        (j) => Math.abs((i % 3) - (j % 3)) + Math.abs(Math.floor(i / 3) - Math.floor(j / 3)) <= 1
      ).length %
        2 ===
      0
  )
  const ringing = lit.filter(Boolean).length
  function press(i) {
    play(lit[i] ? 'tap' : 'pick')
    setPending((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]))
  }
  return (
    <>
      <ResultBar label={ringing + ' af 9 ringer'} reset={() => setPending(bellsToGo)} />
      <div className="bonus-bells">
        {places.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-label={name}
            aria-pressed={lit[i]}
            className={help && pending.includes(i) ? 'bonus-suggest' : ''}
            onClick={() => press(i)}
          >
            {lit[i] ? <BellRing size={18} /> : <Bell size={18} />}
            {name}
          </button>
        ))}
      </div>
      <Submit
        onClick={() =>
          ringing === 9
            ? win()
            : miss(
                'Der er stadig stille ved ' +
                  places[lit.indexOf(false)] +
                  '. Prøv at ændre en naboklokke.'
              )
        }
      >
        Ring sammen
      </Submit>
    </>
  )
}

const initialWall = [5, 3, 3, 0]
const jointPattern = [0, 3, 5, 8, 10]
function Brickwork({ win, miss }) {
  const [offsets, setOffsets] = useState(initialWall)
  const drag = useRef(null)
  const seams = offsets.map((o) => jointPattern.map((x) => ((x + o + 11) % 12) + 1))
  const clashes = seams.map((row, i) => row.filter((x) => seams[i + 1]?.includes(x)))
  const total = clashes.flat().length
  function shift(i, n) {
    setOffsets((old) => old.map((x, j) => (i === j ? (((x + n) % 12) + 12) % 12 : x)))
  }
  function start(e, i) {
    if (i === 3 || !e.isPrimary || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { i, pointer: e.pointerId, start: e.clientX, moved: 0 }
  }
  function slide(e) {
    const d = drag.current
    if (!d || e.pointerId !== d.pointer) return
    const n = Math.round(((e.clientX - d.start) * 13) / e.currentTarget.clientWidth)
    if (n !== d.moved) shift(d.i, n - d.moved)
    d.moved = n
  }
  return (
    <>
      <ResultBar
        label={total === 1 ? '1 svagt punkt' : total + ' svage punkter'}
        reset={() => setOffsets(initialWall)}
      />
      <div className="bonus-wall">
        {seams.map((row, i) => (
          <div className="bonus-masonry" key={i}>
            {i === 3 ? (
              <Lock size={16} />
            ) : (
              <button
                type="button"
                aria-label={'Række ' + (i + 1) + ' til venstre'}
                onClick={() => shift(i, -1)}
              >
                <ChevronLeft />
              </button>
            )}
            <div
              className="bonus-course"
              aria-hidden="true"
              onPointerDown={(e) => start(e, i)}
              onPointerMove={slide}
              onLostPointerCapture={() => {
                drag.current = null
              }}
            >
              {row.map((n) => (
                <span
                  key={n}
                  className={clashes[i].includes(n) ? 'bonus-crack' : ''}
                  style={{ left: (n * 100) / 13 + '%' }}
                />
              ))}
            </div>
            {i === 3 ? (
              <Lock size={16} />
            ) : (
              <button
                type="button"
                aria-label={'Række ' + (i + 1) + ' til højre'}
                onClick={() => shift(i, 1)}
              >
                <ChevronRight />
              </button>
            )}
          </div>
        ))}
      </div>
      <Submit
        onClick={() =>
          total === 0 ? win() : miss('Ryk rækken over et rødt mærke. Kontroller muren nedefra og op.')
        }
      >
        Kontrollér muren
      </Submit>
    </>
  )
}

// Each cell has north, east, south and west ports represented by bits 1, 2, 4 and 8.
const union = [2, 12, 6, 8, 6, 11, 9, 4, 3, 10, 10, 9]
const ends = { 0: 'Norge', 3: 'Sverige', 5: 'Kalmar', 7: 'Danmark' }
const firstTurns = [0, 3, 2, 0, 2, 0, 3, 0, 3, 1, 1, 3]
const directionNames = ['op', 'til højre', 'ned', 'til venstre']
function rotated(bits, turns) {
  const n = turns % 4
  return ((bits << n) | (bits >> (4 - n))) & 15
}
function linkedTiles(ports) {
  const linked = new Set([5])
  for (const i of linked) {
    const neighbors = [i - 4, i % 4 === 3 ? -1 : i + 1, i + 4, i % 4 === 0 ? -1 : i - 1]
    neighbors.forEach((j, d) => {
      if (ports[i] & (1 << d) && ports[j] & (1 << ((d + 2) % 4))) linked.add(j)
    })
  }
  return linked
}
function Union({ win, miss, help }) {
  const [turns, setTurns] = useState(firstTurns)
  const ports = union.map((b, i) => rotated(b, turns[i]))
  const linked = linkedTiles(ports)
  const count = [0, 3, 7].filter((i) => linked.has(i)).length
  function turn(i) {
    play('tap')
    setTurns((xs) => xs.map((v, j) => (i !== j ? v : help ? 0 : v + 1)))
  }
  return (
    <>
      <ResultBar label={count + ' af 3 riger samlet'} reset={() => setTurns(firstTurns)} />
      <div className="bonus-union">
        {ports.map((p, i) => {
          const dirs = directionNames.filter((_, d) => p & (1 << d))
          const paths = ['M50 50 V0', 'M50 50 H100', 'M50 50 V100', 'M50 50 H0']
          const lines = (
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {paths.map(
                (path, d) =>
                  (p & (1 << d)) !== 0 && <path key={d} d={path} vectorEffect="non-scaling-stroke" />
              )}
            </svg>
          )
          if (ends[i])
            return (
              <div key={i} className="bonus-terminal" data-linked={linked.has(i)}>
                {lines}
                <span>{i === 5 ? <Crown size={24} aria-label="Kalmar" /> : ends[i]}</span>
              </div>
            )
          return (
            <button
              type="button"
              key={i}
              onClick={() => turn(i)}
              data-linked={linked.has(i)}
              aria-label={
                'Drej led ' +
                (i + 1) +
                ', nu ' +
                dirs.join(' og ') +
                (linked.has(i) ? ', forbundet med kronen' : '')
              }
            >
              {lines}
            </button>
          )
        })}
      </div>
      <Submit
        onClick={() =>
          count === 3
            ? win()
            : miss('Der mangler forbindelse. Følg en orange linje fra kronen, til den stopper.')
        }
      >
        Saml unionen
      </Submit>
    </>
  )
}

const couriers = [1, 2, 5, 8]
const bridgeStart = [{ time: 0, bank: 0, locations: [0, 0, 0, 0] }]
function Bridge({ win, miss }) {
  const [history, setHistory] = useState(bridgeStart)
  const [selected, setSelected] = useState([])
  const { time, bank, locations } = history.at(-1)
  const cost = Math.max(0, ...selected.map((i) => couriers[i]))
  function position(next) {
    setHistory(next)
    setSelected([])
  }
  function toggle(i) {
    setSelected((xs) => (xs.includes(i) ? xs.filter((n) => n !== i) : xs.length < 2 ? [...xs, i] : xs))
  }
  function cross() {
    if (!selected.length) return
    if (time + cost > 15) {
      miss(
        'Tiden løber ud på den tur. Fortryd et par ture, eller begynd forfra og lad de to langsomste følges ad.'
      )
      return
    }
    const next = locations.map((loc, i) => (selected.includes(i) ? 1 - loc : loc))
    if (next.every(Boolean)) return win()
    play('stamp')
    position([...history, { time: time + cost, bank: 1 - bank, locations: next }])
  }
  return (
    <>
      <ResultBar
        label={time + ' / 15 min.'}
        reset={() => position(bridgeStart)}
        undo={history.length > 1 ? () => position(history.slice(0, -1)) : null}
      />
      <div className="bonus-bridge">
        {['Ved byen', 'Ved kroen'].map((name, side) => (
          <div key={name} className="bonus-bank" data-light={bank === side}>
            <span>
              {name}
              {side === bank && <Lamp size={20} aria-label="Lygten er her" />}
            </span>
            {couriers.map((minutes, i) =>
              locations[i] === side ? (
                <button
                  type="button"
                  key={i}
                  disabled={bank !== side || (selected.length >= 2 && !selected.includes(i))}
                  aria-label={'Bud på ' + minutes + ' min.'}
                  aria-pressed={selected.includes(i)}
                  onClick={() => toggle(i)}
                >
                  <strong>{minutes}</strong>min.
                </button>
              ) : (
                <span className="bonus-empty" key={i} />
              )
            )}
          </div>
        ))}
      </div>
      <Submit onClick={cross} disabled={!cost}>
        {cost ? (bank ? 'Gå tilbage' : 'Gå over') + ' · ' + cost + ' min.' : 'Vælg et eller to bude'}
      </Submit>
    </>
  )
}

const bill = [
  { title: 'Billetpris', values: ['Høj', 'Mellem', 'Lav'], folk: [1, 2, 4], land: [3, 1, 0] },
  { title: 'Stop', values: ['3', '6', '9'], folk: [0, 2, 3], land: [4, 2, 0] },
  { title: 'Åbning', values: ['1856', '1854', '1852'], folk: [0, 1, 2], land: [2, 1, 0] },
]
function Chamber({ name, yes }) {
  return (
    <div className="bonus-chamber" data-passed={yes >= 5}>
      <span>
        {name} <b>{yes} ja</b>
      </span>
      <div aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} data-yes={i < yes} />
        ))}
      </div>
    </div>
  )
}
function Railway({ win, miss }) {
  const [policy, setPolicy] = useState([1, 1, 0])
  const vote = (name) => bill.reduce((n, item, i) => n + item[name][policy[i]], 0)
  const folk = vote('folk')
  const land = vote('land')
  return (
    <>
      <div className="bonus-polls" aria-live="polite" aria-atomic="true">
        <Chamber name="Folketinget" yes={folk} />
        <Chamber name="Landstinget" yes={land} />
      </div>
      <div className="bonus-policy">
        {bill.map((item, i) => (
          <div key={item.title} role="group" aria-label={item.title}>
            <span>{item.title}</span>
            {item.values.map((text, option) => (
              <button
                type="button"
                key={text}
                aria-pressed={policy[i] === option}
                onClick={() => setPolicy((xs) => xs.map((n, j) => (j === i ? option : n)))}
              >
                {text}
              </button>
            ))}
          </div>
        ))}
      </div>
      <Submit
        onClick={() =>
          Math.min(folk, land) >= 5
            ? win()
            : miss(
                (folk < 5 ? 'Folketinget' : 'Landstinget') +
                  ' mangler stemmer. Ændr på forslaget, og følg de to afstemninger.'
              )
        }
      >
        Underskriv loven
      </Submit>
    </>
  )
}

const games = { 8: BellChoir, 18: Brickwork, 30: Union, 39: Bridge, 48: Railway }
export default function Bonus({ id, task, win, miss, help }) {
  const Game = games[id]
  return (
    <div className="bonus-board" role="group" aria-label={task.title}>
      <Game win={win} miss={miss} help={help} />
    </div>
  )
}
