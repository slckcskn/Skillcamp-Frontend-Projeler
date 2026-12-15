import { formatChange, formatCompactVolume, formatPercent, formatPrice } from '../lib/format'

export default function CoinCards({ coins, startIndex }) {
  return (
    <div className="flex flex-col gap-md">
      {coins.map((coin, index) => {
        const positive = coin.price_change_percentage_24h >= 0
        return (
          <article
            key={coin.id}
            className="rounded-lg bg-surface-container-lowest border border-outline-variant p-lg flex flex-col gap-sm"
          >
            <header className="flex items-center justify-between gap-md">
              <div className="flex items-center gap-sm min-w-0">
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  #{startIndex + index + 1}
                </span>
                <div className="w-7 h-7 rounded-full bg-secondary-container shrink-0 overflow-hidden">
                  <img
                    src={coin.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-baseline gap-xs min-w-0">
                  <h3 className="font-body text-title-md text-on-surface truncate">{coin.name}</h3>
                  <span className="font-mono text-mono-sm uppercase text-on-surface-variant">
                    {coin.symbol}
                  </span>
                </div>
              </div>
              <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                {formatPrice(coin.current_price)}
              </span>
            </header>
            <div className="flex items-center justify-between gap-sm">
              <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                Hacim: {formatCompactVolume(coin.total_volume)}
              </span>
              <div className="flex items-center gap-sm">
                <span
                  className={`font-mono text-mono-sm tabular-nums ${positive ? 'text-positive' : 'text-error'}`}
                >
                  {formatChange(coin.price_change_24h)}
                </span>
                <span
                  className={`inline-flex items-center px-sm py-xs rounded-full ${positive ? 'bg-positive-container text-on-positive-container' : 'bg-error-container text-on-error-container'}`}
                >
                  <span className="font-mono text-mono-sm tabular-nums">
                    {formatPercent(coin.price_change_percentage_24h)}
                  </span>
                </span>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
