export default function StatusCard({ icon, message, actionLabel, onAction, busy = false }) {
  return (
    <div
      role={busy ? 'status' : undefined}
      className="rounded-lg bg-surface-container-lowest border border-outline-variant p-2xl flex flex-col items-center gap-md text-center"
    >
      <span
        className={`material-symbols-outlined text-headline-md text-on-surface-variant ${busy ? 'animate-spin text-primary' : ''}`}
        aria-hidden="true"
      >
        {icon}
      </span>
      <p className="font-body text-body-md text-on-surface-variant">{message}</p>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction}
          className="px-lg py-sm rounded-md bg-primary text-on-primary font-body text-label-lg hover:opacity-90 transition-opacity duration-150"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
