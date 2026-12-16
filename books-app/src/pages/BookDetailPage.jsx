import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getBookById, getErrorMessage } from '../api/books'
import { UNKNOWN } from '../api/normalize.js'
import BookCover from '../components/BookCover'
import GitHubButton from '../components/GitHubButton'
import SiteFooter from '../components/SiteFooter'
import ThemeToggle from '../components/ThemeToggle'

// Google Books "tr", "en" gibi dil kodları döner; özet kartında okunaklı görünsün diye çeviriyoruz.
const LANGUAGES = {
  tr: 'Türkçe',
  en: 'İngilizce',
  de: 'Almanca',
  fr: 'Fransızca',
  es: 'İspanyolca',
  it: 'İtalyanca',
  ru: 'Rusça',
  ar: 'Arapça',
  fa: 'Farsça',
  pt: 'Portekizce',
  nl: 'Felemenkçe',
  ja: 'Japonca',
}

function languageName(code) {
  if (!code) return ''
  return `${LANGUAGES[code] ?? code.toUpperCase()} (${code})`
}

function SummaryRow({ label, value, last = false }) {
  return (
    <div
      className={`flex items-center justify-between gap-3 ${last ? '' : 'border-b border-outline-variant pb-2'}`}
    >
      <span className="font-body text-body-md text-on-surface-variant">{label}</span>
      <span className="truncate text-right font-mono text-mono-md text-on-surface">
        {value || UNKNOWN}
      </span>
    </div>
  )
}

function MetaItem({ label, value, mono = false }) {
  return (
    <div className="flex flex-col gap-1 border-b border-outline-variant pb-3">
      <dt className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
        {label}
      </dt>
      <dd className={`text-on-surface ${mono ? 'font-mono text-mono-md tabular-nums' : 'font-body text-body-lg'}`}>
        {value || UNKNOWN}
      </dd>
    </div>
  )
}

