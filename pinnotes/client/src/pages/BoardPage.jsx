import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AlertCircle, LoaderCircle, Pin } from 'lucide-react';
import BoardHeader from '../components/layout/BoardHeader';
import BoardColumn from '../components/board/BoardColumn';
import NoteEditorModal from '../components/notes/NoteEditorModal';
import { BOARD_COLUMNS, DEFAULT_NOTE } from '../utils/constants';
import { clearNotes, createNote, deleteNote, fetchNotes, moveNote, optimisticallyMove, updateNote } from '../features/notes/notesSlice';

export default function BoardPage() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const { items, status, error } = useSelector((state) => state.notes);
  const filters = useSelector((state) => state.filters);
  const [editor, setEditor] = useState(null);
  const [mobileColumn, setMobileColumn] = useState('todo');

  useEffect(() => {
    if (user?.id) dispatch(fetchNotes(user.id));
    return () => { dispatch(clearNotes()); };
  }, [dispatch, user?.id]);

  const filteredNotes = useMemo(() => items.filter((note) => {
    const query = filters.search.trim().toLocaleLowerCase('tr-TR').replace(/^#/, '');
    const matchesSearch = !query
      || note.title.toLocaleLowerCase('tr-TR').includes(query)
      || note.contentMarkdown.toLocaleLowerCase('tr-TR').includes(query)
      || (note.tags || []).some((tag) => tag.toLocaleLowerCase('tr-TR').includes(query));
    const matchesColor = filters.color === 'all' || note.color === filters.color;
    const matchesTag = filters.tag === 'all' || (note.tags || []).includes(filters.tag);
    return matchesSearch && matchesColor && matchesTag;
  }), [items, filters]);

  function openNewNote(columnId = 'todo') {
    setEditor({ note: null, columnId });
  }

  async function saveNote(input) {
    if (!user?.id) return;
    if (editor.note?.id) {
      await dispatch(updateNote({ userId: user.id, id: editor.note.id, changes: input })).unwrap();
    } else {
      await dispatch(createNote({ userId: user.id, input })).unwrap();
    }
    setEditor(null);
  }

  async function removeNote(id) {
    if (!window.confirm('Bu notu silmek istediğine emin misin?')) return;
    await dispatch(deleteNote({ userId: user.id, id })).unwrap();
    setEditor(null);
  }

  async function moveTo(id, columnId, position) {
    dispatch(optimisticallyMove({ id, columnId, position }));
    try {
      await dispatch(moveNote({ userId: user.id, id, destination: { columnId, position } })).unwrap();
    } catch {
      // API kaydı başarısızsa sunucudaki gerçek pano durumunu tekrar yükle.
      dispatch(fetchNotes(user.id));
    }
  }

  function moveBefore(draggedId, columnId, targetNoteId) {
    if (!draggedId || draggedId === targetNoteId) return;
    const targetColumn = items.filter((note) => note.columnId === columnId && note.id !== draggedId).sort((a, b) => a.position - b.position);
    const position = targetColumn.findIndex((note) => note.id === targetNoteId);
    moveTo(draggedId, columnId, position < 0 ? targetColumn.length : position);
  }

  // Taşı menüsünden hedef sütun seçilince not hedef sütunun sonuna eklenir.
  function moveToColumn(id, columnId) {
    const targetCount = items.filter((note) => note.columnId === columnId && note.id !== id).length;
    moveTo(id, columnId, targetCount);
  }

  return (
    <div className="board-page">
      <BoardHeader onCreate={openNewNote} />
      <main className="board-main">
        <div className="board-intro">
          <div>
            <p className="board-overline"><Pin size={13} /> KİŞİSEL ÇALIŞMA ALANIN</p>
            <h1>Fikirlerini panoya tuttur.</h1>
          </div>
          <span className="board-note-count">{filteredNotes.length} not <span>·</span> {user?.username}</span>
        </div>

        <div className="mobile-column-tabs">
          {BOARD_COLUMNS.map((column) => <button key={column.id} className={mobileColumn === column.id ? 'active' : ''} onClick={() => setMobileColumn(column.id)}>{column.icon} {column.shortTitle}</button>)}
        </div>

        {status === 'loading' && items.length === 0 ? (
          <div className="board-loading"><LoaderCircle className="spin" size={24} /> Notların yükleniyor...</div>
        ) : (
          <div className="kanban-board">
            {BOARD_COLUMNS.map((column) => {
              const columnNotes = filteredNotes.filter((note) => note.columnId === column.id).sort((a, b) => a.position - b.position);
              return (
                <div className={`board-column-wrap ${mobileColumn === column.id ? 'mobile-active' : ''}`} key={column.id}>
                  <BoardColumn
                    column={column}
                    notes={columnNotes}
                    onCreate={openNewNote}
                    onEdit={(note) => setEditor({ note, columnId: note.columnId })}
                    onDelete={(note) => removeNote(note.id)}
                    onMove={moveTo}
                    onMoveBefore={moveBefore}
                    onMoveToColumn={moveToColumn}
                  />
                </div>
              );
            })}
          </div>
        )}

        {error && <div className="board-error"><AlertCircle size={16} /> {error}</div>}
      </main>

      {editor && <NoteEditorModal key={editor.note?.id || `new-${editor.columnId}`} note={editor.note} initialColumn={editor.columnId || DEFAULT_NOTE.columnId} onClose={() => setEditor(null)} onSave={saveNote} onDelete={removeNote} />}
    </div>
  );
}
