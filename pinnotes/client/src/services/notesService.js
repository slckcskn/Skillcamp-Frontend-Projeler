import { api, USE_MOCK_API } from './api';
import { DEMO_NOTES } from '../data';

function storageKey(userId) {
  // Mock veriler tarayıcıda kullanıcı ID'sine göre ayrılır. Bu bir güvenlik sınırı değildir.
  return `pinnotes_demo_notes_${userId}`;
}

function readMockNotes(userId) {
  const key = storageKey(userId);
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  const initial = userId === 'mock-user-selcuk' ? DEMO_NOTES : [];
  localStorage.setItem(key, JSON.stringify(initial));
  return initial;
}

function writeMockNotes(userId, notes) {
  localStorage.setItem(storageKey(userId), JSON.stringify(notes));
}

export const notesService = {
  async getAll(userId) {
    if (USE_MOCK_API) return readMockNotes(userId);
    const { data } = await api.get('/notes');
    return data.notes;
  },

  async create(userId, input) {
    if (USE_MOCK_API) {
      const notes = readMockNotes(userId);
      const now = new Date().toISOString();
      const note = {
        ...input,
        id: `note-${crypto.randomUUID()}`,
        position: notes.filter((item) => item.columnId === input.columnId).length,
        createdAt: now,
        updatedAt: now,
      };
      writeMockNotes(userId, [...notes, note]);
      return note;
    }
    const { data } = await api.post('/notes', input);
    return data.note;
  },

  async update(userId, id, changes) {
    if (USE_MOCK_API) {
      const notes = readMockNotes(userId);
      const updated = notes.map((note) => note.id === id
        ? { ...note, ...changes, updatedAt: new Date().toISOString() }
        : note);
      writeMockNotes(userId, updated);
      return updated.find((note) => note.id === id);
    }
    const { data } = await api.patch(`/notes/${id}`, changes);
    return data.note;
  },

  async move(userId, id, destination) {
    if (USE_MOCK_API) {
      const notes = readMockNotes(userId);
      const moving = notes.find((note) => note.id === id);
      if (!moving) throw new Error('Not bulunamadı.');
      const remaining = notes.filter((note) => note.id !== id);
      const targetNotes = remaining
        .filter((note) => note.columnId === destination.columnId)
        .sort((a, b) => a.position - b.position);
      const insertAt = Math.max(0, Math.min(destination.position, targetNotes.length));
      targetNotes.splice(insertAt, 0, { ...moving, columnId: destination.columnId });
      const grouped = new Map();
      for (const note of remaining.filter((item) => item.columnId !== destination.columnId)) {
        if (!grouped.has(note.columnId)) grouped.set(note.columnId, []);
        grouped.get(note.columnId).push(note);
      }
      grouped.set(destination.columnId, targetNotes);
      const updated = [...grouped.values()].flatMap((columnNotes) =>
        columnNotes.map((note, index) => ({ ...note, position: index })),
      );
      writeMockNotes(userId, updated);
      return updated.find((note) => note.id === id);
    }
    const { data } = await api.patch(`/notes/${id}/move`, destination);
    return data.note;
  },

  async remove(userId, id) {
    if (USE_MOCK_API) {
      writeMockNotes(userId, readMockNotes(userId).filter((note) => note.id !== id));
      return;
    }
    await api.delete(`/notes/${id}`);
  },
};