export default function BookDetailPage({ theme, onToggleTheme }) {
  const { id } = useParams()
  const location = useLocation()

  // Liste sayfasından gelindiyse kitap verisi router state içinde hazır gelir; ekstra istek gerekmez.
  // Sayfa yenilenir ya da bağlantı doğrudan açılırsa state boş olur; o zaman aşağıdaki effect
  // kitabı ID ile API'den yeniden çeker.
  const passedBook = location.state?.book?.id === id ? location.state.book : null
  const [fetchedBook, setFetchedBook] = useState(null)
  const [status, setStatus] = useState(passedBook ? 'success' : 'loading')
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (passedBook) return

    // cancelled bayrağı: kullanıcı sayfadan ayrıldıktan sonra gelen geç yanıt state'i güncellemesin.
    let cancelled = false

    getBookById(id)
      .then((book) => {
        if (cancelled) return
        setFetchedBook(book)
        setStatus('success')
      })
      .catch((err) => {
        if (cancelled) return
        setError(getErrorMessage(err))
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [id, attempt, passedBook])

  const book = passedBook ?? fetchedBook

  function retry() {
    setStatus('loading')
    setError(null)
    setAttempt((n) => n + 1)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-outline-variant bg-surface-container-lowest">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 rounded border border-outline bg-surface-container-lowest px-4 py-2 text-on-surface transition-colors duration-100 hover:bg-surface-container-low"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              arrow_back
            </span>
            <span className="whitespace-nowrap font-label text-label-lg">Kataloğa Dön</span>
          </Link>
          <div className="flex items-center gap-3 text-on-surface-variant">
            {book && (
              <span className="hidden font-mono text-mono-md sm:inline">
                GB-{book.id.slice(0, 8).toUpperCase()}
              </span>
            )}
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <GitHubButton />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {status === 'loading' && (
          <div
            role="status"
            className="flex items-center justify-center gap-3 py-24 font-body text-body-md text-on-surface-variant"
          >
            <span
              className="h-5 w-5 animate-spin rounded-full border-2 border-outline-variant border-t-primary"
              aria-hidden="true"
            />
            Kitap bilgileri yükleniyor...
          </div>
        )}

        {status === 'error' && (
          <div
            role="alert"
            className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded border border-error bg-error-container px-6 py-8 text-center text-on-error-container"
          >
            <span className="material-symbols-outlined text-[36px]" aria-hidden="true">
              error
            </span>
            <p className="font-title text-title-md">Kitap bilgileri getirilemedi</p>
            <p className="font-body text-body-md">{error}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={retry}
                className="inline-flex cursor-pointer items-center justify-center rounded bg-primary px-4 py-2 text-on-primary transition-colors duration-100 hover:bg-primary-container"
              >
                <span className="font-label text-label-lg">Tekrar dene</span>
              </button>
              <Link
                to="/"
                className="inline-flex items-center justify-center rounded border border-outline bg-surface-container-lowest px-4 py-2 text-on-surface transition-colors duration-100 hover:bg-surface-container-low"
              >
                <span className="font-label text-label-lg">Kataloğa Dön</span>
              </Link>
            </div>
          </div>
        )}

        {status === 'success' && book && (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Sol sütun: kapak ve hızlı kütüphane özeti */}
            <aside className="flex flex-col gap-6 lg:col-span-4">
              <div className="mx-auto w-full max-w-xs rounded border border-outline-variant bg-surface-container-lowest p-4 shadow-sm lg:max-w-none">
                <div className="aspect-[2/3] w-full overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low">
                  <BookCover
                    key={book.id}
                    src={book.cover}
                    alt={`${book.title} kitap kapağı`}
                    className="h-full w-full"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 rounded border border-outline-variant bg-surface-container-low p-5">
                <span className="font-label text-label-sm uppercase tracking-wider text-secondary">
                  Kütüphane Özeti
                </span>
                <SummaryRow
                  label="Sayfa Sayısı"
                  value={book.pageCount ? `${book.pageCount} sayfa` : ''}
                />
                <SummaryRow label="Yayın Tarihi" value={book.publishedDate.slice(0, 4)} />
                <SummaryRow label="Dil" value={languageName(book.language)} last />
              </div>
            </aside>

            {/* Sağ sütun: başlık, açıklama ve tam künye */}
            <section className="flex min-w-0 flex-col gap-8 lg:col-span-8">
              <div className="flex flex-col gap-3 border-b border-outline-variant pb-6">
                {book.categories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {book.categories.slice(0, 3).map((category) => (
                      <span
                        key={category}
                        className="inline-flex items-center rounded-sm border border-outline-variant bg-surface-container px-2.5 py-1 font-label text-label-sm text-on-surface-variant"
                      >
                        {category}
                      </span>
                    ))}
                  </div>
                )}
                <h1 className="text-balance font-display text-display-lg-mobile text-on-surface lg:text-display-lg">
                  {book.title}
                </h1>
                {book.subtitle && (
                  <p className="font-title text-title-md text-on-surface-variant">{book.subtitle}</p>
                )}
                <p className="font-title text-title-lg text-secondary">
                  {book.authors.length > 0 ? book.authors.join(', ') : 'Yazar belirtilmemiş'}
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-md text-on-surface">Eser Hakkında</h2>
                <p className="max-w-prose whitespace-pre-line text-pretty font-body text-body-lg text-on-surface">
                  {book.description || 'Bu eser için açıklama bulunmuyor.'}
                </p>
              </div>

              <div className="flex flex-col gap-4 rounded border border-outline-variant bg-surface-container-lowest p-5 sm:p-6">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Bibliyografik Bilgiler
                </h2>
                <dl className="grid grid-cols-1 gap-x-6 gap-y-4 pt-2 sm:grid-cols-2">
                  <MetaItem label="Yayınevi" value={book.publisher} />
                  <MetaItem label="Yayın Tarihi" value={book.publishedDate} mono />
                  <MetaItem
                    label="Sayfa Sayısı"
                    value={book.pageCount ? `${book.pageCount} sayfa` : ''}
                    mono
                  />
                  <MetaItem label="ISBN" value={book.isbn} mono />
                </dl>
              </div>
            </section>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  )
}
