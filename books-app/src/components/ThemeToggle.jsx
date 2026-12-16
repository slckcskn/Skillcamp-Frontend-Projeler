// Karanlık/açıklık tema düğmesi: kare, yalnızca ikon; erişilebilir ad aria-label'da.
export default function ThemeToggle({ theme, onToggle }) {
  const dark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
      title={dark ? 'Aydınlık moda geç' : 'Karanlık moda geç'}
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border border-outline-variant bg-surface-container-low text-on-surface transition-colors duration-100 hover:bg-surface-container"
    >
      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
        {dark ? 'light_mode' : 'dark_mode'}
      </span>
    </button>
  )
}
