const buttonClass =
  'inline-flex items-center gap-xs px-md py-xs rounded-md bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-high disabled:opacity-40 disabled:cursor-not-allowed font-body text-label-sm transition-colors duration-150'

export default function Pagination({ page, totalPages, totalItems, pageSize, onPageChange }) {
  const start = (page - 1) * pageSize + 1
  const end = Math.min(page * pageSize, totalItems)

  return (
    <nav
      aria-label="Sayfalama"
      className="flex flex-col sm:flex-row items-center justify-between gap-md pt-sm"
    >
      <p className="hidden sm:block font-body text-body-sm text-on-surface-variant tabular-nums">
        {start}–{end} / {totalItems} kripto para gösteriliyor
      </p>

      <div className="flex items-center justify-between sm:justify-end gap-xs w-full sm:w-auto">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={buttonClass}
        >
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            chevron_left
          </span>
          Önceki
        </button>

        <div className="hidden sm:flex items-center gap-xs">
          {Array.from({ length: totalPages }, (_, index) => {
            const pageNumber = index + 1
            const active = pageNumber === page
            return (
              <button
                key={pageNumber}
                type="button"
                onClick={() => onPageChange(pageNumber)}
                aria-current={active ? 'page' : undefined}
                className={`w-8 h-8 rounded-md font-mono text-mono-sm transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-high'
                }`}
              >
                {pageNumber}
              </button>
            )
          })}
        </div>

        <span className="sm:hidden font-mono text-mono-sm text-on-surface-variant tabular-nums">
          {page} / {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={buttonClass}
        >
          Sonraki
          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
            chevron_right
          </span>
        </button>
      </div>
    </nav>
  )
}
