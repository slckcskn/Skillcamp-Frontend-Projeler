import { HandIcon } from './components'
import { CHOICES, formatScore } from './game'

// GitHub bağlantını buraya yaz.
const GITHUB_URL = 'https://github.com/slckcskn/Skillcamp-Frontend-Projeler/tree/main/rps-game'

const STEPS = [-3, -2, -1, 0, 1, 2, 3]

const ORBIT = [
  { type: 'tas', className: 'float-1 border-pop-orange', style: { left: '50%', top: '5%' } },
  { type: 'kagit', className: 'float-2 border-pop-mint', style: { left: '11.03%', top: '72.5%' } },
  { type: 'makas', className: 'float-3 border-pop-pink', style: { left: '88.97%', top: '72.5%' } },
]

const ORB_VARIANTS = {
  player: {
    idle: 'duel-orb-player h-24 w-24 border-pop-mint sm:h-44 sm:w-44',
    winner: 'duel-orb-player h-32 w-32 border-pop-mint winner-orb-mint sm:h-56 sm:w-56',
    loser: 'duel-orb-player h-16 w-16 border-pop-mint loser-orb sm:h-24 sm:w-24',
    draw: 'duel-orb-player h-24 w-24 border-pop-mint draw-orb sm:h-44 sm:w-44',
  },
  cpu: {
    idle: 'duel-orb-cpu h-24 w-24 border-pop-pink sm:h-44 sm:w-44',
    winner: 'duel-orb-cpu h-32 w-32 border-pop-pink winner-orb-pink sm:h-56 sm:w-56',
    loser: 'duel-orb-cpu h-16 w-16 border-pop-pink loser-orb sm:h-24 sm:w-24',
    draw: 'duel-orb-cpu h-24 w-24 border-pop-pink draw-orb sm:h-44 sm:w-44',
  },
}

const LABEL_BASE =
  'relative z-20 rounded-full px-3.5 py-1 font-display text-xs font-bold tracking-wider transition-all sm:px-4 sm:text-sm'

const LABELS = {
  player: {
    idle: 'bg-pop-mint/20 text-pop-mint',
    winner: 'scale-110 bg-pop-mint text-plum-deep shadow-lg',
    loser: 'bg-pop-mint/10 text-pop-mint/45',
  },
  cpu: {
    idle: 'bg-pop-pink/20 text-pop-pink',
    winner: 'scale-110 bg-pop-pink text-white shadow-lg',
    loser: 'bg-pop-pink/10 text-pop-pink/45',
  },
}

const OUTCOME = {
  1: { label: 'KAZANDIN +1', className: 'bg-pop-mint text-plum-deep ring-4 ring-pop-mint/30' },
  '-1': { label: 'KAYBETTİN -1', className: 'bg-pop-pink text-white ring-4 ring-pop-pink/30' },
  0: { label: 'BERABERE', className: 'bg-white/15 text-white' },
}

export function StartScreen({ onStart }) {
  return (
    <div className="start-bg relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-8 sm:px-6 sm:py-10">
      <div
        className="blob-shape-1 pointer-events-none absolute -left-20 -top-20 h-64 w-64 bg-pop-orange/20 blur-3xl sm:-left-24 sm:-top-24 sm:h-80 sm:w-80"
        aria-hidden="true"
      />
      <div
        className="blob-shape-2 pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 bg-pop-mint/15 blur-3xl sm:-bottom-24 sm:-right-24 sm:h-96 sm:w-96"
        aria-hidden="true"
      />

      <div
        className="relative mb-10 flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
        role="img"
        aria-label="Taş, kağıt ve makas ellerinden oluşan çember"
      >
        <div className="orbit-ring absolute inset-2 rounded-full border-4 border-dashed border-pop-gold/30" />
        <div className="absolute inset-10 rounded-full border border-white/10 bg-plum-soft/60 shadow-inner" />

        <div className="z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-plum-deep bg-pop-gold shadow-lg sm:h-24 sm:w-24">
          <span className="font-display text-2xl font-bold tracking-tight text-plum-deep sm:text-3xl">
            VS
          </span>
        </div>

        {ORBIT.map((hand) => (
          <div
            key={hand.type}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={hand.style}
          >
            <div
              className={`orb-token flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-4 bg-[#FAF5EA] p-1 sm:h-28 sm:w-28 ${hand.className}`}
            >
              <HandIcon type={hand.type} alt="" className="h-full w-full" />
            </div>
          </div>
        ))}
      </div>

      <h1 className="mb-8 text-center font-display text-3xl font-bold leading-tight tracking-tight text-pop-cream drop-shadow sm:text-6xl">
        {'TAŞ '}
        <span className="text-pop-gold">•</span>
        {' KAĞIT '}
        <span className="text-pop-gold">•</span>
        {' MAKAS'}
      </h1>

      <button
        type="button"
        onClick={onStart}
        className="pill-cta flex cursor-pointer items-center gap-3 px-10 py-4 font-display text-2xl font-bold tracking-wide sm:px-12 sm:py-5 sm:text-3xl"
      >
        OYUNA BAŞLA
      </button>
    </div>
  )
}

