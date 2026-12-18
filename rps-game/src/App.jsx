import { useCallback, useEffect, useReducer, useRef, useState } from 'react'
import { HistoryModal } from './components'
import { createGame, gameReducer, randomChoice } from './game'
import { PlayScreen, ResultScreen, StartScreen } from './screens'

const ROUND_SECONDS = 10
const REVEAL_MS = 1500
const RESULT_DELAY_MS = 900

export default function App() {
  const [stage, setStage] = useState('start')
  const [game, dispatch] = useReducer(gameReducer, undefined, createGame)
  const [countdown, setCountdown] = useState(ROUND_SECONDS)
  const [roundKey, setRoundKey] = useState(0)
  const [showHistory, setShowHistory] = useState(false)
  const countdownRef = useRef(ROUND_SECONDS)

  const revealing = stage === 'play' && game.lastRound !== null && !game.finished

  const openHistory = useCallback(() => setShowHistory(true), [])
  const closeHistory = useCallback(() => setShowHistory(false), [])

  const startGame = useCallback(() => {
    dispatch({ type: 'start' })
    countdownRef.current = ROUND_SECONDS
    setCountdown(ROUND_SECONDS)
    setRoundKey((key) => key + 1)
    setShowHistory(false)
    setStage('play')
  }, [])

  const playTurn = useCallback(
    (choice) => {
      if (stage !== 'play' || game.finished || revealing) return
      dispatch({ type: 'play', player: choice, cpu: randomChoice() })
      countdownRef.current = ROUND_SECONDS
      setCountdown(ROUND_SECONDS)
      setRoundKey((key) => key + 1)
    },
    [stage, game.finished, revealing],
  )

  // Sonucu göster, sıfırla sonra dairelere "?" işareti koy.
  useEffect(() => {
    if (!revealing) return undefined
    const timer = setTimeout(() => dispatch({ type: 'clear' }), REVEAL_MS)
    return () => clearTimeout(timer)
  }, [revealing])

  // Geri sayma sadece "?" varken sayar.
  // Geri sayma bitince rastgele bir seçim yapar.
  useEffect(() => {
    if (stage !== 'play' || game.finished || revealing || showHistory) return undefined
    const timer = setInterval(() => {
      const remaining = countdownRef.current - 1
      if (remaining <= 0) {
        playTurn(randomChoice())
        return
      }
      countdownRef.current = remaining
      setCountdown(remaining)
    }, 1000)
    return () => clearInterval(timer)
  }, [stage, game.finished, revealing, showHistory, roundKey, playTurn])

  // Sonuç ekranına geçiş.
  useEffect(() => {
    if (stage !== 'play' || !game.finished) return undefined
    const timer = setTimeout(() => setStage('result'), RESULT_DELAY_MS)
    return () => clearTimeout(timer)
  }, [stage, game.finished])

  let screen
  if (stage === 'start') {
    screen = <StartScreen onStart={startGame} />
  } else if (stage === 'result') {
    screen = <ResultScreen game={game} onRestart={startGame} onOpenHistory={openHistory} />
  } else {
    screen = (
      <PlayScreen
        game={game}
        countdown={countdown}
        onChoose={playTurn}
        onReset={startGame}
      />
    )
  }

  return (
    <>
      {screen}
      {showHistory && <HistoryModal history={game.history} onClose={closeHistory} />}
    </>
  )
}
