import React, { useEffect, useRef } from 'react'
import { art, Art, Kicker, Primary, Portrait, Circle } from './UI'
import { rulers } from './content'
import { frontier } from './progress'
function RoyalPath({ p, id, select, open }) {
  const rail = useRef(null)
  const current = frontier(p)
  useEffect(() => {
    function position() {
      const el = rail.current
      const w = el.firstChild.offsetWidth
      el.scrollLeft = Math.max(0, (id - 1 - Math.floor(el.offsetWidth / w / 3)) * w)
    }
    position()
    window.addEventListener('resize', position)
    return () => window.removeEventListener('resize', position)
  }, [id])
  return (
    <nav className="path" aria-label="Regenter i rækkefølge">
      <div className="rail" ref={rail}>
        {rulers.map((r) => (
          <button
            className="station"
            key={r.id}
            onClick={() => select(r.id)}
            aria-current={r.id === id ? 'step' : undefined}
            aria-label={r.name + (r.id > current ? ', låst, læs mere' : '')}
          >
            <Portrait
              id={r.id}
              active={r.id === id}
              locked={r.id > current}
              won={!!p.scores[r.id]}
              lazy={r.id > 6 && Math.abs(r.id - id) > 5}
            />
            <span className="caption">{r.name}</span>
          </button>
        ))}
      </div>
      <div className="pathEnd">
        <Circle label="Hele kongerækken" onClick={() => open('timeline')}>
          <Art name="scroll" />
        </Circle>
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
      <Art className="king" name={r.id} />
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
      <div className={'intro ' + (r.name.length > 16 ? 'long' : '')}>
        <Kicker>{r.era}</Kicker>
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
        <div className="years">{r.years}</div>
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
