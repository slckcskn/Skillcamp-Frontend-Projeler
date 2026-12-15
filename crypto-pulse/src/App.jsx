import { useEffect, useMemo, useState } from 'react'
import { fetchCoins } from './api/coins'
import CoinCards from './components/CoinCards'
import CoinTable from './components/CoinTable'
import Footer from './components/Footer'
import Header from './components/Header'
import Pagination from './components/Pagination'
import SearchBar from './components/SearchBar'
import StatsCards from './components/StatsCards'
import StatusCard from './components/StatusCard'

const PAGE_SIZE = 20

export default function App() {
  const [coins, setCoins] = useState([])
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [sortDesc, setSortDesc] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [lastUpdated, setLastUpdated] = useState(null)
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains('dark'),
  )

  useEffect(() => {
    let active = true

    fetchCoins()
      .then((data) => {
        if (!active) return
        setCoins(data)
        setLastUpdated(new Date())
        setError('')
      })
      .catch(() => {
        if (active) setError('Fiyatlar alınamadı. Bağlantını kontrol edip tekrar dene.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  async function refreshCoins() {
    setLoading(true)
    setError('')
    try {
      const data = await fetchCoins()
      setCoins(data)
      setLastUpdated(new Date())
    } catch {
      setError('Fiyatlar alınamadı. Bağlantını kontrol edip tekrar dene.')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase()
    return coins
      .filter(
        (coin) =>
          !search ||
          coin.name.toLowerCase().includes(search) ||
          coin.symbol.toLowerCase().includes(search),
      )
      .sort((a, b) => (sortDesc ? b.total_volume - a.total_volume : a.total_volume - b.total_volume))
  }, [coins, query, sortDesc])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIndex = (currentPage - 1) * PAGE_SIZE
  const pageCoins = filtered.slice(startIndex, startIndex + PAGE_SIZE)
  const totalVolume = filtered.reduce((sum, coin) => sum + coin.total_volume, 0)

  function handleSearch(value) {
    setQuery(value)
    setPage(1)
  }

  function handleSort() {
    setSortDesc((desc) => !desc)
    setPage(1)
  }

  function toggleTheme() {
    setDark((isDark) => {
      const next = !isDark
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem('theme', next ? 'dark' : 'light')
      return next
    })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        loading={loading}
        dark={dark}
        onRefresh={refreshCoins}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-lg md:px-xl py-lg md:py-xl lg:py-2xl flex flex-col gap-lg lg:gap-xl">
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-md lg:gap-xl">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center justify-between gap-sm md:block">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
                <span className="md:hidden">Piyasalar</span>
                <span className="hidden md:inline">Kripto Para Piyasaları</span>
              </h1>
            </div>
            <p className="hidden md:block font-body text-body-md text-on-surface-variant text-pretty">
              24 saatlik işlem hacmine göre sıralanmış anlık piyasa verileri.
            </p>
          </div>

          <div className="w-full lg:w-96">
            <SearchBar value={query} onChange={handleSearch} onClear={() => handleSearch('')} />
          </div>
        </section>

        
        <StatsCards totalVolume={totalVolume}  lastUpdated={lastUpdated} />
        {/* count={filtered.length} */}

        <section className="flex flex-col gap-md">
          {loading && coins.length === 0 ? (
            <StatusCard busy icon="progress_activity" message="Fiyatlar yükleniyor..." />
          ) : error && coins.length === 0 ? (
            <StatusCard
              icon="error"
              message={error}
              actionLabel="Tekrar Dene"
              onAction={refreshCoins}
            />
          ) : (
            <>
              {error && (
                <div
                  role="alert"
                  className="flex flex-col sm:flex-row items-center justify-between gap-sm rounded-md bg-error-container text-on-error-container px-lg py-md font-body text-body-md"
                >
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={refreshCoins}
                    className="font-body text-label-lg underline underline-offset-2"
                  >
                    Tekrar Dene
                  </button>
                </div>
              )}

              {filtered.length === 0 ? (
                <StatusCard
                  icon="search_off"
                  message="Aramanızla eşleşen kripto para bulunamadı."
                  actionLabel="Tümünü Göster"
                  onAction={() => handleSearch('')}
                />
              ) : (
                <>
                  <div className="flex md:hidden items-center justify-between gap-sm">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      {filtered.length} kripto para
                    </span>
                    <button
                      type="button"
                      onClick={handleSort}
                      className="inline-flex items-center gap-xs font-body text-label-sm text-primary"
                    >
                      24s Hacim ({sortDesc ? 'Yüksekten Düşüğe' : 'Düşükten Yükseğe'})
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        {sortDesc ? 'arrow_downward' : 'arrow_upward'}
                      </span>
                    </button>
                  </div>

                  <div className="hidden md:block">
                    <CoinTable
                      coins={pageCoins}
                      startIndex={startIndex}
                      sortDesc={sortDesc}
                      onToggleSort={handleSort}
                    />
                  </div>
                  <div className="md:hidden">
                    <CoinCards coins={pageCoins} startIndex={startIndex} />
                  </div>

                  <Pagination
                    page={currentPage}
                    totalPages={totalPages}
                    totalItems={filtered.length}
                    pageSize={PAGE_SIZE}
                    onPageChange={setPage}
                  />
                </>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
