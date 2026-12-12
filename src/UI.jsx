import React from 'react'
import { ArrowRight, Volume2, VolumeX, Menu, X, Check } from 'lucide-react'
import { displayedGold } from './progress'
export const art = (name) =>
  window.__royalArt?.[name] || new URL('./art/' + name + '.webp', document.baseURI).href
export const Art = ({ name, alt = '', ...props }) => (
  <img src={art(name)} alt={alt} draggable="false" {...props} />
)
export const Coin = ({ value }) => (
  <span className="coins">
    <Art name="coin" />
    {value.toLocaleString('da-DK')}
  </span>
)
export const Primary = ({ children, arrow = true, ...props }) => (
  <button className="primary" {...props}>
    {children}
    {arrow && <ArrowRight aria-hidden="true" />}
  </button>
)
export const Circle = ({ label, children, ...props }) => (
  <button className="round" aria-label={label} title={label} {...props}>
    {children}
  </button>
)
export const Kicker = ({ children }) => <div className="kicker">{children}</div>
export function Header({ p, open, home, toggle, modal = false }) {
  return (
    <header className="bar">
      <button className="brand" onClick={home} aria-label="Kongerækken, gå til forsiden">
        <Art name="crown" />
        Kongerækken
      </button>
      <div className="controls">
        <button
          className="scoreBtn"
          aria-label={displayedGold(p) + ' guldmønter, vis resultater'}
          onClick={() => open('trophies')}
        >
          <Coin value={displayedGold(p)} />
        </button>
        <Circle label="Præstationer og skatte" onClick={() => open('trophies')}>
          <Art name="trophy" />
        </Circle>
        <Circle label={p.sound ? 'Slå lyden fra' : 'Slå lyden til'} onClick={toggle}>
          {p.sound ? <Volume2 /> : <VolumeX />}
        </Circle>
        <Circle label={modal ? 'Luk' : 'Menu'} onClick={() => open(modal ? null : 'menu')}>
          {modal ? <X /> : <Menu />}
        </Circle>
      </div>
    </header>
  )
}
export function Portrait({ id, active, locked, won, size = '', lazy = false }) {
  return (
    <span className={'portrait ' + size + (active ? ' active' : '') + (locked ? ' locked' : '')}>
      <Art className="face" name={id} loading={lazy ? 'lazy' : 'eager'} />
      {active && <Art name="crown" className="topCrown" />}
      {(locked || won) && <span className="status">{locked ? <Art name="lock" /> : <Check />}</span>}
    </span>
  )
}
export function Stars({ n }) {
  return (
    <div className="stars" aria-label={n + ' af 3 stjerner'}>
      {[1, 2, 3].map((i) => (
        <Art key={i} name="star" className={n >= i ? '' : 'dim'} />
      ))}
    </div>
  )
}
