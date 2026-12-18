import React, { useState, useRef } from 'react'
import {
  ArrowRight,
  CircleHelp,
  BookOpen,
  ChevronDown,
  Check,
  RotateCcw,
  BookA,
  Lightbulb,
  Trophy,
  Star,
} from 'lucide-react'
import { art, Art, Portrait, Kicker, Stars, Primary, Coin } from './UI'
import { getRuler, total } from './content'
import { games } from './Games'
import { starsFor, gold, sum, calculate } from './progress'
import { instructions, extraInstructions } from './knowledge'
import bonusGames from './content/bonus'
import './game.css'
export function taskFor(run) {
  return run.bonus ? bonusGames[run.id] : getRuler(run.id).tasks[run.step]
}
export function Challenge({ r, run, onWin, onMiss, onHelp, dictionary }) {
  const t = taskFor(run),
    Game = games[t.kind],
    gorm = r.id === 1
  const [error, setError] = useState(''),
    [nonce, restart] = useState(0),
    [helpOpen, showHelp] = useState(run.help)
  const background = useRef(null)
  const penalty = calculate(run.misses, false) - calculate(run.misses, true)
  const scrollToNotice = () =>
    requestAnimationFrame(() =>
      document.querySelector('.message')?.scrollIntoView({ block: 'nearest' })
    )
  function miss(msg) {
    onMiss()
    setError(msg)
    if (['order', 'pick', 'sort', 'pair', 'cipher', 'dial'].includes(t.kind)) {
      background.current.open = true
      requestAnimationFrame(() => background.current?.scrollIntoView({ block: 'nearest' }))
    }
    scrollToNotice()
  }
  const assists = (
    <button
      className="helper"
      aria-expanded={helpOpen}
      aria-controls="help"
      onClick={() => {
        showHelp(!helpOpen)
        if (!helpOpen) scrollToNotice()
      }}
    >
      <CircleHelp />
      {helpOpen ? 'Skjul hjælp' : 'Hjælp'}
    </button>
  )
  const status = (
    <div className="message">
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <div id="help" hidden={!helpOpen}>
        <strong>Sådan gør du</strong>
        <p>{run.bonus ? extraInstructions[r.id] : instructions[t.kind]}</p>
        {run.help && (
          <p id="hint" role="status">
            <b>Spor</b> · {t.hint}
          </p>
        )}
        <div className="helpActions">
          <button onClick={dictionary}>
            <BookA />
            Ordbog
          </button>
          {!run.help && (
            <button onClick={onHelp}>
              <Lightbulb />
              Vis spor{penalty > 0 ? ' · −' + penalty + ' mønter' : ''}
            </button>
          )}
        </div>
      </div>
    </div>
  )
  return (
    <main
      className={'playScreen ' + (gorm ? 'jelling ' : '') + 'game-' + t.kind}
      style={{ '--land': 'url("' + art('land' + r.land) + '")' }}
    >
      <aside className="chapter">
        {gorm ? (
          <Art name="phone2" className="scene" />
        ) : (
          <>
            <Art name={'land' + r.land} className="scene" />
            <Art name={r.id} className={'sceneKing' + (r.id > 6 ? ' archive' : '')} />
          </>
        )}
        <div className="setting">
          <Kicker>
            {r.era} <span>{r.years}</span>
          </Kicker>
          <h2>{r.name}</h2>
          <p>{r.intro}</p>
        </div>
      </aside>
      <div className="board">
        <Kicker>
          {r.name}
          <span>{run.bonus ? 'Bonus' : run.step + 1 + ' / 2'}</span>
        </Kicker>
        <h1>{t.title}</h1>
        <p className="prompt">{t.prompt}</p>
        <details ref={background} className="context" open={t.kind === 'runes'}>
          <summary>
            <BookOpen />
            {t.contextTitle || 'Baggrund'}
            <ChevronDown className="expand" />
          </summary>
          <div className="contextBody">
            <p>{t.context}</p>
            {t.kind !== 'runes' && (
              <div className="references">
                <button onClick={dictionary}>
                  <BookA />
                  Slå ord op
                </button>
                <details className="miniBio">
                  <summary>
                    Om {r.name} <ChevronDown size={16} />
                  </summary>
                  <p>{r.intro}</p>
                  <p>{r.legacy}</p>
                </details>
              </div>
            )}
          </div>
        </details>
        {status}
        <div
          className="game"
          onClickCapture={() => {
            if (error) setError('')
          }}
        >
          <Game
            key={nonce}
            id={r.id}
            task={t}
            help={run.help}
            assists={assists}
            win={onWin}
            miss={miss}
          />
          {t.kind !== 'cipher' && (
            <div className="helpers">
              {assists}
              {!['bonus', 'chain', 'seal'].includes(t.kind) && (
                <button
                  className="helper"
                  onClick={() => {
                    restart((n) => n + 1)
                    setError('')
                  }}
                >
                  <RotateCcw />
                  Forfra
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
export function Fact({ r, result, proceed }) {
  const t = taskFor(result)
  const last = !!result.step || result.bonus
  return (
    <main className="story factScreen">
      <div className="storyContent">
        <Kicker>{result.bonus ? 'Bonus klaret' : r.name}</Kicker>
        <div className="prize">
          <Art name={'r' + r.id} />
        </div>
        <h1>{last && !result.bonus ? r.relic : t.title}</h1>
        <div className="won">
          <Check />
          {result.bonus ? 'Bonusspil' : last ? 'Skat fundet' : 'Opgave løst'}
          <Coin value={result.earned} />
        </div>
        <p>{t.fact}</p>
        {!!result.unlocked?.length && (
          <div className="badgeWon">
            <Trophy />
            Ny bedrift · {result.unlocked.join(' · ')}
          </div>
        )}
        {last && !result.bonus && (
          <details className="more">
            <summary>Danmark i din tid</summary>
            <p>{r.legacy}</p>
          </details>
        )}
        <Primary onClick={proceed}>
          {result.bonus
            ? 'Tilbage til rejsen'
            : !last
              ? 'Næste opgave'
              : r.id === total
                ? 'Se dit resultat'
                : 'Giv kronen videre'}
        </Primary>
      </div>
    </main>
  )
}
export function Succession({ r, result, start, finish, bonus, p }) {
  const next = getRuler(r.id + 1),
    score = result.points + result.earned
  const name = next?.name.split(' ')[0]
  return (
    <main className="story succession">
      <div className="storyContent">
        <div className="passing">
          <Portrait id={r.id} />
          {next && (
            <>
              <ArrowRight />
              <Portrait id={next.id} />
            </>
          )}
        </div>
        <Kicker>
          {next ? ([16, 26].includes(r.id) ? 'Tilbage i tiden' : 'Tronskifte') : 'Alle 54 regenter'}
        </Kicker>
        <h1>{next ? next.name : 'Fra Gorm til i dag'}</h1>
        <p>{r.transition}</p>
        {next ? (
          <div className="summaryScore">
            <Stars n={starsFor(score)} />
            <div className="purse">
              <Coin value={score} />
            </div>
          </div>
        ) : (
          <div className="finalScore summaryScore">
            <div>54 skatte · {sum(p.stars)} af 162 stjerner</div>
            <div className="purse">
              <Coin value={gold(p)} />
            </div>
          </div>
        )}
        {result.previous > 0 && (
          <div className="highscore">
            {score > result.previous ? 'Ny rekord' : 'Bedste resultat · ' + result.previous + ' mønter'}
          </div>
        )}
        <Primary onClick={next ? () => start(next.id) : finish}>
          {next ? 'Spil som ' + name : 'Se dine skatte'}
        </Primary>
        {bonusGames[r.id] && (
          <button className="bonusLink" onClick={bonus}>
            <Star />
            Bonusspil · {bonusGames[r.id].title}
          </button>
        )}
      </div>
    </main>
  )
}
