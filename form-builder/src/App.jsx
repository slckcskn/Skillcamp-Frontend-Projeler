import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable'
import FormCanvas from './components/FormCanvas'
import PreviewModal from './components/PreviewModal'
import Toolbox from './components/Toolbox'
import { TYPE_MAP, createField, normalizeSchema } from './fieldTypes'

const GITHUB_URL = 'https://github.com/slckcskn/Skillcamp-Frontend-Projeler/tree/main/form-builder'

function Toast({ notice, onClose }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 4000)
    return () => window.clearTimeout(timer)
  }, [notice, onClose])

  const isError = notice.type === 'error'

  return (
    <div
      role="status"
      className={`fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-lg border px-4 py-2 text-sm shadow-lg ${
        isError
          ? 'border-error/30 bg-error-container text-on-error-container'
          : 'border-tertiary bg-tertiary text-on-tertiary'
      }`}
    >
      <span className="material-symbols-outlined text-lg" aria-hidden="true">
        {isError ? 'error' : 'check_circle'}
      </span>
      <span>{notice.text}</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Bildirimi kapat"
        className="ml-1 opacity-70 transition-opacity hover:opacity-100"
      >
        <span className="material-symbols-outlined text-base" aria-hidden="true">
          close
        </span>
      </button>
    </div>
  )
}

