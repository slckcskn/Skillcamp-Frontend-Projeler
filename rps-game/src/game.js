export const CHOICES = [
  { id: 'tas', label: 'TAŞ', border: 'border-pop-orange' },
  { id: 'kagit', label: 'KAĞIT', border: 'border-pop-mint' },
  { id: 'makas', label: 'MAKAS', border: 'border-pop-pink' },
];

export const WIN_SCORE = 3;

const BEATS = { tas: 'makas', kagit: 'tas', makas: 'kagit' };

export function formatScore(score) {
  return score > 0 ? `+${score}` : String(score);
}

export function resolveRound(player, cpu) {
  if (player === cpu) return 0;
  return BEATS[player] === cpu ? 1 : -1;
}

export function randomChoice() {
  return CHOICES[Math.floor(Math.random() * CHOICES.length)].id;
}

export function createGame() {
  return { score: 0, history: [], lastRound: null, finished: false };
}

export function playRound(state, player, cpu) {
  if (state.finished) return state;

  const delta = resolveRound(player, cpu);
  const score = Math.max(-WIN_SCORE, Math.min(WIN_SCORE, state.score + delta));
  const entry = { round: state.history.length + 1, player, cpu, delta, scoreAfter: score };

  return {
    score,
    history: [entry, ...state.history],
    lastRound: entry,
    finished: Math.abs(score) >= WIN_SCORE,
  };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'start':
      return createGame();
    case 'play':
      return playRound(state, action.player, action.cpu);
    case 'clear':
      // Sonucu kapatıp yeni turun "?" ekranına döner; biten oyunun son turu ekranda kalır.
      return state.finished || !state.lastRound ? state : { ...state, lastRound: null };
    default:
      return state;
  }
}
