import { Plus } from 'lucide-react';
import NoteCard from './NoteCard';

export default function BoardColumn({ column, notes, onCreate, onEdit, onDelete, onMove, onMoveBefore, onMoveToColumn }) {
  return (
    <section className="board-column" onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
      // Bir not doğrudan sütunun boş alanına bırakılırsa listenin sonuna eklenir.
      if (event.target.closest('.sticky-note')) return;
      event.preventDefault();
      const id = event.dataTransfer.getData('text/plain');
      if (id) onMove(id, column.id, notes.length);
    }}>
      <div className="column-heading">
        <div className="column-title-wrap">
          <span className={`column-status-dot dot-${column.dot}`} />
          <h2><span>{column.icon}</span> {column.title}</h2>
          <span className="column-count">{notes.length}</span>
        </div>
        <button className="column-add" title={`${column.shortTitle} sütununa not ekle`} onClick={() => onCreate(column.id)}><Plus size={18} /></button>
      </div>
      <div className="column-notes">
        {notes.map((note, index) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
            onDropOnCard={(draggedId) => onMoveBefore(draggedId, column.id, note.id)}
            onMoveToColumn={onMoveToColumn}
          />
        ))}
        {notes.length === 0 && <div className="column-empty">Bu sütun şimdilik boş.</div>}
      </div>
      <button className="column-add-note" onClick={() => onCreate(column.id)}><Plus size={15} /> Bu sütuna not ekle</button>
    </section>
  );
}