export default function App() {
  const [fields, setFields] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [activeDrag, setActiveDrag] = useState(null)
  const [notice, setNotice] = useState(null)
  const didDragRef = useRef(false)
  const importInputRef = useRef(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  const addField = useCallback((type) => {
    const field = createField(type)
    if (!field) return
    setFields((previous) => [...previous, field])
    setEditingId(field.id)
    window.setTimeout(() => {
      document
        .getElementById(`field-${field.id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 60)
  }, [])

  const updateField = useCallback((id, patch) => {
    setFields((previous) =>
      previous.map((field) =>
        field.id === id ? { ...field, ...patch } : field,
      ),
    )
  }, [])

  const deleteField = useCallback((id) => {
    setFields((previous) => previous.filter((field) => field.id !== id))
    setEditingId((current) => (current === id ? null : current))
  }, [])

  const toggleEdit = useCallback((id) => {
    setEditingId((current) => (current === id ? null : id))
  }, [])

  const handleToolboxAdd = useCallback(
    (type) => {
      if (didDragRef.current) return
      addField(type)
    },
    [addField],
  )

  function handleDragStart(event) {
    const data = event.active.data.current

    if (data?.source === 'toolbox') {
      didDragRef.current = true
      setActiveDrag({ source: 'toolbox', type: data.type })
    } else if (data?.source === 'field') {
      setActiveDrag({
        source: 'field',
        field: fields.find((field) => field.id === event.active.id),
      })
    }
  }

  function handleDragEnd(event) {
    const { active, over } = event
    const data = active.data.current

    if (data?.source === 'toolbox') {
      window.setTimeout(() => {
        didDragRef.current = false
      }, 0)
      if (over) addField(data.type)
    } else if (data?.source === 'field' && over && active.id !== over.id) {
      setFields((previous) => {
        const oldIndex = previous.findIndex((field) => field.id === active.id)
        if (oldIndex < 0) return previous

        const newIndex =
          over.id === 'content-dropzone'
            ? previous.length - 1
            : previous.findIndex((field) => field.id === over.id)

        if (newIndex < 0 || newIndex === oldIndex) return previous
        return arrayMove(previous, oldIndex, newIndex)
      })
    }

    setActiveDrag(null)
  }

  function handleDragCancel() {
    didDragRef.current = false
    setActiveDrag(null)
  }

  function handleExport() {
    try {
      const schema = { version: 1, app: 'FormStüdyo', fields }
      const blob = new Blob([JSON.stringify(schema, null, 2)], {
        type: 'application/json',
      })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'form-studyosu.json'
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setNotice({ type: 'success', text: 'Form JSON olarak dışa aktarıldı.' })
    } catch {
      setNotice({
        type: 'error',
        text: 'Dışa aktarma sırasında bir hata oluştu.',
      })
    }
  }

  async function handleImport(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (file.size > 2 * 1024 * 1024) {
      setNotice({ type: 'error', text: 'Dosya çok büyük (en fazla 2 MB).' })
      return
    }

    try {
      const text = await file.text()
      let parsed
      try {
        parsed = JSON.parse(text)
      } catch {
        throw new Error('Geçersiz JSON dosyası.')
      }
      const schema = normalizeSchema(parsed)
      setFields(schema.fields)
      setEditingId(null)
      setNotice({
        type: 'success',
        text: `${schema.fields.length} bileşen içe aktarıldı.`,
      })
    } catch (error) {
      setNotice({
        type: 'error',
        text: error instanceof Error ? error.message : 'Dosya okunamadı.',
      })
    }
  }

  const clearNotice = useCallback(() => setNotice(null), [])

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="flex min-h-screen flex-col bg-surface font-body text-on-surface">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-3 border-b border-outline-variant bg-surface-lowest px-4 py-3 md:px-6 md:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-primary text-on-primary">
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                dynamic_form
              </span>
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="font-display text-base font-semibold text-on-surface">
                FormStüdyo
              </span>
              <span className="hidden text-xs text-on-surface-variant sm:block">
                Sürükle &amp; Bırak Form Oluşturucu
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wide text-on-surface-variant sm:hidden">
                {fields.length} BİLEŞEN
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="hidden rounded bg-surface-low px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-on-surface-variant tabular-nums md:inline-flex">
              {fields.length} BİLEŞEN
            </span>

            <button
              type="button"
              onClick={handleExport}
              title="JSON dışa aktar"
              aria-label="Formu JSON olarak dışa aktar"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-outline-variant bg-surface-lowest text-on-surface-variant transition-colors hover:bg-surface-low hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                download
              </span>
            </button>

            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              title="JSON içe aktar"
              aria-label="JSON dosyasından form içe aktar"
              className="inline-flex h-9 w-9 items-center justify-center rounded border border-outline-variant bg-surface-lowest text-on-surface-variant transition-colors hover:bg-surface-low hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                upload
              </span>
            </button>

            <input
              ref={importInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImport}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded bg-primary px-3 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:gap-2 sm:px-4 sm:text-sm"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                visibility
              </span>
              <span>Preview Form</span>
            </button>

            <a
              href={GITHUB_URL || '#'}
              target={GITHUB_URL ? '_blank' : undefined}
              rel={GITHUB_URL ? 'noreferrer' : undefined}
              title="GitHub"
              aria-label="GitHub deposu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-outline-variant bg-surface-lowest text-on-surface-variant transition-colors hover:bg-surface-low hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="currentColor" aria-hidden="true">
                <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.07.78 2.16v3.2c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
              </svg>
            </a>
          </div>
        </header>

        <div className="flex flex-1 flex-col lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
          <Toolbox onAdd={handleToolboxAdd} />

          <main className="flex flex-1 flex-col items-center p-4 md:p-6 lg:p-8">
            <div className="w-full max-w-2xl">
              <FormCanvas
                fields={fields}
                editingId={editingId}
                onToggleEdit={toggleEdit}
                onDelete={deleteField}
                onUpdate={updateField}
              />
            </div>
          </main>
        </div>

        <PreviewModal
          open={previewOpen}
          fields={fields}
          onClose={() => setPreviewOpen(false)}
        />

        <DragOverlay>
          {activeDrag?.source === 'toolbox' && TYPE_MAP[activeDrag.type] && (
            <div className="flex items-center gap-2 rounded-lg border border-primary bg-surface-lowest px-3 py-2 shadow-lg">
              <span className="material-symbols-outlined text-lg text-primary" aria-hidden="true">
                {TYPE_MAP[activeDrag.type].icon}
              </span>
              <span className="text-xs font-medium text-on-surface">
                {TYPE_MAP[activeDrag.type].label}
              </span>
            </div>
          )}
          {activeDrag?.source === 'field' && (
            <div className="max-w-xs rounded-lg border border-primary bg-surface-lowest px-4 py-3 shadow-lg">
              <span className="text-sm font-semibold text-on-surface">
                {activeDrag.field?.label || 'Adsız alan'}
              </span>
            </div>
          )}
        </DragOverlay>

        {notice && <Toast notice={notice} onClose={clearNotice} />}
      </div>
    </DndContext>
  )
}
