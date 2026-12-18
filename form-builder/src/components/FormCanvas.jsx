import { useDroppable } from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import FieldCard from './FieldCard'

export default function FormCanvas({
  fields,
  editingId,
  onToggleEdit,
  onDelete,
  onUpdate,
}) {
  const { setNodeRef, isOver } = useDroppable({ id: 'content-dropzone' })

  return (
    <section
      ref={setNodeRef}
      aria-label="Form Content Alanı"
      className={`flex min-h-80 flex-col gap-3 rounded-xl border-2 border-dashed p-4 transition-colors lg:min-h-96 lg:p-6 ${
        isOver
          ? 'border-primary bg-surface-low'
          : 'border-outline-variant bg-surface-lowest'
      }`}
    >
      {fields.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-center">
          <span
            className="material-symbols-outlined text-4xl text-on-surface-variant"
            aria-hidden="true"
          >
            move_to_inbox
          </span>
          <p className="font-display text-base font-semibold text-on-surface">
            İçerik alanı boş
          </p>
          <p className="max-w-sm text-sm text-on-surface-variant">
            Araç kutusundan istediğiniz bileşeni sürükleyip bırakın veya
            tıklayarak ekleyin.
          </p>
        </div>
      ) : (
        <SortableContext
          items={fields.map((field) => field.id)}
          strategy={verticalListSortingStrategy}
        >
          {fields.map((field) => (
            <FieldCard
              key={field.id}
              field={field}
              isEditing={editingId === field.id}
              onToggleEdit={onToggleEdit}
              onDelete={onDelete}
              onUpdate={onUpdate}
            />
          ))}
        </SortableContext>
      )}
    </section>
  )
}
