import { useDraggable } from '@dnd-kit/core'
import { FIELD_TYPES } from '../fieldTypes'

function ToolboxItem({ item, onAdd }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `toolbox-${item.type}`,
    data: { source: 'toolbox', type: item.type },
  })

  return (
    <button
      ref={setNodeRef}
      type="button"
      {...listeners}
      {...attributes}
      onClick={() => onAdd(item.type)}
      title={item.label}
      aria-label={`${item.label} ekle`}
      className={`flex min-h-14 cursor-grab flex-col items-center justify-center gap-1 rounded-lg border border-outline-variant bg-surface-lowest px-2 py-2 text-center transition-colors hover:border-primary hover:bg-surface-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:cursor-grabbing lg:min-h-0 lg:flex-row lg:justify-start lg:gap-2 lg:text-left ${
        isDragging ? 'opacity-40' : ''
      }`}
    >
      <span
        className="material-symbols-outlined text-lg text-primary lg:text-xl"
        aria-hidden="true"
      >
        {item.icon}
      </span>
      <span className="text-[11px] font-medium leading-tight text-on-surface lg:text-xs">
        {item.label}
      </span>
    </button>
  )
}

export default function Toolbox({ onAdd }) {
  return (
    <aside className="flex flex-col gap-3 border-b border-outline-variant bg-surface-low p-4 md:p-5 lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)] lg:gap-4 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:p-6">
      <div className="flex flex-col gap-0.5">
        <h2 className="font-display text-xl font-semibold text-on-surface">
          Araç Kutusu
        </h2>
        <p className="text-xs text-on-surface-variant">
          Bileşenleri sürükleyin veya tıklayarak ekleyin.
        </p>
      </div>

      <div className="grid grid-flow-col grid-rows-2 auto-cols-[8.5rem] gap-2 overflow-x-auto pb-1 md:grid-flow-row md:grid-rows-none md:grid-cols-5 md:overflow-visible lg:grid-cols-2 lg:gap-1.5 lg:pb-0">
        {FIELD_TYPES.map((item) => (
          <ToolboxItem key={item.type} item={item} onAdd={onAdd} />
        ))}
      </div>
    </aside>
  )
}
