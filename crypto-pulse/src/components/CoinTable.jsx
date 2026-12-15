import { formatChange, formatPercent, formatPrice, formatVolume } from '../lib/format'

const headCell =
  'py-md px-sm lg:px-lg font-body text-label-sm text-on-surface-variant whitespace-nowrap'

export default function CoinTable({ coins, startIndex, sortDesc, onToggleSort }) {
  return (
    <div className="w-full overflow-x-auto rounded-lg bg-surface-container-lowest border border-outline-variant">
      <table className="w-full text-left border-collapse table-fixed">
        <caption className="sr-only">Kripto para fiyatları</caption>
        <thead className="bg-surface-container-low border-b border-outline-variant">
          <tr>
            <th scope="col" className={`${headCell} w-12 lg:w-16`}>
              Sıra
            </th>
            <th scope="col" className={headCell}>
              Kripto Para
            </th>
            <th scope="col" className={`${headCell} w-[104px] lg:w-32 text-right`}>
              Fiyat
            </th>
            <th scope="col" className={`${headCell} w-[120px] lg:w-36 text-right`}>
              24s Değişim ($)
            </th>
            <th scope="col" className={`${headCell} w-[112px] lg:w-32 text-right`}>
              24s Değişim (%)
            </th>
            <th
              scope="col"
              aria-sort={sortDesc ? 'descending' : 'ascending'}
              className={`${headCell} w-[144px] lg:w-44 text-right`}
            >
              <button
                type="button"
                onClick={onToggleSort}
                className="inline-flex items-center justify-end gap-xs font-body text-label-sm text-primary hover:opacity-80"
              >
                24s Hacim
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {sortDesc ? 'arrow_downward' : 'arrow_upward'}
                </span>
              </button>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-outline-variant">
          {coins.map((coin, index) => {
            const positive = coin.price_change_percentage_24h >= 0
            return (
              <tr
                key={coin.id}
                className="hover:bg-surface-container-low transition-colors duration-150"
              >
                <td className="py-md px-sm lg:px-lg font-mono text-mono-sm text-on-surface-variant tabular-nums whitespace-nowrap">
                  {startIndex + index + 1}
                </td>
                <td className="py-md px-sm lg:px-lg">
                  <div className="flex items-center gap-md min-w-0">
                    <div className="w-8 h-8 rounded-full bg-secondary-container shrink-0 overflow-hidden">
                      <img
                        src={coin.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex items-baseline gap-sm min-w-0">
                      <span className="font-body text-title-md text-on-surface truncate">
                        {coin.name}
                      </span>
                      <span className="font-mono text-mono-sm uppercase text-on-surface-variant shrink-0">
                        {coin.symbol}
                      </span>
                    </div>
                  </div>
                </td>
                <td className="py-md px-sm lg:px-lg text-right font-mono text-mono-md text-on-surface tabular-nums whitespace-nowrap">
                  {formatPrice(coin.current_price)}
                </td>
                <td
                  className={`py-md px-sm lg:px-lg text-right font-mono text-mono-sm tabular-nums whitespace-nowrap ${positive ? 'text-positive' : 'text-error'}`}
                >
                  {formatChange(coin.price_change_24h)}
                </td>
                <td className="py-md px-sm lg:px-lg text-right whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-sm py-xs rounded-full ${positive ? 'bg-positive-container text-on-positive-container' : 'bg-error-container text-on-error-container'}`}
                  >
                    <span className="font-mono text-mono-sm tabular-nums">
                      {formatPercent(coin.price_change_percentage_24h)}
                    </span>
                  </span>
                </td>
                <td className="py-md px-sm lg:px-lg text-right font-mono text-mono-md text-on-surface tabular-nums whitespace-nowrap">
                  {formatVolume(coin.total_volume)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