function stepClass(value, active) {
  const base =
    'flex h-8 w-8 items-center justify-center rounded-full font-display text-[11px] font-bold transition-all min-[360px]:h-9 min-[360px]:w-9 min-[360px]:text-xs sm:h-10 sm:w-10 sm:text-sm'
  if (!active) return `${base} bg-plum-deep/70 text-white/45`
  if (value > 0) return `${base} scale-110 bg-pop-mint text-plum-deep ring-4 ring-pop-mint/30`
  if (value < 0) return `${base} scale-110 bg-pop-pink text-white ring-4 ring-pop-pink/30`
  return `${base} scale-110 bg-pop-gold text-plum-deep ring-4 ring-pop-gold/30`
}

function DuelSide({ side, hand, state, label }) {
  const mint = side === 'player'
  const isWinner = state === 'winner'
  const labelState = state === 'winner' || state === 'loser' ? state : 'idle'

  return (
    <div className="flex flex-col items-center gap-2.5 sm:gap-3">
      <span className={`${LABEL_BASE} ${LABELS[side][labelState]}`}>{label}</span>

      <div className="relative flex min-h-[124px] items-center justify-center min-[360px]:min-h-[150px] sm:min-h-[240px]">
        {isWinner && (
          <>
            <div
              className={`huzme-glow pointer-events-none absolute -inset-10 rounded-full blur-2xl sm:-inset-20 ${
                mint ? 'bg-pop-mint/35' : 'bg-pop-pink/35'
              }`}
            />
            <div
              className={`pointer-events-none absolute -inset-14 rounded-full sm:-inset-28 ${
                mint ? 'huzme-rays-mint' : 'huzme-rays-pink'
              }`}
            />
          </>
        )}

        <div
          className={`relative z-10 flex items-center justify-center overflow-hidden border-4 ${ORB_VARIANTS[side][state]} ${
            hand ? 'bg-[#FAF5EA] p-1 sm:p-1.5' : 'bg-plum-soft'
          }`}
        >
          {hand ? (
            <HandIcon type={hand} />
          ) : (
            <span
              className="font-display text-3xl font-bold text-white/25 sm:text-4xl"
              aria-hidden="true"
            >
              ?
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export function PlayScreen({ game, countdown, onChoose, onReset }) {
  const { score, history, lastRound, finished } = game
  const revealing = Boolean(lastRound) && !finished
  const playerWon = Boolean(lastRound && lastRound.delta === 1)
  const cpuWon = Boolean(lastRound && lastRound.delta === -1)
  const isDraw = Boolean(lastRound && lastRound.delta === 0)

  const playerState = playerWon ? 'winner' : cpuWon ? 'loser' : isDraw ? 'draw' : 'idle'
  const cpuState = cpuWon ? 'winner' : playerWon ? 'loser' : isDraw ? 'draw' : 'idle'
  const outcome = lastRound ? OUTCOME[lastRound.delta] : null
  const roundNumber = lastRound ? lastRound.round : history.length + 1
  const urgent = countdown <= 3

  return (
    <div className="arcade-bg relative flex min-h-dvh w-full flex-col overflow-x-hidden">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between px-4 py-5 sm:px-8 sm:py-6">
        <header className="flex flex-wrap items-center justify-between gap-2.5 md:flex-nowrap md:gap-3">
          <div className="order-1 rounded-full border-2 border-white/10 bg-plum-soft/90 px-4 py-2 font-display text-sm font-bold sm:px-5 sm:py-2.5 sm:text-base lg:text-lg">
            TUR {roundNumber}
          </div>

          <div
            className="order-3 flex w-full items-center justify-center gap-1 rounded-full border-2 border-white/10 bg-plum-soft/90 px-2.5 py-2 min-[360px]:gap-1.5 min-[360px]:px-3 md:order-2 md:w-auto md:gap-2.5 md:px-4"
            role="img"
            aria-label={`Skor: ${formatScore(score)}`}
          >
            {STEPS.map((value) => (
              <span key={value} className={stepClass(value, score === value)} aria-hidden="true">
                {value > 0 ? `+${value}` : value}
              </span>
            ))}
          </div>

          <div className="order-2 flex items-center gap-2 md:order-3">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border-2 border-pop-gold/40 bg-plum-soft px-3.5 font-display text-xs font-semibold text-pop-gold transition hover:bg-pop-gold hover:text-plum-deep sm:h-11 sm:gap-2 sm:px-4 sm:text-sm"
            >
              <svg
                className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
              </svg>
            </a>
            <button
              type="button"
              onClick={onReset}
              title="Sıfırla"
              aria-label="Oyunu sıfırla"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-white/15 bg-plum-soft text-xl text-white/80 transition hover:border-white/40 hover:text-white sm:h-11 sm:w-11"
            >
              <span aria-hidden="true">↻</span>
            </button>
          </div>
        </header>

        <main
          key={lastRound ? lastRound.round : 'idle'}
          className="flex w-full flex-1 flex-col items-center justify-evenly gap-2 pb-2 pt-3 min-[360px]:pb-6 sm:gap-3 sm:pb-8 sm:pt-4"
        >
          {lastRound ? (
            <div
              role="status"
              className={`duel-pop z-20 rounded-full px-6 py-2 font-display text-base font-bold tracking-wide shadow-xl sm:px-7 sm:py-2.5 sm:text-lg ${outcome.className}`}
            >
              {outcome.label}
            </div>
          ) : (
            <div className="h-9 sm:h-10" aria-hidden="true" />
          )}

          <div className="flex w-full items-center justify-center gap-4 sm:gap-12 lg:gap-16">
            <DuelSide side="player" hand={lastRound?.player} state={playerState} label="SEN" />

            <div className="z-20 flex items-center justify-center pt-9 sm:pt-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-plum-deep bg-pop-gold font-display text-lg font-bold text-plum-deep shadow-xl sm:h-16 sm:w-16 sm:text-xl">
                VS
              </div>
            </div>

            <DuelSide side="cpu" hand={lastRound?.cpu} state={cpuState} label="PC" />
          </div>

          <div
            role="timer"
            aria-label={`Kalan süre: ${countdown} saniye`}
            className={`z-20 flex h-16 w-16 items-center justify-center rounded-full border-4 bg-plum-soft shadow-xl transition-colors sm:h-20 sm:w-20 ${
              urgent ? 'border-pop-pink text-[#FF8FA9]' : 'border-pop-gold text-pop-gold'
            }`}
          >
            <span className="font-display text-2xl font-bold leading-none sm:text-3xl" aria-hidden="true">
              {countdown}
            </span>
          </div>
        </main>

        <div className="flex items-end justify-center gap-2 pb-3 min-[360px]:gap-3 sm:gap-8 sm:pb-4">
          {CHOICES.map((choice, index) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onChoose(choice.id)}
              disabled={finished || revealing}
              aria-label={`${choice.label} seç`}
              className={`choice-btn group flex cursor-pointer flex-col items-center gap-2 ${
                index === 1 ? '-translate-y-4 sm:-translate-y-6' : ''
              }`}
            >
              <div
                className={`orb-token flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 bg-[#FAF5EA] p-1 min-[360px]:h-24 min-[360px]:w-24 sm:h-32 sm:w-32 ${choice.border}`}
              >
                <HandIcon type={choice.id} alt="" className="h-full w-full" />
              </div>
              <span className="choice-label rounded-full border border-white/15 bg-plum-soft px-3.5 py-1 font-display text-xs font-bold text-pop-cream transition sm:px-4 sm:text-sm">
                {choice.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ResultScreen({ game, onRestart, onOpenHistory }) {
  const { score, history } = game
  const won = score > 0
  const wins = history.filter((round) => round.delta === 1).length
  const losses = history.filter((round) => round.delta === -1).length
  const draws = history.filter((round) => round.delta === 0).length

  return (
    <div className="result-bg relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-4 py-8 sm:px-6 sm:py-10">
      <div className="relative z-10 mb-8 flex flex-col items-center sm:mb-10">
        <button
          type="button"
          onClick={onOpenHistory}
          className="cursor-pointer rounded-full border-2 border-pop-gold/40 bg-plum-soft px-5 py-2.5 font-display text-sm font-semibold text-pop-gold transition hover:bg-pop-gold hover:text-plum-deep sm:text-base"
        >
          Geçmiş ({history.length})
        </button>
      </div>

      <div className="relative flex items-center justify-center">
        <div
          className={`spin-slow absolute h-[364px] w-[364px] rounded-full border-4 border-dashed sm:h-[590px] sm:w-[590px] ${
            won ? 'border-pop-mint/35' : 'border-pop-pink/35'
          }`}
          aria-hidden="true"
        />

        <div
          key={won ? 'win' : 'lose'}
          className={`pop-in relative z-10 flex h-[min(332px,calc(100vw_-_2rem))] w-[min(332px,calc(100vw_-_2rem))] flex-col items-center justify-center rounded-full border-8 bg-plum-mid p-6 text-center shadow-2xl sm:h-[520px] sm:w-[520px] sm:p-12 ${
            won ? 'border-pop-mint' : 'border-pop-pink'
          }`}
        >
          <div
            className={`mb-2.5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full sm:mb-3 sm:h-20 sm:w-20 ${
              won ? 'bg-pop-mint/20 text-pop-mint' : 'bg-pop-pink/20 text-pop-pink'
            }`}
          >
            {won ? (
              <svg
                className="h-8 w-8 sm:h-10 sm:w-10"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
              </svg>
            ) : (
              <svg
                className="h-8 w-8 sm:h-10 sm:w-10"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2a9 9 0 0 0-9 9c0 3.2 1.7 6 4.2 7.5V21a1 1 0 0 0 1 1h7.6a1 1 0 0 0 1-1v-2.5A9 9 0 0 0 21 11a9 9 0 0 0-9-9zm-3.5 11a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm7 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />
              </svg>
            )}
          </div>

          <span
            className={`mb-1.5 rounded-full px-4 py-1 font-display text-xs font-bold sm:mb-2 sm:px-5 sm:text-sm ${
              won ? 'bg-pop-mint text-plum-deep' : 'bg-pop-pink text-white'
            }`}
          >
            SKOR {formatScore(score)}
          </span>

          <h1 className="mb-4 font-display text-3xl font-bold tracking-tight text-pop-cream sm:mb-5 sm:text-5xl">
            {won ? 'KAZANDIN!' : 'KAYBETTİN'}
          </h1>

          <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-4">
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-pop-mint bg-pop-mint/15 sm:h-20 sm:w-20">
              <span className="font-display text-lg font-bold leading-none text-pop-mint sm:text-2xl">
                {wins}
              </span>
              <span className="text-[10px] font-bold text-white/75 sm:text-xs">Sen</span>
            </div>
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-pop-pink bg-pop-pink/15 sm:h-20 sm:w-20">
              <span className="font-display text-lg font-bold leading-none text-pop-pink sm:text-2xl">
                {losses}
              </span>
              <span className="text-[10px] font-bold text-white/75 sm:text-xs">PC</span>
            </div>
            <div className="flex h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-white/25 bg-white/10 sm:h-20 sm:w-20">
              <span className="font-display text-lg font-bold leading-none text-white sm:text-2xl">
                {draws}
              </span>
              <span className="text-[10px] font-bold text-white/75 sm:text-xs">Berabere</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="pill-cta cursor-pointer px-7 py-3 font-display text-lg font-bold sm:px-10 sm:py-3.5 sm:text-xl"
          >
            {won ? 'TEKRAR OYNA' : 'RÖVANŞ AL'}
          </button>
        </div>
      </div>
    </div>
  )
}
