import { Link } from 'react-router-dom'
import { formatMeta } from '../api/normalize.js'
import BookCover from './BookCover'

// Sonuç listesindeki tek kitap kartı.
// Mobilde tasarım yatay karttır (kapak solda 4 sütun, bilgiler sağda 8 sütun);
// sm ve üstünde dikey karta dönüşür (kapak üstte, künye ve Detay butonu altta).
// "Detay" bağlantısı kitabı router state içinde detay sayfasına taşır; ekstra API isteği gerekmez.
export default function BookCard({ book }) {
  const authors = book.authors.length > 0 ? book.authors.join(', ') : 'Yazar belirtilmemiş'

  return (
    <article className="grid grid-cols-12 items-center gap-4 rounded border border-outline-variant bg-surface-container-lowest p-3.5 transition-transform duration-[250ms] ease-surface sm:flex sm:h-full sm:flex-col sm:items-stretch sm:p-5 sm:hover:-translate-y-0.5 sm:hover:shadow-md">
      <div className="col-span-4 aspect-[2/3] overflow-hidden rounded-sm border border-outline-variant bg-surface-container-low sm:mb-4 sm:w-full">
        <BookCover src={book.cover} alt={`${book.title} kitap kapağı`} className="h-full w-full" />
      </div>

      <div className="col-span-8 flex min-w-0 flex-col gap-2 self-stretch sm:mb-4 sm:flex-1 sm:gap-1.5">
        <header className="flex flex-col gap-0.5 sm:gap-1.5">
          <h3 className="line-clamp-2 font-headline text-title-lg text-on-surface">{book.title}</h3>
          <p className="line-clamp-1 font-body text-body-md text-on-surface-variant">{authors}</p>
          <span className="font-mono text-mono-md tabular-nums text-on-surface-variant sm:hidden">
            {formatMeta(book)}
          </span>
        </header>

        <footer className="mt-auto flex justify-end gap-2 sm:items-center sm:justify-between sm:gap-3 sm:border-t sm:border-outline-variant sm:pt-3">
          <span className="hidden font-mono text-mono-md tabular-nums text-on-surface-variant sm:inline">
            {formatMeta(book)}
          </span>
          <Link
            to={`/kitap/${book.id}`}
            state={{ book }}
            className="inline-flex items-center justify-center gap-1.5 rounded bg-primary px-4 py-2 text-on-primary transition-colors duration-100 hover:bg-primary-container"
          >
            <span className="font-label text-label-lg">Detay</span>
          </Link>
        </footer>
      </div>
    </article>
  )
}
