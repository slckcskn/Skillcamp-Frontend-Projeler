import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { getErrorMessage, searchBooks } from '../api/books'
import BookCard from '../components/BookCard'
import GitHubButton from '../components/GitHubButton'
import SearchForm from '../components/SearchForm'
import SiteFooter from '../components/SiteFooter'
import ThemeToggle from '../components/ThemeToggle'

// search / setSearch, App'ten gelir: kullanıcı detay sayfasına gidip dönünce
// sorgu ve sonuçlar kaybolmasın diye arama durumu rotaların üstünde tutulur.
export default function HomePage({ search, setSearch, theme, onToggleTheme }) {
  const [query, setQuery] = useState(search.query)
  // Art arda iki arama yapılırsa eski isteğin geç gelen cevabı yenisinin üzerine yazmasın diye
  // her isteğe sıra numarası veriyoruz.
  const requestId = useRef(0)

  // Arama YALNIZCA form gönderildiğinde yapılır; input değiştikçe istek atılmaz.
  async function handleSubmit(event) {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return

    const current = ++requestId.current
    setSearch({ query: trimmed, books: [], status: 'loading', error: null })

    try {
      const books = await searchBooks(trimmed)
      if (current !== requestId.current) return
      setSearch({ query: trimmed, books, status: 'success', error: null })
    } catch (error) {
      if (current !== requestId.current) return
      setSearch({ query: trimmed, books: [], status: 'error', error: getErrorMessage(error) })
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex items-center gap-3 text-on-surface transition-colors duration-100 hover:text-primary"
          >
            <span className="material-symbols-outlined text-[24px] text-primary" aria-hidden="true">
              local_library
            </span>
            <span className="font-headline text-title-lg">Kütüphane Kataloğu</span>
          </Link>
          <nav aria-label="Ana menü" className="flex items-center gap-4 sm:gap-4">
            <GitHubButton />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="border-b border-outline-variant bg-surface-container-low">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-6 lg:px-8 lg:py-12">
            <div className="flex flex-col items-center gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                Açık Arşiv &amp; Okuma Odası
              </span>
              <h1 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                Aradığınız kitabı veya yazarı keşfedin
              </h1>
              <p className="mx-auto max-w-prose text-pretty font-body text-body-lg text-on-surface-variant">
                Kitap adı ya da yazar ismi yazıp formu göndererek Google Books kataloğundaki eserleri
                kapaklarıyla listeleyin.
              </p>
            </div>

            <SearchForm
              value={query}
              onChange={setQuery}
              onSubmit={handleSubmit}
              loading={search.status === 'loading'}
            />
          </div>
        </section>

        {/* Form henüz gönderilmedi: sonuç yerine sakin bir yönlendirme gösterilir. */}
        {search.status === 'idle' && (
          <section className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-8 py-16 text-center">
            <span className="material-symbols-outlined text-[40px] text-secondary" aria-hidden="true">
              menu_book
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">Kütüphane rafı hazır</h2>
            <p className="max-w-prose font-body text-body-md text-on-surface-variant">
              Sonuçları görüntülemek için yukarıdaki alana kitap veya yazar adı yazıp “Ara” düğmesine
              basın.
            </p>
          </section>
        )}

        {search.status !== 'idle' && (
          <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-outline-variant pb-4">
              <div className="flex min-w-0 flex-wrap items-baseline gap-3">
                <h2 className="font-headline text-headline-md text-on-surface">Arama Sonuçları</h2>
                <span className="font-body text-body-md text-on-surface-variant">
                  {search.status === 'loading'
                    ? `“${search.query}” için aranıyor...`
                    : `“${search.query}” için eşleşen eserler`}
                </span>
              </div>
              {search.status === 'success' && (
                <span
                  role="status"
                  className="inline-flex shrink-0 items-center rounded-sm bg-tertiary px-2.5 py-1 text-on-tertiary"
                >
                  <span className="whitespace-nowrap font-mono text-mono-md tabular-nums">
                    {search.books.length} eser
                  </span>
                </span>
              )}
            </div>

            {search.status === 'loading' && (
              <div
                role="status"
                className="flex items-center justify-center gap-3 py-16 font-body text-body-md text-on-surface-variant"
              >
                <span
                  className="h-5 w-5 animate-spin rounded-full border-2 border-outline-variant border-t-primary"
                  aria-hidden="true"
                />
                Kitaplar getiriliyor...
              </div>
            )}

            {search.status === 'error' && (
              <div
                role="alert"
                className="flex flex-col items-start gap-2 rounded border border-error bg-error-container px-5 py-4 text-on-error-container"
              >
                <p className="font-title text-title-md">Sonuçlar getirilemedi</p>
                <p className="font-body text-body-md">{search.error}</p>
              </div>
            )}

            {search.status === 'success' && search.books.length === 0 && (
              <p className="py-8 font-body text-body-md text-on-surface-variant">
                “{search.query}” için sonuç bulunamadı. Farklı bir kitap adı ya da yazar deneyin.
              </p>
            )}

            {search.status === 'success' && search.books.length > 0 && (
              <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
                {search.books.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
