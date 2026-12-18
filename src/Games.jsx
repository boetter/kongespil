import React, { useEffect, useRef, useState } from 'react'
import {
  Check,
  Eye,
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  RotateCcw,
  RotateCw,
  Undo2,
  Play,
  Scale,
} from 'lucide-react'
import { art, Art, Primary, Circle } from './UI'
import { shuffled } from './progress'
import { play } from './sounds'
import Bonus from './Bonus'
const numbers = (n) => Array.from({ length: n }, (_, i) => i)
function useOrder(n) {
  return useState(() => shuffled(numbers(n)))[0]
}
const Answer = ({ children = 'Svar', ...props }) => (
  <Primary arrow={false} {...props}>
    {children}
  </Primary>
)
function Cipher({ task: t, win, miss, help, assists }) {
  const [chosen, set] = useState([]),
    [letters] = useState(() => (t.word === 'THYRA' ? [...'RHTYA'] : shuffled([...t.word])))
  function check() {
    const guess = chosen.map((i) => letters[i]).join('')
    if (guess === t.word) return win()
    let first = [...guess].findIndex((c, i) => c !== t.word[i])
    set(chosen.slice(0, first))
    miss(
      first === 0
        ? 'Prøv igen. Ordet begynder med ' + t.word[0] + '.'
        : 'Starten var rigtig. Fortsæt fra det næste felt.'
    )
  }
  return (
    <div className="cipher" style={{ '--n': letters.length }}>
      <div className="slots">
        {letters.map((c, i) => (
          <button
            key={i}
            disabled={i >= chosen.length}
            aria-label={'Felt ' + (i + 1) + (chosen[i] != null ? ' ' + letters[chosen[i]] : '')}
            onClick={() => set(chosen.filter((_, k) => k !== i))}
          >
            {letters[chosen[i]]}
          </button>
        ))}
      </div>
      <div className={'letters ' + (letters.length > 6 ? 'many' : '')}>
        {letters.map((c, i) => (
          <button
            className={
              'tile ' + (help && c === t.word[chosen.length] && !chosen.includes(i) ? 'marked' : '')
            }
            disabled={chosen.includes(i)}
            key={i}
            onClick={() => {
              play()
              set([...chosen, i])
            }}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="helpers">
        {assists}
        <button className="helper" disabled={!chosen.length} onClick={() => set(chosen.slice(0, -1))}>
          <Undo2 />
          Fortryd
        </button>
      </div>
      <Answer disabled={chosen.length !== letters.length} onClick={check} />
    </div>
  )
}
function Runes({ task: t, win, miss, help }) {
  const [idx, set] = useState(0),
    [tiles] = useState(() => shuffled([...new Set(t.steps)]))
  const choose = (c) => {
    if (c !== t.steps[idx])
      return miss('Se på tegnet i den orange ramme, og find det samme tegn nedenfor.')
    if (idx === t.steps.length - 1) return win()
    play('stamp')
    set(idx + 1)
  }
  return (
    <div className="runes">
      <div className="engraving" aria-label="Danmark skrevet med runer, tegn for tegn TANMARK">
        {t.steps.map((c, i) => (
          <div key={i} className={i === idx ? 'marked' : i < idx ? 'carved' : ''}>
            {c}
            <small>{'TANMARK'[i]}</small>
          </div>
        ))}
      </div>
      <div className="letters many">
        {tiles.map((c) => (
          <button
            key={c}
            className={'tile ' + (help && c === t.steps[idx] ? 'marked' : '')}
            onClick={() => choose(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
function Fort({ win, miss, help }) {
  const [angle, turn] = useState([45, 22.5])
  const rotate = (n) => {
    play()
    turn(angle.map((a, i) => (i === n ? a + 22.5 : a)))
  }
  return (
    <div className="fort">
      <div className="rings">
        {angle.map((a, i) => (
          <button
            key={i}
            aria-label={i ? 'Drej midten' : 'Drej ringen'}
            className={help && a % 90 === 0 ? 'aligned' : ''}
            onClick={() => rotate(i)}
            style={{ transform: 'rotate(' + a + 'deg)' }}
          />
        ))}
      </div>
      <div className="helpers">
        {['Ring', 'Midte'].map((s, i) => (
          <button className="helper" key={s} onClick={() => rotate(i)}>
            <RotateCw />
            {s}
          </button>
        ))}
      </div>
      <Answer
        onClick={() =>
          angle.every((a) => a % 90 === 0)
            ? win()
            : miss('Vejene skal gå lige fra nord til syd og fra øst til vest. Drej lidt mere.')
        }
      >
        Tjek vejene
      </Answer>
    </div>
  )
}
function Order({ task: t, win, miss, help }) {
  const order = useOrder(t.items.length),
    [picked, set] = useState([])
  function select(i) {
    if (picked.includes(i)) return set(picked.filter((n) => n !== i))
    play()
    set([...picked, i])
  }
  function check() {
    const first = picked.findIndex((v, i) => v !== i)
    if (first < 0) return win()
    set(picked.slice(0, first))
    miss(
      first === 1
        ? 'Den første står rigtigt. Prøv resten igen.'
        : first
          ? 'De første ' + first + ' står rigtigt. Prøv resten igen.'
          : 'Prøv med en anden begyndelse.'
    )
  }
  return (
    <>
      <small>Tryk i rækkefølge. Tryk igen for at fjerne.</small>
      <div className="stack">
        {order.map((i) => (
          <button
            key={i}
            className={'choice ' + (help && picked.length === i ? 'marked' : '')}
            aria-pressed={picked.includes(i)}
            onClick={() => select(i)}
          >
            <b>{picked.indexOf(i) + 1 || ''}</b>
            {t.items[i]}
          </button>
        ))}
      </div>
      <Answer onClick={check} disabled={picked.length !== order.length}>
        Tjek rækken
      </Answer>
    </>
  )
}
function Pick({ task: t, win, miss, help }) {
  const order = useOrder(t.options.length),
    [picked, set] = useState([])
  const count = t.correct.length
  function select(i) {
    play()
    if (picked.includes(i)) return set(picked.filter((v) => v !== i))
    set([...picked, i].slice(-count))
  }
  function check() {
    if (picked.every((i) => t.correct.includes(i))) return win()
    const right = picked.filter((i) => t.correct.includes(i))
    set(right)
    miss(
      right.length
        ? 'Du har ramt noget rigtigt. Vælg resten.'
        : 'Det passer ikke til historien. Prøv igen.'
    )
  }
  return (
    <>
      <small>
        Vælg {count} {count === 1 ? 'mulighed' : 'muligheder'}
      </small>
      <div className="stack">
        {order.map((i) => (
          <button
            className={'choice ' + (help && i === t.correct[0] ? 'marked' : '')}
            key={i}
            aria-pressed={picked.includes(i)}
            onClick={() => select(i)}
          >
            <b>{picked.includes(i) && <Check size={18} />}</b>
            {t.options[i]}
          </button>
        ))}
      </div>
      <Answer disabled={picked.length !== count} onClick={check} />
    </>
  )
}
function Pair({ task: t, win, miss, help }) {
  const [a, setA] = useState(null),
    [b, setB] = useState(null),
    [done, setDone] = useState([])
  const left = useOrder(t.pairs.length),
    right = useOrder(t.pairs.length)
  function select(row, col) {
    const other = col ? a : b
    if (other == null) {
      play()
      const setter = col ? setB : setA
      return setter((col ? b : a) === row ? null : row)
    }
    setA(null)
    setB(null)
    if (other !== row) return miss('De to passer ikke sammen. Prøv en ny forbindelse.')
    if (done.length + 1 === t.pairs.length) return win()
    play('pick')
    setDone([...done, row])
  }
  return (
    <>
      <small>Sæt par sammen på tværs af de to kolonner.</small>
      <div className="pair">
        {[left, right].map((column, k) => (
          <div key={k}>
            {column.map((i) => (
              <button
                key={i}
                className={
                  'choice ' + (done.includes(i) ? 'done' : help && (k ? a : b) === i ? 'marked' : '')
                }
                disabled={done.includes(i)}
                aria-pressed={(k ? b : a) === i}
                onClick={() => select(i, k)}
              >
                {done.includes(i) && <b>{done.indexOf(i) + 1}</b>}
                {t.pairs[i][k]}
              </button>
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
function Sort({ task: t, win, miss }) {
  const order = useOrder(t.items.length),
    [idx, set] = useState(0),
    [x, setX] = useState(0),
    origin = useRef(null)
  const card = t.items[order[idx]]
  function sort(i) {
    if (i !== card[1]) return miss('Den hører til under »' + t.bins[card[1]] + '«. Flyt den derhen.')
    if (idx === order.length - 1) return win()
    play('pick')
    set(idx + 1)
  }
  return (
    <div className="sort">
      <small>Stryg kortet til en side, eller tryk på en bunke.</small>
      <div
        className="paper"
        key={idx}
        style={{ transform: 'translateX(' + x + 'px) rotate(' + x / 8 + 'deg)' }}
        onPointerDown={(e) => {
          origin.current = e.clientX
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onPointerMove={(e) => {
          if (origin.current != null) setX(Math.max(-65, Math.min(65, e.clientX - origin.current)))
        }}
        onPointerUp={(e) => {
          if (origin.current !== null && Math.abs(e.clientX - origin.current) > 36)
            sort(e.clientX > origin.current ? 1 : 0)
          origin.current = null
          setX(0)
        }}
        onPointerCancel={() => {
          origin.current = null
          setX(0)
        }}
      >
        <small>
          {idx + 1} / {order.length}
        </small>
        {card[0]}
      </div>
      <div className="two">
        {t.bins.map((label, i) => (
          <button key={i} className="choice" onClick={() => sort(i)}>
            {!i && <ArrowLeft size={18} />}
            {label}
            {!!i && <ArrowRight size={18} />}
          </button>
        ))}
      </div>
    </div>
  )
}
function Dial({ task: t, win, miss }) {
  const [value, set] = useState(t.min)
  return (
    <>
      <div className="controls number">
        <Circle label="Mindre" disabled={value <= t.min} onClick={() => set(value - t.step)}>
          <Minus />
        </Circle>
        <output>
          {value} {t.unit}
        </output>
        <Circle label="Mere" disabled={value >= t.max} onClick={() => set(value + t.step)}>
          <Plus />
        </Circle>
      </div>
      <input
        type="range"
        min={t.min}
        max={t.max}
        step={t.step}
        value={value}
        aria-label="Dit svar"
        onChange={(e) => set(+e.target.value)}
      />
      <div className="ends">
        <span>{t.min}</span>
        <span>{t.max}</span>
      </div>
      <Answer
        onClick={() =>
          value === t.value
            ? win()
            : miss(value < t.value ? 'Lidt højere. Skub mod højre.' : 'Lidt lavere. Skub mod venstre.')
        }
      />
    </>
  )
}
function Budget({ task: t, win, miss }) {
  const [picked, set] = useState([]),
    order = useOrder(t.goods.length)
  const sum = picked.reduce((n, i) => n + t.goods[i][1], 0)
  function choose(i) {
    play()
    set(picked.includes(i) ? picked.filter((n) => n !== i) : [...picked, i])
  }
  return (
    <>
      <div className="account">
        <strong>
          {sum} / {t.target}
        </strong>
        <span>
          {sum === t.target
            ? 'Det går op!'
            : sum > t.target
              ? sum - t.target + ' for meget'
              : 'Mangler ' + (t.target - sum)}
        </span>
      </div>
      <div className="goods">
        {order.map((i) => (
          <button
            key={i}
            className="choice"
            aria-pressed={picked.includes(i)}
            onClick={() => choose(i)}
          >
            {t.goods[i][0]}
            <strong>{t.goods[i][1]}</strong>
          </button>
        ))}
      </div>
      <Answer
        disabled={!picked.length}
        onClick={() =>
          sum === t.target
            ? win()
            : miss('Få regnestykket til at gå præcis op. Tryk igen for at trække en post fra.')
        }
      >
        Gør regnskabet op
      </Answer>
    </>
  )
}
function Weigh({ task: t, win, miss }) {
  const [left, set] = useState(0)
  const a = left * t.factor[0],
    b = (t.total - left) * t.factor[1]
  return (
    <>
      <div className="scale">
        <Scale />
        <span style={{ transform: 'rotate(' + Math.max(-13, Math.min(13, (b - a) * 2)) + 'deg)' }} />
      </div>
      <div className="two">
        {[t.left, t.right].map((label, i) => (
          <div key={i} className="weight">
            {label}
            <b>
              {i ? t.total - left : left} × {t.factor[i]} = {i ? b : a}
            </b>
          </div>
        ))}
      </div>
      <div className="number controls">
        <Circle label="Flyt til venstre" disabled={left === t.total} onClick={() => set(left + 1)}>
          <ArrowLeft />
        </Circle>
        <input
          type="range"
          value={t.total - left}
          aria-label="Fordel"
          min="0"
          max={t.total}
          onChange={(e) => set(t.total - Number(e.target.value))}
        />
        <Circle label="Flyt til højre" disabled={!left} onClick={() => set(left - 1)}>
          <ArrowRight />
        </Circle>
      </div>
      <Answer
        onClick={() =>
          a === b ? win() : miss(a > b ? 'Flyt lidt mere til højre.' : 'Flyt lidt mere til venstre.')
        }
      >
        Tjek balancen
      </Answer>
    </>
  )
}
function Chain({ task: t, help, miss, win }) {
  const order = useOrder(t.steps.length),
    [flash, setFlash] = useState(-1),
    [idx, set] = useState(0)
  const active = flash >= 0 && flash < order.length
  useEffect(() => {
    if (!active) return
    play('pick')
    const timer = setTimeout(() => setFlash((x) => x + 1), help ? 1500 : 970)
    return () => clearTimeout(timer)
  }, [flash, active, help])
  function tap(i) {
    if (i !== idx) {
      set(0)
      return miss('Næsten. Begynd forfra, eller se rækken igen.')
    }
    if (idx + 1 === order.length) return win()
    play()
    set(idx + 1)
  }
  return (
    <>
      <small>
        {flash < 0
          ? 'Hold øje med rækken af lys.'
          : active
            ? 'Husk rækkefølgen.'
            : 'Gentag rækken. Næste valg er nr. ' + (idx + 1) + '.'}
      </small>
      <div className="chain">
        {order.map((i) => (
          <button
            className={
              'choice ' + (flash === i || (help && !active && flash >= 0 && i === idx) ? 'marked' : '')
            }
            disabled={flash < 0 || active || i < idx}
            aria-pressed={idx > i}
            onClick={() => tap(i)}
            key={i}
          >
            {t.steps[i]}
          </button>
        ))}
      </div>
      <Answer
        onClick={() => {
          set(0)
          setFlash(0)
        }}
        disabled={active}
      >
        <Play size={18} />
        {flash === -1 ? 'Vis rækken' : active ? 'Se godt efter' : 'Vis igen'}
      </Answer>
    </>
  )
}
function Seal({ task: t, help, win, miss }) {
  const [n, set] = useState(0),
    [still, pause] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const marker = useRef(),
    frac = useRef(0)
  const middle = [50, 34, 65][n],
    width = help ? 40 : 27
  useEffect(() => {
    if (still) return
    let id,
      start = performance.now()
    function move(time) {
      const f = (time - start) / (help ? 2400 : 1550)
      frac.current = Math.abs(((f + 1) % 2) - 1) * 100
      marker.current.style.left = frac.current + '%'
      id = requestAnimationFrame(move)
    }
    id = requestAnimationFrame(move)
    return () => cancelAnimationFrame(id)
  }, [help, still, n])
  function attempt() {
    if (Math.abs(frac.current - middle) > width / 2)
      return miss('Ram det orange felt. Vælg roligt spil, hvis du vil flytte mærket selv.')
    if (n === 2) return win()
    play('stamp')
    set(n + 1)
    frac.current = 0
  }
  return (
    <div className="sealGame">
      <small>
        {still
          ? 'Flyt skyderen til det orange felt, og tryk.'
          : 'Tryk, når mærket er i det orange felt.'}
      </small>
      <div className="stamps">
        {numbers(3).map((i) => (
          <Art key={i} name="seal" className={i < n ? '' : 'dim'} />
        ))}
      </div>
      <div className="track">
        <span style={{ left: middle - width / 2 + '%', width: width + '%' }} />
        {still ? (
          <input
            key={n}
            type="range"
            aria-label="Flyt mærket"
            min="0"
            max="100"
            defaultValue="0"
            onChange={(e) => (frac.current = +e.target.value)}
          />
        ) : (
          <i ref={marker} />
        )}
      </div>
      <Answer onClick={attempt}>{t.mark}</Answer>
      <button
        className="helper"
        onClick={() => {
          frac.current = 0
          pause(!still)
        }}
      >
        {still ? 'Spil med bevægelse' : 'Roligt spil'}
      </button>
    </div>
  )
}
function Puzzle({ id, help, win }) {
  const [a, set] = useState(null),
    [pic, reveal] = useState(false),
    [parts, update] = useState(() => shuffled(numbers(6)))
  function pick(i) {
    if (a === null) {
      set(i)
      play()
      return
    }
    const next = parts.slice()
    ;[next[i], next[a]] = [next[a], next[i]]
    if (next.every((v, k) => v === k)) return win()
    update(next)
    set(null)
    play('stamp')
  }
  return (
    <>
      <small>Tryk på to brikker for at bytte dem.</small>
      <div className="mosaic">
        {(pic ? numbers(6) : parts).map((v, i) => (
          <button
            key={i}
            aria-label={'Brik ' + (v + 1) + ' på plads ' + (i + 1)}
            disabled={pic}
            className={help && v === i ? 'fit' : ''}
            aria-pressed={a === i}
            onClick={() => pick(i)}
            style={{
              backgroundImage: 'url("' + art(id) + '")',
              backgroundPosition: (v % 3) * 50 + '% ' + Math.floor(v / 3) * 100 + '%',
            }}
          >
            {help ? v + 1 : ''}
          </button>
        ))}
      </div>
      <button className="helper" onClick={() => reveal(!pic)}>
        <Eye />
        {pic ? 'Tilbage til brikkerne' : 'Vis forlæg'}
      </button>
    </>
  )
}
export const games = {
  cipher: Cipher,
  runes: Runes,
  fort: Fort,
  order: Order,
  pick: Pick,
  pair: Pair,
  sort: Sort,
  dial: Dial,
  budget: Budget,
  weigh: Weigh,
  chain: Chain,
  seal: Seal,
  puzzle: Puzzle,
  bonus: Bonus,
}
