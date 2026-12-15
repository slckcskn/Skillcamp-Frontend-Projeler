import { formatVolume } from '../lib/format'

function StatCard({ label, icon, value, className = '' }) {
  return (
    <article
      className={`h-full rounded-lg bg-surface-container-lowest border border-outline-variant p-lg flex-col justify-between gap-xs ${className}`}
    >
      <header className="flex items-center justify-between gap-sm">
        <h2 className="font-body text-label-sm uppercase text-on-surface-variant">{label}</h2>
        <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
          {icon}
        </span>
      </header>
      <p className="font-mono text-title-lg text-on-surface tabular-nums">{value}</p>
    </article>
  )
}
// count
export default function StatsCards({ totalVolume, lastUpdated }) {
  return (
    <section className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-md md:gap-lg items-stretch">
      <StatCard label="Toplam 24s Hacim" icon="bar_chart" value={formatVolume(totalVolume)} />
      {/* <StatCard
        label="Listelenen Birim"
        icon="toll"
        value={`${count} Kripto Para`}
        className="hidden lg:flex"
      /> */}
      <StatCard
        label="Son Güncelleme"
        icon="schedule"
        value={lastUpdated ? `${lastUpdated.toISOString().slice(11, 19)} UTC` : '—'}
      />
    </section>
  )
}
