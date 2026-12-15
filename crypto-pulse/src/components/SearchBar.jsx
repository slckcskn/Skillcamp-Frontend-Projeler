export default function SearchBar({ value, onChange, onClear }) {
  return (
    <form
      role="search"
      onSubmit={(event) => event.preventDefault()}
      className="relative flex items-center w-full rounded-full bg-surface-container-lowest border border-outline-variant focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-colors duration-150"
    >
      <span
        className="material-symbols-outlined text-title-md text-on-surface-variant pl-lg pointer-events-none"
        aria-hidden="true"
      >
        search
      </span>
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Kripto para ara"
        placeholder="Kripto para ara (BTC, ETH)..."
        className="w-full min-w-0 bg-transparent border-0 py-md px-md font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          aria-label="Aramayı temizle"
          className="mr-sm px-md py-xs rounded-full bg-surface-container text-on-surface font-body text-label-sm hover:bg-surface-container-high transition-colors duration-150"
        >
          Temizle
        </button>
      )}
    </form>
  )
}
