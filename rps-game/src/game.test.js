import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHOICES, createGame, formatScore, gameReducer, playRound, randomChoice, resolveRound } from './game.js';

test('taş makası yener', () => {
  assert.equal(resolveRound('tas', 'makas'), 1);
});

test('kağıt taşı yener', () => {
  assert.equal(resolveRound('kagit', 'tas'), 1);
});

test('makas kağıdı yener', () => {
  assert.equal(resolveRound('makas', 'kagit'), 1);
});

test('kaybeden taraf -1 alır', () => {
  assert.equal(resolveRound('makas', 'tas'), -1);
  assert.equal(resolveRound('tas', 'kagit'), -1);
  assert.equal(resolveRound('kagit', 'makas'), -1);
});

test('aynı seçim berabere biter', () => {
  for (const { id } of CHOICES) assert.equal(resolveRound(id, id), 0);
});

test('createGame sıfır skor ve boş geçmişle başlar', () => {
  assert.deepEqual(createGame(), { score: 0, history: [], lastRound: null, finished: false });
});

test('kazanılan tur skoru +1 artırır ve geçmişe yazılır', () => {
  const next = playRound(createGame(), 'tas', 'makas');
  assert.equal(next.score, 1);
  assert.equal(next.finished, false);
  assert.deepEqual(next.lastRound, { round: 1, player: 'tas', cpu: 'makas', delta: 1, scoreAfter: 1 });
  assert.deepEqual(next.history, [next.lastRound]);
});

test('kaybedilen tur skoru -1 azaltır', () => {
  const next = playRound(createGame(), 'tas', 'kagit');
  assert.equal(next.score, -1);
  assert.equal(next.lastRound.delta, -1);
  assert.equal(next.lastRound.scoreAfter, -1);
});

test('beraberlik skoru değiştirmez ama geçmişe yazılır', () => {
  const next = playRound(createGame(), 'makas', 'makas');
  assert.equal(next.score, 0);
  assert.equal(next.lastRound.delta, 0);
  assert.equal(next.history.length, 1);
});

test('geçmiş en yeni tur üstte ve tur numaraları artar', () => {
  let state = createGame();
  state = playRound(state, 'tas', 'makas');
  state = playRound(state, 'kagit', 'kagit');
  assert.deepEqual(state.history.map((h) => h.round), [2, 1]);
  assert.deepEqual(state.history.map((h) => h.scoreAfter), [1, 1]);
});

test('skor +3 olunca oyun biter', () => {
  let state = createGame();
  state = playRound(state, 'tas', 'makas');
  state = playRound(state, 'tas', 'makas');
  assert.equal(state.finished, false);
  state = playRound(state, 'tas', 'makas');
  assert.equal(state.score, 3);
  assert.equal(state.finished, true);
  assert.equal(state.lastRound.scoreAfter, 3);
});

test('skor -3 olunca oyun biter', () => {
  let state = createGame();
  state = playRound(state, 'tas', 'kagit');
  state = playRound(state, 'tas', 'kagit');
  assert.equal(state.finished, false);
  state = playRound(state, 'tas', 'kagit');
  assert.equal(state.score, -3);
  assert.equal(state.finished, true);
});

test('oyun bittikten sonra tur oynanamaz', () => {
  let state = createGame();
  for (let i = 0; i < 3; i++) state = playRound(state, 'tas', 'makas');
  const after = playRound(state, 'tas', 'kagit');
  assert.equal(after, state);
});

test('gameReducer: start oyunu sıfırlar, play turu oynatır', () => {
  let state = gameReducer(undefined, { type: 'start' });
  assert.deepEqual(state, createGame());
  state = gameReducer(state, { type: 'play', player: 'tas', cpu: 'makas' });
  assert.equal(state.score, 1);
  state = gameReducer(state, { type: 'start' });
  assert.deepEqual(state, createGame());
});

test('clear sonucu kapatır, skor ve geçmişi korur', () => {
  let state = gameReducer(undefined, { type: 'start' });
  state = gameReducer(state, { type: 'play', player: 'tas', cpu: 'makas' });
  const cleared = gameReducer(state, { type: 'clear' });
  assert.equal(cleared.lastRound, null);
  assert.equal(cleared.score, 1);
  assert.deepEqual(cleared.history, state.history);
  assert.equal(cleared.finished, false);
  assert.equal(gameReducer(cleared, { type: 'clear' }), cleared);
});

test('clear biten oyunun son turunu silmez', () => {
  let state = createGame();
  for (let i = 0; i < 3; i++) state = playRound(state, 'tas', 'makas');
  assert.equal(gameReducer(state, { type: 'clear' }), state);
});

test('randomChoice yalnızca geçerli seçimler döndürür', () => {
  const ids = CHOICES.map((c) => c.id);
  for (let i = 0; i < 50; i++) assert.ok(ids.includes(randomChoice()));
});

test('formatScore pozitife artı koyar, sıfır ve negatifi olduğu gibi bırakır', () => {
  assert.equal(formatScore(3), '+3');
  assert.equal(formatScore(-3), '-3');
  assert.equal(formatScore(0), '0');
});
