import { useEffect, useRef } from 'react'
import tasImg from './assets/hands/tas.png'
import kagitImg from './assets/hands/kagit.png'
import makasImg from './assets/hands/makas.png'
import { formatScore } from './game'

const HAND_IMAGES = { tas: tasImg, kagit: kagitImg, makas: makasImg }
const HAND_ALT = { tas: 'Taş', kagit: 'Kağıt', makas: 'Makas' }

const HAND_RING = {
  tas: 'ring-pop-orange',
  kagit: 'ring-pop-mint',
  makas: 'ring-pop-pink',
}

const OUTCOME_LABEL = { 1: 'Sen kazandın', 0: 'Berabere', '-1': 'PC kazandı' }
const OUTCOME_CHIP = {
  1: 'bg-pop-mint text-plum-deep',
  '-1': 'bg-pop-pink text-white',
  0: 'bg-white/15 text-white',
}

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export function HandIcon({ type, alt = HAND_ALT[type], className = 'h-full w-full' }) {
  return (
    <img
      src={HAND_IMAGES[type]}
      alt={alt}
      draggable={false}
      className={`pointer-events-none select-none object-contain ${className}`}
    />
  )
}

function HandThumb({ type }) {
  return (
    <span
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FAF5EA] ring-2 ${HAND_RING[type]}`}
    >
      <HandIcon type={type} alt="" className="h-full w-full" />
    </span>
  )
}

export function HistoryModal({ history, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      if (!dialog) return
      const focusable = Array.from(dialog.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.getClientRects().length > 0,
      )

      if (focusable.length === 0) {
        event.preventDefault()
        dialog.focus()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus()
      }
    }
  }, [onClose])

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-title"
        tabIndex={-1}
        className="pop-in w-full max-w-md rounded-[40px] border-4 border-pop-gold/40 bg-plum-mid p-4 shadow-2xl outline-none sm:rounded-[44px] sm:p-8"
      >
        <div className="mb-4 flex items-center justify-between sm:mb-5">
          <h2 id="history-title" className="font-display text-xl font-bold text-pop-gold sm:text-2xl">
            Tur Geçmişi
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Geçmişi kapat"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-plum-soft text-base font-bold text-white transition hover:bg-plum-deep sm:h-10 sm:w-10 sm:text-lg"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {history.length === 0 ? (
          <p className="py-8 text-center font-display text-white/60">Henüz tur oynanmadı</p>
        ) : (
          <ol className="history-scroll max-h-[min(24rem,55dvh)] list-none space-y-2.5 overflow-y-auto pr-1 sm:space-y-3">
            {history.map((round) => (
              <li
                key={round.round}
                className="flex items-center justify-between gap-2 rounded-full border border-white/10 bg-plum-deep/80 py-2 pl-2.5 pr-2 sm:gap-3 sm:py-2.5 sm:pl-4 sm:pr-3"
              >
                <span className="flex shrink-0 items-center gap-2 sm:gap-3">
                  <span className="font-display text-[11px] font-bold tabular-nums text-white/60 sm:text-sm">
                    #{round.round}
                  </span>
                  <span
                    className="flex items-center gap-1 sm:gap-1.5"
                    role="img"
                    aria-label={`Sen: ${HAND_ALT[round.player]}, PC: ${HAND_ALT[round.cpu]}`}
                  >
                    <HandThumb type={round.player} />
                    <span className="text-[10px] font-bold text-white/40 sm:text-xs" aria-hidden="true">
                      vs
                    </span>
                    <HandThumb type={round.cpu} />
                  </span>
                </span>

                <span className="flex min-w-0 items-center gap-1.5 sm:gap-2.5">
                  <span
                    className={`whitespace-nowrap rounded-full px-2 py-1 font-display text-[11px] font-bold sm:px-3 sm:text-xs ${OUTCOME_CHIP[round.delta]}`}
                  >
                    {OUTCOME_LABEL[round.delta]}
                  </span>
                  <span
                    className="shrink-0 whitespace-nowrap font-display text-[11px] font-bold text-white/65 sm:text-xs"
                    title="Tur sonu skoru"
                  >
                    <span className="hidden min-[360px]:inline">Skor </span>
                    {formatScore(round.scoreAfter)}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
