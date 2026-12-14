const NICKNAMES = [
  'Çilek',
  'Karpuz',
  'Avokado',
  'Enginar',
  'Mandalina',
  'Kiraz',
  'Limon',
  'Nane',
  'Şeftali',
  'Biber',
  'Armut',
  'Muz',
  'Domates',
  'Salatalık',
  'Portakal',
  'Üzüm',
  'Kayısı',
  'Brokoli',
  'Patlıcan',
  'Elma',
]

export function randomNickname(exclude) {
  const pool = exclude ? NICKNAMES.filter((name) => name !== exclude) : NICKNAMES
  return pool[Math.floor(Math.random() * pool.length)]
}
