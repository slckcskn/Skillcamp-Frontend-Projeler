import { useEffect, useState } from 'react';
import { ArrowRightLeft, Grip, Pencil, Trash2 } from 'lucide-react';
import MarkdownPreview from '../notes/MarkdownPreview';
import { BOARD_COLUMNS, NOTE_COLORS } from '../../utils/constants';
import { formatRelativeDate } from '../../utils/date';

export default function NoteCard({ note, onEdit, onDelete, onDropOnCard, onMoveToColumn }) {
  const [dragging, setDragging] = useState(false);
  const [moving, setMoving] = useState(false);
  const color = NOTE_COLORS.find((item) => item.id === note.color) || NOTE_COLORS[0];

  // Taşı menüsü açıkken kart dışına tıklamayı yakala ve kapat.
  useEffect(() => {
    if (!moving) return undefined;
    function closeOnOutside(event) {
      if (!event.target.closest('.move-menu, .move-action')) setMoving(false);
    }
    document.addEventListener('pointerdown', closeOnOutside);
    return () => document.removeEventListener('pointerdown', closeOnOutside);
  }, [moving]);

  function handleDragStart(event) {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', note.id);
    setDragging(true);
  }

  return (
    <article
      className={`sticky-note ${color.surface} ${dragging ? 'is-dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={() => setDragging(false)}
      onDragOver={(event) => event.preventDefault()}
      onDrop={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const draggedId = event.dataTransfer.getData('text/plain');
        if (draggedId && draggedId !== note.id) onDropOnCard(draggedId, note.id);
      }}
    >
      <span className={`push-pin pin-${note.color}`} aria-hidden="true"><i /></span>
      <div className="note-topline">
        <div className="note-tags">
          {(note.tags || []).slice(0, 2).map((tag) => <span className="note-tag" key={tag}>#{tag}</span>)}
        </div>
        <Grip size={16} className="drag-handle" />
      </div>
      <div
        className="note-open-area"
        role="button"
        tabIndex={0}
        onClick={() => onEdit(note)}
        onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') onEdit(note); }}
        aria-label={`${note.title} notunu düzenle`}
      >
        <h3 className="note-title">{note.title || 'Başlıksız not'}</h3>
        <MarkdownPreview content={note.contentMarkdown} compact />
      </div>
      <div className="note-footer">
        <span className="note-date">{formatRelativeDate(note.updatedAt || note.createdAt)}</span>
        <div className="note-actions">
          <button className={`note-action move-action ${moving ? 'is-open' : ''}`} title="Taşı" onClick={() => setMoving((open) => !open)}><ArrowRightLeft size={15} /></button>
          <button className="note-action edit-action" title="Düzenle" onClick={() => onEdit(note)}><Pencil size={15} /></button>
          <button className="note-action delete-action" title="Sil" onClick={() => onDelete(note)}><Trash2 size={15} /></button>
        </div>
      </div>
      {moving && (
        <div className="move-menu" role="menu" aria-label="Notu sütuna taşı">
          <span className="move-menu-label">SÜTÜNA TAŞI</span>
          {BOARD_COLUMNS.filter((column) => column.id !== note.columnId).map((column) => (
            <button key={column.id} role="menuitem" onClick={() => { setMoving(false); onMoveToColumn(note.id, column.id); }}>
              <span aria-hidden="true">{column.icon}</span> {column.shortTitle}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
