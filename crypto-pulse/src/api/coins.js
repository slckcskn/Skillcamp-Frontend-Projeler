import axios from 'axios'

const client = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
})

export async function fetchCoins() {
  const { data } = await client.get('/coins/markets', {
    params: {
      vs_currency: 'usd',
      order: 'volume_desc',
      per_page: 100,
      page: 1,
      sparkline: false,
    },
  })

  return data.map((coin) => ({
    ...coin,
    current_price: coin.current_price ?? 0,
    price_change_24h: coin.price_change_24h ?? 0,
    price_change_percentage_24h: coin.price_change_percentage_24h ?? 0,
    total_volume: coin.total_volume ?? 0,
  }))
}
