import React from 'react'
import { ArrowRight, Volume2, VolumeX, Menu, X, Trophy, Star } from 'lucide-react'
import { displayedGold } from './progress'
export const art = (name) =>
  window.__royalArt?.[name] || new URL('./art/' + name + '.webp', document.baseURI).href
export const Art = ({ name, alt = '', ...props }) => (
  <img src={art(name)} alt={alt} draggable="false" {...props} />
)
export function Mark({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 42 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.1"
      aria-hidden="true"
    >
      <path d="M5 29 3 11 13 18 21 4 29 18 39 11 37 29Z" />
    </svg>
  )
}
export function CoinStack() {
  return (
    <svg
      viewBox="0 0 26 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="9" cy="12" rx="7" ry="3" />
      <path d="M2 12v8c0 4 14 4 14 0v-8M2 16c0 4 14 4 14 0" />
      <ellipse cx="17" cy="6" rx="7" ry="3" />
      <path d="M10 6v3m14-3v11q0 3-5.7 3M24 10q0 3-5.7 3M24 14q0 3-5.7 3" />
    </svg>
  )
}
export const Coin = ({ value }) => (
  <span className="coins">
    <CoinStack />
    {value.toLocaleString('da-DK')}
  </span>
)
export const Primary = ({ children, arrow = true, ...props }) => (
  <button className={'primary' + (arrow ? ' forward' : '')} {...props}>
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
  const coins = displayedGold(p)
  return (
    <header className={coins >= 1000 ? 'bar compact' : 'bar'}>
      <button className="brand" onClick={home} aria-label="Kongerækken, gå til forsiden">
        <Mark />
        Kongerækken
      </button>
      <div className="controls">
        <button
          className="scoreBtn"
          aria-label={coins + ' guldmønter, vis resultater'}
          onClick={() => open('trophies')}
        >
          <Coin value={coins} />
        </button>
        <Circle label="Præstationer og skatte" onClick={() => open('trophies')}>
          <Trophy />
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
export function Portrait({ id, lazy = false }) {
  return (
    <span className="portrait">
      <Art
        className={'face' + (id > 6 ? ' archive' : '')}
        name={id}
        loading={lazy ? 'lazy' : 'eager'}
      />
    </span>
  )
}
export function Stars({ n }) {
  return (
    <span className="stars" role="img" aria-label={n + ' af 3 stjerner'}>
      {[1, 2, 3].map((i) => (
        <Star key={i} size={24} strokeWidth={0} fill="currentColor" className={n >= i ? '' : 'dim'} />
      ))}
    </span>
  )
}
