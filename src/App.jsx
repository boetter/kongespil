import React, { useEffect, useState } from 'react'
import Home from './Home'
import { Challenge, Fact, Succession, taskFor } from './Scenes'
import Panels from './Panels'
import { read, key, frontier, calculate, makeRun, complete, badges } from './progress'
import { getRuler } from './content'
import { Header } from './UI'
import { play, soundOn } from './sounds'
export default function App() {
  const [p, save] = useState(read)
  const [id, select] = useState(() => p.run?.id || frontier(p))
  const [screen, show] = useState('home'),
    [panel, setPanel] = useState(null),
    [result, setResult] = useState(null)
  const [storage, writable] = useState(true)
  const r = getRuler(id)
  useEffect(() => {
    soundOn(p.sound)
    try {
      localStorage.setItem(key, JSON.stringify(p))
    } catch {
      writable(false)
    }
  }, [p])
  useEffect(() => {
    if (!panel) {
      window.scrollTo(0, 0)
      document.querySelector('main')?.setAttribute('tabindex', '-1')
      document.querySelector('main')?.focus({ preventScroll: true })
    }
  }, [id, screen])
  function open(name) {
    if (name) play()
    setPanel(name)
  }
  function home(n = p.run?.id || frontier(p)) {
    select(n)
    show('home')
    open(null)
  }
  function choose(n) {
    play()
    if (n > frontier(p) || (n === id && screen === 'home')) setPanel(n)
    else home(n)
  }
  function start(n, isBonus = false) {
    const resume = p.run?.id === n && p.run.bonus === isBonus
    const run = resume ? p.run : makeRun(n, isBonus)
    play('pick')
    select(n)
    save({ ...p, run })
    show('play')
    open(null)
  }
  function win() {
    const run = p.run
    if (!run) return
    const earned = calculate(run.misses, run.help)
    const result = { ...run, earned, previous: run.bonus ? p.bonus[id] : p.scores[id] }
    setResult(result)
    if (run.step === 0 && !run.bonus) save({ ...p, run: { ...makeRun(id), step: 1, points: earned } })
    else {
      const next = complete(p, run, earned)
      const before = badges(p)
      const unlocked = badges(next)
        .filter((entry, i) => entry[2] && !before[i][2])
        .map((b) => b[0])
      setResult({ ...result, unlocked })
      save(next)
    }
    play('win')
    show('fact')
  }
  function proceed() {
    if (result.bonus) {
      home(frontier(p))
      return
    }
    if (result.step) {
      play('royal')
      show('succession')
    } else {
      play()
      show('play')
    }
  }
  function miss() {
    play('bad')
    save((prev) => ({ ...prev, run: { ...prev.run, misses: prev.run.misses + 1 } }))
  }
  function hint() {
    play()
    save({ ...p, run: { ...p.run, help: true } })
    requestAnimationFrame(() => document.querySelector('#hint')?.scrollIntoView({ block: 'nearest' }))
  }
  function toggle() {
    soundOn(!p.sound)
    play('pick')
    save({ ...p, sound: !p.sound })
  }
  const finish = () => {
    home()
    open('trophies')
  }
  return (
    <>
      <Header p={p} open={open} home={() => home()} toggle={toggle} />
      {screen === 'home' && (
        <Home
          r={r}
          p={p}
          select={choose}
          open={open}
          start={(n) => start(n, p.run?.id === n && p.run.bonus)}
        />
      )}
      {screen === 'play' && (
        <Challenge
          key={id + '-' + p.run.step + '-' + p.run.bonus}
          r={r}
          run={p.run}
          onWin={win}
          onMiss={miss}
          onHelp={hint}
          dictionary={() => open('dictionary')}
        />
      )}
      {screen === 'fact' && <Fact r={r} result={result} proceed={proceed} />}
      {screen === 'succession' && (
        <Succession
          p={p}
          r={r}
          result={result}
          start={start}
          finish={finish}
          bonus={() => start(id, true)}
        />
      )}
      {panel && (
        <Panels
          panel={panel}
          near={
            screen === 'play'
              ? [r.intro, r.legacy, taskFor(p.run)]
              : screen === 'fact'
                ? [r.legacy, taskFor(result)]
                : [r.intro, r.legacy, r.transition]
          }
          p={p}
          open={open}
          close={() => open(null)}
          home={() => home()}
          select={home}
          startBonus={(n) => start(n, true)}
          record={(n) => save({ ...p, record: Math.max(p.record, n) })}
        />
      )}
      {!storage && (
        <div className="storage" role="status">
          Browseren kan kun gemme denne runde, mens spillet er åbent.
        </div>
      )}
    </>
  )
}
