// Arama formu. Input "controlled" (değeri React state'inden gelir);
// istek yalnızca form submit edildiğinde HomePage'de atılır, yazarken değil.
export default function SearchForm({ value, onChange, onSubmit, loading }) {
  return (
    <form
      onSubmit={onSubmit}
      role="search"
      className="flex w-full max-w-2xl flex-col items-stretch gap-3 rounded border border-outline-variant bg-surface-container-lowest p-2 shadow-sm transition-colors duration-100 focus-within:border-primary sm:flex-row sm:items-center"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
        <span className="material-symbols-outlined shrink-0 text-[20px] text-on-surface-variant" aria-hidden="true">
          search
        </span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Kitap adı veya yazar ismi"
          placeholder="Kitap adı veya yazar ara (örn. Sabahattin Ali)..."
          required
          className="w-full min-w-0 border-0 bg-transparent p-1.5 font-body text-body-md text-on-surface outline-none placeholder:text-on-surface-variant"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        aria-label="Aramayı başlat"
        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded bg-primary px-6 py-2.5 text-on-primary transition-colors duration-100 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-wait disabled:opacity-70"
      >
        <span className="font-label text-label-lg">{loading ? 'Aranıyor...' : 'Ara'}</span>
      </button>
    </form>
  )
}
