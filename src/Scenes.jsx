import React, { useState } from 'react'
import { ArrowRight, CircleHelp, BookOpen, ChevronDown, Check, RotateCcw } from 'lucide-react'
import { art, Art, Portrait, Kicker, Stars, Primary, Coin } from './UI'
import { getRuler, total } from './content'
import { games } from './Games'
import { starsFor, gold, sum } from './progress'
import bonusGames from './content/bonus'
import './game.css'
export function taskFor(run) {
  return run.bonus ? bonusGames[run.id] : getRuler(run.id).tasks[run.step]
}
export function Challenge({ r, run, onWin, onMiss, onHelp }) {
  const t = taskFor(run),
    Game = games[t.kind],
    gorm = r.id === 1
  const [error, setError] = useState(''),
    [nonce, restart] = useState(0)
  function miss(msg) {
    onMiss()
    setError(msg)
    requestAnimationFrame(() =>
      document.querySelector('.message .error')?.scrollIntoView({ block: 'nearest' })
    )
  }
  const [hintShown, setHint] = useState(run.help)
  const assists = (
    <button
      className="helper"
      aria-expanded={hintShown}
      onClick={() => {
        setHint(!hintShown)
        if (!hintShown) onHelp()
      }}
    >
      <CircleHelp />
      {hintShown ? 'Skjul hjælp' : run.help ? 'Vis hjælp' : 'Hjælp'}
    </button>
  )
  const status = (
    <div className="message" aria-live="polite">
      {error && <p className="error">{error}</p>}
      {hintShown && <p id="hint">{t.hint}</p>}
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
            <Art name={r.id} className="sceneKing" />
          </>
        )}
        <div className="setting">
          <Kicker>{r.era}</Kicker>
          <h2>{r.name}</h2>
          <div className="period">{r.years}</div>
          <p>{r.intro}</p>
        </div>
      </aside>
      <div className="board">
        <Kicker>
          {r.name}
          <span>·</span>
          {run.bonus ? 'Bonus' : run.step + 1 + ' / 2'}
        </Kicker>
        <h1>{t.title}</h1>
        {gorm ? (
          <div className="stoneSpace" />
        ) : (
          <div className="stageArt">
            <Art name={'r' + r.id} />
          </div>
        )}
        {!gorm && !run.bonus && (
          <details className="prologue" open={run.step === 0}>
            <summary>
              <BookOpen size={16} />
              {r.years} <ChevronDown size={16} />
            </summary>
            <p>{run.step === 0 ? r.intro : r.legacy}</p>
          </details>
        )}
        <p className="prompt">{t.prompt}</p>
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
            <Art name="trophy" />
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
          <Portrait id={r.id} active />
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
          <>
            <Stars n={starsFor(score)} />
            <div className="purse">
              <Coin value={score} />
            </div>
          </>
        ) : (
          <div className="finalScore">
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
        <div className="flourish">
          <i />
        </div>
        <Primary onClick={next ? () => start(next.id) : finish}>
          {next ? 'Spil som ' + name : 'Se dine skatte'}
        </Primary>
        {bonusGames[r.id] && (
          <button className="bonusLink" onClick={bonus}>
            <Art name="star" />
            Bonusspil · {bonusGames[r.id].title}
          </button>
        )}
      </div>
    </main>
  )
}
