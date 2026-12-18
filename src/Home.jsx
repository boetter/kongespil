import React, { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, List, Play, LockKeyhole } from 'lucide-react'
import { art, Art, Kicker, Primary, Portrait, Circle } from './UI'
import { rulers, total } from './content'
import { frontier } from './progress'

function RoyalPath({ p, id, select, open }) {
  const rail = useRef(null)
  const current = frontier(p)
  const [edges, setEdges] = useState({ left: true, right: false })
  function checkEdges() {
    const { scrollLeft, scrollWidth, clientWidth } = rail.current
    const left = scrollLeft < 2,
      right = scrollWidth - clientWidth - scrollLeft < 2
    setEdges((old) => (old.left === left && old.right === right ? old : { left, right }))
  }
  useEffect(() => {
    const el = rail.current
    function position() {
      const active = el.children[id - 1]
      el.scrollLeft =
        active.offsetLeft -
        el.firstChild.offsetLeft -
        (el.clientWidth > active.clientWidth * 3.1
          ? el.children[1].offsetLeft - el.firstChild.offsetLeft
          : 0)
      checkEdges()
    }
    position()
    const observer = new ResizeObserver(position)
    observer.observe(el)
    return () => observer.disconnect()
  }, [id])
  function move(direction) {
    const el = rail.current
    const step = el.children[1].offsetLeft - el.firstChild.offsetLeft
    el.scrollBy({
      left: direction * step * Math.max(1, Math.floor(el.clientWidth / step)),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }
  return (
    <nav className="path" aria-label="Regenter i rækkefølge">
      <div className="pathHead">
        <h2>Din rejse</h2>
        <span className="stepCount">
          {String(id).padStart(2, '0')} / {total}
        </span>
        <button className="showAll" aria-label="Hele kongerækken" onClick={() => open('timeline')}>
          <List />
          Vis alle
        </button>
        <Circle label="Vis tidligere regenter" disabled={edges.left} onClick={() => move(-1)}>
          <ChevronLeft />
        </Circle>
        <Circle label="Vis flere regenter" disabled={edges.right} onClick={() => move(1)}>
          <ChevronRight />
        </Circle>
      </div>
      <div className="rail" ref={rail} onScroll={checkEdges}>
        {rulers.map((r) => (
          <button
            className="station"
            key={r.id}
            onClick={() => select(r.id)}
            aria-current={r.id === id ? 'step' : undefined}
            aria-label={
              r.name + (r.id > current ? ', låst, læs mere' : p.scores[r.id] ? ', gennemført' : '')
            }
          >
            <Portrait id={r.id} lazy={r.id > 6 && Math.abs(r.id - id) > 5} />
            <span className="status">
              {r.id === id ? (
                <Play strokeWidth={0} fill="currentColor" />
              ) : r.id > current ? (
                <LockKeyhole />
              ) : p.scores[r.id] ? (
                <Check />
              ) : (
                <Play />
              )}
            </span>
            <span className="caption">{r.name}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
export function Scenery({ r }) {
  if (r.id === 1)
    return (
      <picture className="heroArt">
        <source media="(max-aspect-ratio:9/10)" srcSet={art('phone1')} />
        <Art name="gorm" fetchPriority="high" />
      </picture>
    )
  return (
    <div className="heroArt mix">
      <Art className="land" name={'land' + r.land} />
      <Art className={'king' + (r.id > 6 ? ' archive' : '')} name={r.id} />
    </div>
  )
}
export default function Home({ r, p, select, start, open }) {
  const parts = r.name.split(' '),
    single = parts.length < 2 || /^\d/.test(parts[1])
  const run = p.run?.id === r.id ? p.run : null
  return (
    <main className="home">
      <Scenery r={r} />
      <div className={'intro ' + (r.name.length > 15 || parts[0].length > 9 ? 'long' : '')}>
        <Kicker>
          {r.era} <span className="years">{r.years}</span>
        </Kicker>
        <h1>
          {single ? (
            r.name
          ) : (
            <>
              {parts[0]}
              <br />
              {parts.slice(1).join(' ')}
            </>
          )}
        </h1>
        <p className="hook">{r.hook}</p>
        <Primary onClick={() => start(r.id)}>
          {run
            ? run.bonus
              ? 'Fortsæt bonusspil'
              : 'Fortsæt regeringstid'
            : p.scores[r.id]
              ? 'Spil igen'
              : 'Start regeringstid'}
        </Primary>
      </div>
      <RoyalPath p={p} id={r.id} select={select} open={open} />
    </main>
  )
}
