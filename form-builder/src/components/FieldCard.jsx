import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import {
  TYPE_MAP,
  hasOptions,
  isSafeImageUrl,
  supportsRequired,
} from '../fieldTypes'
import FieldControl from './FieldControl'

const panelInputClass =
  'w-full rounded border border-outline-variant bg-surface-lowest px-2.5 py-1.5 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary'

const iconButtonClass =
  'inline-flex h-8 w-8 items-center justify-center rounded border border-outline-variant bg-surface-lowest text-on-surface-variant transition-colors hover:bg-surface-low hover:text-on-surface'

export default function FieldCard({
  field,
  isEditing,
  onToggleEdit,
  onDelete,
  onUpdate,
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id, data: { source: 'field' } })

  const definition = TYPE_MAP[field.type]
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <article
      ref={setNodeRef}
      id={`field-${field.id}`}
      style={style}
      className={`flex flex-col gap-3 rounded-lg border bg-surface-lowest p-4 transition-colors ${
        isEditing ? 'border-primary' : 'border-outline-variant'
      } ${isDragging ? 'opacity-40' : ''}`}
    >
      <header className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <button
            type="button"
            {...attributes}
            {...listeners}
            aria-label="Alanı taşı"
            className="-ml-1 inline-flex h-7 w-7 shrink-0 touch-none cursor-grab items-center justify-center rounded text-on-surface-variant hover:bg-surface-low hover:text-on-surface active:cursor-grabbing"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              drag_indicator
            </span>
          </button>

          <span className="max-w-full truncate text-sm font-semibold text-on-surface">
            {field.label || 'Adsız alan'}
            {field.required && <span className="text-primary"> *</span>}
          </span>

          <span className="shrink-0 rounded bg-surface-low px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-on-surface-variant">
            {definition?.label || field.type}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleEdit(field.id)}
            aria-label="Alanı düzenle"
            className={`${iconButtonClass} ${
              isEditing ? 'border-primary bg-primary text-on-primary hover:bg-primary-container' : ''
            }`}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              edit
            </span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(field.id)}
            aria-label="Alanı sil"
            className={`${iconButtonClass} hover:bg-error-container hover:text-error`}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              delete
            </span>
          </button>
        </div>
      </header>

      <div>
        <FieldControl field={field} mode="edit" />
      </div>

      {isEditing && (
        <div className="-mx-4 -mb-4 mt-1 flex flex-col gap-3 rounded-b-lg border-t border-outline-variant bg-surface-low px-4 pb-4 pt-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface">
                Alan Etiketi
              </span>
              <input
                type="text"
                value={field.label}
                onChange={(event) =>
                  onUpdate(field.id, { label: event.target.value })
                }
                className={panelInputClass}
              />
            </label>

            {field.type !== 'line-break' && (
              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-semibold text-on-surface">
                  Yer Tutucu / Açıklama
                </span>
                <input
                  type="text"
                  value={field.placeholder}
                  onChange={(event) =>
                    onUpdate(field.id, { placeholder: event.target.value })
                  }
                  className={panelInputClass}
                />
              </label>
            )}
          </div>

          {hasOptions(field.type) && (
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface">
                Seçenekler (virgülle ayırın)
              </span>
              <input
                type="text"
                value={field.options}
                onChange={(event) =>
                  onUpdate(field.id, { options: event.target.value })
                }
                className={panelInputClass}
              />
            </label>
          )}

          {field.type === 'image' && (
            <label className="flex flex-col gap-1">
              <span className="text-[11px] font-semibold text-on-surface">
                Görsel URL
              </span>
              <input
                type="text"
                value={field.imageUrl}
                placeholder="https://..."
                onChange={(event) =>
                  onUpdate(field.id, { imageUrl: event.target.value })
                }
                className={panelInputClass}
              />
              {field.imageUrl && !isSafeImageUrl(field.imageUrl) && (
                <span className="text-[10px] text-error">
                  http(s) veya data:image URL girin.
                </span>
              )}
            </label>
          )}

          <div className="flex items-center justify-between gap-2">
            {supportsRequired(field.type) ? (
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-on-surface">
                <input
                  type="checkbox"
                  checked={field.required}
                  onChange={(event) =>
                    onUpdate(field.id, { required: event.target.checked })
                  }
                  className="accent-primary"
                />
                Zorunlu alan
              </label>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => onToggleEdit(field.id)}
              className="rounded bg-primary px-3 py-1.5 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-container"
            >
              Tamam
            </button>
          </div>
        </div>
      )}
    </article>
  )
}
