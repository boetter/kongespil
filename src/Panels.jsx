import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Home,
  List,
  BookA,
  Star,
  ChevronDown,
  Trophy,
  GraduationCap,
  Search,
  Check,
  Lock,
  Info,
  ExternalLink,
  X,
} from 'lucide-react'
import { lookup, nearbyTerms } from './knowledge'
import { Mark, art, Art, Portrait, Kicker, Stars, Primary, Coin, Circle } from './UI'
import { rulers, getRuler, total, eras } from './content'
import reading from './content/reading'
import bonusGames from './content/bonus'
import { shuffled, badges, frontier, displayedGold, sum } from './progress'
import { play } from './sounds'
import './panels.css'
const stages = {
  1: 'Runesten og ringborge fortæller om en kongemagt, der kunne samle arbejdskraft fra store områder. Havet bandt handelspladser og kongeriger sammen.',
  8: 'Stenkirker skyder op i landsbyerne. Præster og munke bliver blandt de få, der kan skrive breve og aftaler på latin. Kongens sønner må stadig vælges på tinget.',
  16: 'Kongen får indtægter fra både jord og handel. Nye købstæder vokser frem, og landskabernes love bliver skrevet ned på dansk.',
  24: 'Kronen sætter dele af riget i pant. I en periode står landet uden konge. Andre magthavere opkræver skatterne, mens pesten når Norden omkring 1350.',
  29: 'Danmark, Norge og Sverige får en fælles regent, men beholder hver deres love. Handelen med korn, fisk og klæde giver købmændene ved Østersøen indflydelse.',
  36: 'Med reformationen i 1536 overtager kronen store dele af kirkens jord. Trykte bøger og gudstjenester på dansk bringer det skrevne ord tættere på menigheden.',
  40: 'Efter 1660 samler kongen magten. Embedsmænd kortlægger marker og tæller folk. Danmark-Norge opbygger kolonier og deltager i den transatlantiske slavehandel.',
  47: 'Grundloven af 1849 deler magten. Kun en del af befolkningen har valgret. Jernbaner og fabrikker ændrer arbejdet, og flere flytter fra landet til byerne.',
  51: 'Valgretten udvides i 1915. Krige, velfærdsstat, europæisk samarbejde og nye forhold mellem Danmark, Grønland og Færøerne præger det moderne kongerige.',
}
const gaps = { 28: '1332–1340 · Otte år uden konge', 37: '1533–1534 · Riget uden konge' }
function Timeline({ p, inspect }) {
  const [q, setQ] = useState(''),
    [era, setEra] = useState(0)
  const found = rulers.filter(
    (r) =>
      (!era || getRuler(era).era === r.era) &&
      (r.name + ' ' + r.years + ' ' + r.era + ' ' + r.relic)
        .toLocaleLowerCase('da')
        .includes(q.trim().toLocaleLowerCase('da'))
  )
  return (
    <>
      <Kicker>Fra Gorm til i dag</Kicker>
      <h1>Kongerækken</h1>
      <div className="search">
        <Search size={20} />
        <input
          aria-label="Søg regent, årstal eller skat"
          type="search"
          placeholder="Søg i kongerækken"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select aria-label="Vælg periode" value={era} onChange={(e) => setEra(+e.target.value)}>
          <option value="0">Alle perioder</option>
          {eras.map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <p className="tip">Vælg et portræt for at læse historien eller spille igen.</p>
      <div className="roll">
        {found.map((r) => (
          <React.Fragment key={r.id}>
            {stages[r.id] && (
              <div className="era" style={{ '--land': 'url("' + art('land' + r.land) + '")' }}>
                <h2>{r.era}</h2>
                <p>{stages[r.id]}</p>
              </div>
            )}
            {gaps[r.id] && <div className="gap">{gaps[r.id]}</div>}
            <button className="row" onClick={() => inspect(r.id)}>
              <small>{r.id}</small>
              <Portrait id={r.id} lazy />
              <span>
                {r.name}
                <small>{r.years}</small>
              </span>
              {p.scores[r.id] ? (
                <Stars n={p.stars[r.id]} />
              ) : r.id > frontier(p) ? (
                <Lock size={15} />
              ) : (
                <ChevronRight />
              )}
            </button>
          </React.Fragment>
        ))}
      </div>
      {!found.length && <p>Ingen træffere. Prøv et andet navn eller en anden periode.</p>}
    </>
  )
}
function Biography({ p, inspect, person: r, select, startBonus }) {
  const locked = r.id > frontier(p)
  return (
    <div className="bio">
      <Kicker>{r.era}</Kicker>
      <div className="cycle">
        <Circle label="Forrige regent" disabled={r.id === 1} onClick={() => inspect(r.id - 1)}>
          <ChevronLeft />
        </Circle>
        <Portrait id={r.id} />
        <Circle label="Næste regent" disabled={r.id === total} onClick={() => inspect(r.id + 1)}>
          <ChevronRight />
        </Circle>
      </div>
      <h1>{r.name}</h1>
      <h3>{r.years}</h3>
      <p>{r.intro}</p>
      <p>{r.legacy}</p>
      <p>{r.transition}</p>
      <details className="review">
        <summary>
          Baggrund for opgaverne <ChevronDown size={17} />
        </summary>
        {[...r.tasks, ...(bonusGames[r.id] ? [bonusGames[r.id]] : [])].map((task) => (
          <div key={task.title}>
            <h3>{task.title}</h3>
            <p>{task.context}</p>
            <p>{task.fact}</p>
          </div>
        ))}
      </details>
      {p.scores[r.id] && (
        <>
          <Stars n={p.stars[r.id]} />
          <div className="treasure">
            <Art className="relic" name={'r' + r.id} />
            {r.relic}
          </div>
        </>
      )}
      {locked ? (
        <p className="tip">
          Spilles efter {getRuler(r.id - 1).name}. Du kan allerede læse om alle regenter.
        </p>
      ) : (
        <Primary onClick={() => select(r.id)}>Gå til regenten</Primary>
      )}
      {p.scores[r.id] && bonusGames[r.id] && (
        <button className="bonusLink" onClick={() => startBonus(r.id)}>
          <Star fill="currentColor" />
          Bonus · {bonusGames[r.id].title}
        </button>
      )}
      <a className="source" href={reading[r.id - 1]} target="_blank" rel="noreferrer">
        Listens henvisning til Danmarkshistorien <ExternalLink size={15} />
      </a>
    </div>
  )
}
function Trophies({ p, inspect, startBonus }) {
  const [tab, set] = useState(0)
  const count = Object.keys(p.scores).length
  const earned = badges(p)
  return (
    <>
      <Kicker>
        {count} af {total} regenter
      </Kicker>
      <h1>Skatkammeret</h1>
      <div className="totals">
        <Coin value={displayedGold(p)} />
        <span>
          <Star fill="currentColor" />
          {sum(p.stars)} / 162
        </span>
      </div>
      <div className="tabs">
        {['Bedrifter', 'Samling', 'Bonusspil'].map((t, i) => (
          <button key={i} aria-pressed={tab === i} onClick={() => set(i)}>
            {t}
          </button>
        ))}
      </div>
      {tab === 0 && (
        <div>
          {earned.map(([name, detail, done, icon], i) => (
            <div className="row" key={name}>
              <Art name={icon} className={'award ' + (done ? '' : 'dim')} />
              <span>
                {name}
                <small>{detail}</small>
              </span>
              {done ? <Check size={19} /> : <Lock size={16} />}
            </div>
          ))}
        </div>
      )}
      {tab === 1 && (
        <>
          {!count ? (
            <p className="tip">Gennemfør begge opgaver hos en regent for at få den første skat.</p>
          ) : (
            <div className="collection">
              {rulers
                .filter((r) => p.scores[r.id])
                .map((r) => (
                  <button key={r.id} onClick={() => inspect(r.id)}>
                    <Art name={'r' + r.id} className="relic" loading="lazy" />
                    {r.relic}
                  </button>
                ))}
            </div>
          )}
        </>
      )}
      {tab === 2 && (
        <>
          <p className="tip">Klar regentens to opgaver for at åbne et bonusspil.</p>
          {Object.entries(bonusGames).map(([id, t]) => (
            <button
              className="row"
              key={id}
              onClick={() => (p.scores[id] ? startBonus(+id) : inspect(+id))}
            >
              <Portrait id={+id} />
              <span>
                {t.title}
                <small>{getRuler(+id).name}</small>
              </span>
              {p.bonus[id] ? (
                <Coin value={p.bonus[id]} />
              ) : p.scores[id] ? (
                <ChevronRight />
              ) : (
                <Lock size={16} />
              )}
            </button>
          ))}
        </>
      )}
    </>
  )
}
function Practice({ p, record, close }) {
  const [round, reroll] = useState(draw)
  const [index, next] = useState(0),
    [choice, setChoice] = useState(0),
    [hits, score] = useState(0)
  function draw() {
    // Exclude parallel and interrupted successions in this direct-recall mode.
    const candidates = rulers.filter((r) => ![15, 16, 17, 25, 26, 27, 30, total].includes(r.id))
    const history = candidates.filter((r) => r.id <= frontier(p))
    const pool = history.length >= 5 ? history : candidates.slice(0, 7)
    return shuffled(pool)
      .slice(0, 5)
      .map((r) => ({
        r,
        options: shuffled([
          r.id + 1,
          ...shuffled(pool.map((x) => x.id).filter((k) => k !== r.id && k !== r.id + 1)).slice(0, 2),
        ]),
      }))
  }
  if (index === 5)
    return (
      <>
        <Art name="laurel" className="wreath" />
        <h1>{hits} af 5 rigtige</h1>
        <p>Din rekord er {p.record} af 5.</p>
        <Primary
          onClick={() => {
            reroll(draw())
            next(0)
            setChoice(0)
            score(0)
          }}
        >
          Spil igen
        </Primary>
        <button className="plain" onClick={close}>
          Tilbage til rejsen
        </button>
      </>
    )
  const { r, options } = round[index]
  function guess(n) {
    const ok = n === r.id + 1
    const result = hits + Number(ok)
    setChoice(n)
    score(result)
    play(ok ? 'win' : 'bad')
    if (index === 4) record(result)
  }
  return (
    <div className="train">
      <Kicker>Træning · {index + 1} / 5</Kicker>
      <Portrait id={r.id} />
      <h1>Hvem fulgte efter {r.name}?</h1>
      <div className="candidates">
        {options.map((n) => (
          <button
            disabled={!!choice}
            onClick={() => guess(n)}
            key={n}
            className={choice ? (n === r.id + 1 ? 'yes' : n === choice ? 'no' : '') : ''}
          >
            <Portrait id={n} />
            {getRuler(n).name}
          </button>
        ))}
      </div>
      {choice ? (
        <>
          <h3>{choice === r.id + 1 ? 'Rigtigt!' : 'Det var ' + getRuler(r.id + 1).name}</h3>
          <p>{r.transition}</p>
          <Primary
            onClick={() => {
              next(index + 1)
              setChoice(0)
            }}
          >
            {index === 4 ? 'Se resultat' : 'Næste regent'}
          </Primary>
        </>
      ) : (
        <>
          <p className="tip">Vælg et portræt. Din træning påvirker ikke dine mønter.</p>
          <details key={r.id} className="review">
            <summary>
              Læs om tronskiftet <ChevronDown size={17} />
            </summary>
            <p>{r.transition}</p>
          </details>
        </>
      )}
    </div>
  )
}
function Dictionary({ near }) {
  const [query, setQuery] = useState('')
  const entries = lookup(query)
  const related = query.trim() ? [] : nearbyTerms(JSON.stringify(near))
  const other = entries.filter((entry) => !related.includes(entry))
  const explain = ({ word, meaning }) => (
    <details key={word} className="term" open={query.trim() !== '' && entries.length === 1}>
      <summary>
        {word}
        <ChevronDown size={18} />
      </summary>
      <p>{meaning}</p>
    </details>
  )
  return (
    <article className="dictionary">
      <Kicker>Danmarkshistorien</Kicker>
      <h1>Ordbog</h1>
      <div className="search">
        <Search size={20} />
        <input
          aria-label="Søg i ordbogen"
          type="search"
          placeholder="Søg på fx ting eller brudsølv"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      {related.length > 0 && (
        <>
          <h2>Ord fra kapitlet</h2>
          {related.map(explain)}
        </>
      )}
      <h2>
        {query.trim() ? 'Søgeresultater' : 'Flere historiske ord'} <span>{other.length}</span>
      </h2>
      {other.map(explain)}
      {!entries.length && <p>Ingen ord fundet. Prøv begyndelsen af ordet eller et andet søgeord.</p>}
    </article>
  )
}

function Guide() {
  return (
    <article>
      <h1>Sådan spiller du</h1>
      <p>
        Du begynder som Gorm. Løs to opgaver, find en skat og giv kronen videre. Vælg Vis alle på
        forsiden for at springe tilbage eller læse om kommende regenter.
      </p>
      <h2>Når du er i tvivl</h2>
      <p>
        Åbn Baggrund ved en opgave for at få de historiske oplysninger, du skal bruge. Hjælp forklarer,
        hvordan du spiller. I Ordbog finder du ord fra dit kapitel og kan søge i alle forklaringerne.
        Alle tre dele er gratis og virker offline.
      </p>
      <h2>Mønter og stjerner</h2>
      <p>
        Du får op til 100 guldmønter pr. opgave. Et forkert forsøg koster 10, og et ekstra spor koster
        op til 15. Du får altid mindst 50 for en løst opgave. Prisen står på knappen Vis spor.
      </p>
      <p>
        200 mønter giver tre stjerner. Fra 160 får du to, og resten giver én. Din bedste samlede score
        hos hver regent tæller. Du kan forbedre den ved at spille igen.
      </p>
      <p>
        Fem regenter gemmer på et bonusspil til op til 100 ekstra mønter hver. Se dem i skatkammeret.
      </p>
      <h2>På din egen enhed</h2>
      <p>
        Spillet gemmer gennemførte opgaver og resultater i denne browser. Vælg fortsæt på forsiden for
        at vende tilbage til opgavens start. Begynder du hos en anden regent eller i et bonusspil,
        afløser det din ufærdige runde. Når browserens lokale data slettes, forsvinder din fremgang.
      </p>
      <p>
        På et websted med HTTPS kan du føje spillet til hjemmeskærmen. Når hele spillet er hentet, kan
        det også åbnes uden net i browsere med offlineunderstøttelse.
      </p>
    </article>
  )
}
function Sources() {
  return (
    <article>
      <h1>Historien bag</h1>
      <p>
        Rækkefølgen bygger på tabellen i <i>Kongerækken.docx</i>. Spillet begynder med Gorm, selv om vi
        kender navne på tidligere danske konger. Frederik 10. blev konge den 14. januar 2024.
      </p>
      <h2>Når årstal overlapper</h2>
      <p>
        Gorms første regeringsår er ukendt. Svend Estridsens dødsår er omdiskuteret. Her er brugt 1076.
        Svend Grathe og Knud 5. var rivaler. Valdemar den Store står ved 1157, da han blev enekonge.
      </p>
      <p>
        Christoffer 2. vendte tilbage efter Valdemar 3. I 1332–1340 og 1533–1534 stod riget uden konge.
        Erik af Pommern blev valgt i 1396 og regerede først uden Margrethe 1. fra 1412.
      </p>
      <h2>Billeder og fortælling</h2>
      <p>
        Portrætter, genstande og landskaber er AI-tegnede fortolkninger. De ældste regenters udseende er
        ukendt. Runerne på billederne af stenene er dekorative. Spillets talgåder og scener er
        dramatiserede.
      </p>
      <h2>Læs videre</h2>
      <p>
        Ved hvert portræt finder du en ældre henvisning fra listen. De links kan være flyttet. De
        supplerende historiske oplysninger er ikke alle efterprøvet i eksterne kilder.
      </p>
      <ul>
        <li>
          <a href="https://danmarkshistorien.lex.dk/" rel="noreferrer" target="_blank">
            Danmarkshistorien på Lex
          </a>{' '}
          om perioder og regenter
        </li>
        <li>
          <a href="https://natmus.dk/" rel="noreferrer" target="_blank">
            Nationalmuseet
          </a>{' '}
          om Jelling og ringborgene
        </li>
        <li>
          <a href="https://www.ft.dk/" rel="noreferrer" target="_blank">
            Folketinget
          </a>{' '}
          om Grundloven og demokratiet
        </li>
        <li>
          <a href="https://www.kongehuset.dk/" rel="noreferrer" target="_blank">
            Kongehuset
          </a>{' '}
          om tronskiftet i 2024
        </li>
      </ul>
    </article>
  )
}
export default function Panels({ panel, near, open, close, p, home, select, startBonus, record }) {
  const [person, inspect] = useState(typeof panel === 'number' ? panel : null)
  const ref = useRef(null),
    previousScroll = useRef(0)
  function remember(n) {
    previousScroll.current = ref.current.scrollTop
    inspect(n)
  }
  useEffect(() => {
    const el = ref.current
    el.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      el.close()
    }
  }, [])
  useEffect(() => {
    ref.current.scrollTop = person ? 0 : previousScroll.current
    ref.current.querySelector('.closePanel').focus({ preventScroll: true })
    if (!person) previousScroll.current = 0
  }, [panel, person])
  function back() {
    if (typeof panel === 'number') close()
    else if (person) inspect(null)
    else if (panel === 'menu') close()
    else open('menu')
  }
  return (
    <dialog
      ref={ref}
      aria-label="Spilmenu"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
    >
      <section className="panel">
        <div className="panelBar">
          <button className="plain" onClick={panel === 'menu' ? home : back}>
            {panel === 'menu' ? (
              <>
                <Home size={21} />
                Forside
              </>
            ) : (
              <>
                <ArrowLeft size={21} />
                {person ? 'Tilbage' : 'Menu'}
              </>
            )}
          </button>
          <Circle label="Luk" className="closePanel round" onClick={close}>
            <X />
          </Circle>
        </div>
        <div className="panelBody">
          <div hidden={!!person}>
            {panel === 'menu' && (
              <div className="menu">
                <Mark className="regalia" />
                <h1>Kongerækken</h1>
                <div className="menuList">
                  {[
                    ['timeline', List, 'Hele kongerækken'],
                    ['dictionary', BookA, 'Ordbog'],
                    ['trophies', Trophy, 'Skatkammeret'],
                    ['train', GraduationCap, 'Træn rækkefølgen'],
                    ['guide', Info, 'Sådan spiller du'],
                    ['sources', BookOpen, 'Historien og kilderne'],
                  ].map(([key, Icon, label]) => (
                    <button key={key} className="row" onClick={() => open(key)}>
                      <Icon />
                      <span>{label}</span>
                      <ChevronRight size={20} />
                    </button>
                  ))}
                </div>
                <Primary onClick={close} arrow={false}>
                  Tilbage til spillet
                </Primary>
              </div>
            )}
            {panel === 'timeline' && <Timeline p={p} inspect={remember} />}
            {panel === 'trophies' && <Trophies p={p} inspect={remember} startBonus={startBonus} />}
            {panel === 'train' && <Practice p={p} record={record} close={close} />}
            {panel === 'guide' && <Guide />}
            {panel === 'dictionary' && <Dictionary near={near} />}
            {panel === 'sources' && <Sources />}
          </div>
          {person && (
            <Biography
              person={getRuler(person)}
              p={p}
              select={select}
              inspect={inspect}
              startBonus={startBonus}
            />
          )}
        </div>
      </section>
    </dialog>
  )
}
