import { useEffect, useRef, useState } from 'react'
import FieldControl from './FieldControl'

const STATIC_TYPES = new Set(['header', 'label', 'paragraph', 'line-break'])

const HELPER_TYPES = new Set([
  'two-column-row',
  'three-columns-row',
  'four-columns-row',
  'rating',
  'range',
  'tags',
  'checkboxes',
  'multiple-choice',
  'signature',
])

function PreviewField({ field }) {
  const control = <FieldControl field={field} mode="preview" />

  if (STATIC_TYPES.has(field.type)) return control

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-on-surface">
        {field.label || 'Adsız alan'}
        {field.required && <span className="text-primary"> *</span>}
      </span>
      {HELPER_TYPES.has(field.type) && field.placeholder && (
        <p className="text-xs text-on-surface-variant">{field.placeholder}</p>
      )}
      {control}
    </div>
  )
}

export default function PreviewModal({ open, fields, onClose }) {
  const dialogRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    function handleNativeClose() {
      if (open) {
        setSubmitted(false)
        onClose()
      }
    }

    dialog.addEventListener('close', handleNativeClose)
    return () => dialog.removeEventListener('close', handleNativeClose)
  }, [open, onClose])

  function closePreview() {
    setSubmitted(false)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="preview-title"
      aria-describedby="preview-desc"
      onClick={(event) => {
        if (event.target === dialogRef.current) closePreview()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-outline-variant bg-surface-lowest p-0 text-on-surface"
    >
      <div className="flex max-h-[85vh] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-outline-variant p-5 md:p-6">
          <div className="flex min-w-0 flex-col gap-0.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
              Canlı Önizleme
            </span>
            <h2
              id="preview-title"
              className="font-display text-xl font-semibold text-on-surface"
            >
              Form Önizleme
            </h2>
            <p id="preview-desc" className="mt-0.5 text-xs text-on-surface-variant">
              Oluşturduğunuz formun son hali aşağıdadır.
            </p>
          </div>

          <button
            type="button"
            onClick={closePreview}
            aria-label="Önizlemeyi kapat"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-outline-variant text-on-surface-variant transition-colors hover:bg-surface-low hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <form
          id="preview-form"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
          className="flex flex-1 flex-col gap-4 overflow-y-auto p-5 md:p-6"
        >
          {fields.length === 0 ? (
            <p className="text-sm text-on-surface-variant">
              Önizlenecek form bileşeni henüz eklenmedi.
            </p>
          ) : (
            fields.map((field) => <PreviewField key={field.id} field={field} />)
          )}

          {submitted && (
            <div
              role="status"
              className="flex items-center gap-2 rounded bg-tertiary px-3 py-2 text-sm text-on-tertiary"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                check_circle
              </span>
              <span>Form başarıyla gönderildi (önizleme).</span>
            </div>
          )}
        </form>

        <footer className="flex items-center justify-end gap-2 border-t border-outline-variant p-4 md:p-5">
          <button
            type="button"
            onClick={closePreview}
            className="rounded border border-outline-variant bg-surface-lowest px-4 py-2 text-sm font-medium text-on-surface transition-colors hover:bg-surface-low"
          >
            Düzenlemeye Dön
          </button>
          <button
            type="submit"
            form="preview-form"
            disabled={fields.length === 0}
            className="rounded bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            Formu Gönder
          </button>
        </footer>
      </div>
    </dialog>
  )
}
