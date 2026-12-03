import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import authMiddleware from '../middleware/auth.js';
import { readJsonFile, writeJsonFile } from '../utils/jsonFile.js';
import { NOTES_FILE } from '../utils/paths.js';

const router = Router();
router.use(authMiddleware);

const COLUMN_IDS = new Set(['todo', 'inProgress', 'done', 'pinned']);
const COLOR_IDS = new Set(['yellow', 'pink', 'green', 'blue', 'purple', 'peach']);

// Eski backend notlarında content alanı vardı. Bu dönüştürücü mevcut notları
// silmeden yeni frontend'in beklediği alanlara uyarlıyor.
function normalizeNotes(notes) {
  const nextPositions = new Map();

  return notes.map((note) => {
    const columnId = COLUMN_IDS.has(note.columnId) ? note.columnId : 'todo';
    const positionKey = `${note.userId}:${columnId}`;
    const nextPosition = nextPositions.get(positionKey) || 0;
    const position = Number.isInteger(note.position) && note.position >= 0
      ? note.position
      : nextPosition;

    nextPositions.set(positionKey, Math.max(nextPosition, position + 1));

    const createdAt = note.createdAt || null;

    return {
      id: note.id,
      userId: note.userId,
      title: typeof note.title === 'string' ? note.title : '',
      contentMarkdown: typeof note.contentMarkdown === 'string'
        ? note.contentMarkdown
        : (typeof note.content === 'string' ? note.content : ''),
      color: COLOR_IDS.has(note.color) ? note.color : 'yellow',
      tags: Array.isArray(note.tags)
        ? note.tags.filter((tag) => typeof tag === 'string')
        : [],
      columnId,
      position,
      createdAt,
      updatedAt: note.updatedAt || createdAt,
    };
  });
}

async function loadNotes() {
  const notes = await readJsonFile(NOTES_FILE);
  if (!Array.isArray(notes)) {
    throw new Error('notes.json dosyasının kök verisi bir dizi olmalıdır.');
  }
  return normalizeNotes(notes);
}

// GET /api/notes — yalnızca oturum açmış kullanıcının notları.
router.get('/', async (req, res) => {
  try {
    const notes = await loadNotes();
    const userNotes = notes.filter((note) => note.userId === req.user.id);

    return res.json({ notes: userNotes });
  } catch (error) {
    console.error('GET NOTES ERROR:', error);
    return res.status(500).json({
      message: 'Notlar listelenirken bir sunucu hatası oluştu.',
    });
  }
});

// GET /api/notes/:id — kullanıcının tek bir notunu getirir.
router.get('/:id', async (req, res) => {
  try {
    const notes = await loadNotes();
    const note = notes.find(
      (item) => item.id === req.params.id && item.userId === req.user.id,
    );

    if (!note) {
      return res.status(404).json({ message: 'Not bulunamadı.' });
    }

    return res.json({ note });
  } catch (error) {
    console.error('GET NOTE ERROR:', error);
    return res.status(500).json({
      message: 'Not görüntülenirken bir sunucu hatası oluştu.',
    });
  }
});

// POST /api/notes — yeni not oluşturur.
router.post('/', async (req, res) => {
  try {
    const body = req.body || {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const contentMarkdown = body.contentMarkdown;

    if (!title) {
      return res.status(400).json({ message: 'Not başlığı zorunludur.' });
    }

    if (typeof contentMarkdown !== 'string') {
      return res.status(400).json({ message: 'Not içeriği metin olmalıdır.' });
    }

    if (body.color !== undefined && !COLOR_IDS.has(body.color)) {
      return res.status(400).json({ message: 'Geçersiz not rengi.' });
    }

    if (body.tags !== undefined && (!Array.isArray(body.tags) || body.tags.some((tag) => typeof tag !== 'string'))) {
      return res.status(400).json({ message: 'Etiketler metinlerden oluşan bir dizi olmalıdır.' });
    }

    const columnId = body.columnId || 'todo';
    if (!COLUMN_IDS.has(columnId)) {
      return res.status(400).json({ message: 'Geçersiz pano sütunu.' });
    }

    const notes = await loadNotes();
    const now = new Date().toISOString();
    const position = notes.filter(
      (note) => note.userId === req.user.id && note.columnId === columnId,
    ).length;

    const newNote = {
      id: randomUUID(),
      userId: req.user.id,
      title,
      contentMarkdown,
      color: body.color || 'yellow',
      tags: (body.tags || []).map((tag) => tag.trim().replace(/^#+/, '')).filter(Boolean),
      columnId,
      position,
      createdAt: now,
      updatedAt: now,
    };

    notes.push(newNote);
    await writeJsonFile(NOTES_FILE, notes);

    return res.status(201).json({ note: newNote });
  } catch (error) {
    console.error('CREATE NOTE ERROR:', error);
    return res.status(500).json({
      message: 'Not oluşturulurken bir sunucu hatası oluştu.',
    });
  }
});

// PATCH /api/notes/:id — mevcut notun düzenlenebilir alanlarını günceller.
router.patch('/:id', async (req, res) => {
  try {
    const notes = await loadNotes();
    const note = notes.find(
      (item) => item.id === req.params.id && item.userId === req.user.id,
    );

    if (!note) {
      return res.status(404).json({ message: 'Not bulunamadı.' });
    }

    const body = req.body || {};

    if (Object.hasOwn(body, 'title')) {
      if (typeof body.title !== 'string' || !body.title.trim()) {
        return res.status(400).json({ message: 'Not başlığı boş olamaz.' });
      }
      note.title = body.title.trim();
    }

    if (Object.hasOwn(body, 'contentMarkdown')) {
      if (typeof body.contentMarkdown !== 'string') {
        return res.status(400).json({ message: 'Not içeriği metin olmalıdır.' });
      }
      note.contentMarkdown = body.contentMarkdown;
    }

    if (Object.hasOwn(body, 'color')) {
      if (!COLOR_IDS.has(body.color)) {
        return res.status(400).json({ message: 'Geçersiz not rengi.' });
      }
      note.color = body.color;
    }

    if (Object.hasOwn(body, 'tags')) {
      if (!Array.isArray(body.tags) || body.tags.some((tag) => typeof tag !== 'string')) {
        return res.status(400).json({ message: 'Etiketler metinlerden oluşan bir dizi olmalıdır.' });
      }
      note.tags = body.tags.map((tag) => tag.trim().replace(/^#+/, '')).filter(Boolean);
    }

    note.updatedAt = new Date().toISOString();
    await writeJsonFile(NOTES_FILE, notes);

    return res.json({ note });
  } catch (error) {
    console.error('UPDATE NOTE ERROR:', error);
    return res.status(500).json({
      message: 'Not güncellenirken bir sunucu hatası oluştu.',
    });
  }
});

// PATCH /api/notes/:id/move — notu başka sütuna taşır ve sıralamayı kaydeder.
router.patch('/:id/move', async (req, res) => {
  try {
    const { columnId, position } = req.body || {};

    if (!COLUMN_IDS.has(columnId) || !Number.isInteger(position) || position < 0) {
      return res.status(400).json({ message: 'Sütun veya konum bilgisi geçersiz.' });
    }

    const notes = await loadNotes();
    const movingNote = notes.find(
      (item) => item.id === req.params.id && item.userId === req.user.id,
    );

    if (!movingNote) {
      return res.status(404).json({ message: 'Not bulunamadı.' });
    }

    const oldColumnId = movingNote.columnId;
    const userNotes = notes.filter((note) => note.userId === req.user.id);

    if (oldColumnId === columnId) {
      const columnNotes = userNotes
        .filter((note) => note.columnId === columnId && note.id !== movingNote.id)
        .sort((a, b) => a.position - b.position);

      const insertAt = Math.min(position, columnNotes.length);
      columnNotes.splice(insertAt, 0, movingNote);
      columnNotes.forEach((note, index) => { note.position = index; });
    } else {
      const oldColumnNotes = userNotes
        .filter((note) => note.columnId === oldColumnId && note.id !== movingNote.id)
        .sort((a, b) => a.position - b.position);
      oldColumnNotes.forEach((note, index) => { note.position = index; });

      const newColumnNotes = userNotes
        .filter((note) => note.columnId === columnId)
        .sort((a, b) => a.position - b.position);

      movingNote.columnId = columnId;
      newColumnNotes.splice(Math.min(position, newColumnNotes.length), 0, movingNote);
      newColumnNotes.forEach((note, index) => { note.position = index; });
    }

    movingNote.updatedAt = new Date().toISOString();
    await writeJsonFile(NOTES_FILE, notes);

    return res.json({ note: movingNote });
  } catch (error) {
    console.error('MOVE NOTE ERROR:', error);
    return res.status(500).json({
      message: 'Not taşınırken bir sunucu hatası oluştu.',
    });
  }
});

// DELETE /api/notes/:id — yalnızca kullanıcının kendi notunu siler.
router.delete('/:id', async (req, res) => {
  try {
    const notes = await loadNotes();
    const noteIndex = notes.findIndex(
      (item) => item.id === req.params.id && item.userId === req.user.id,
    );

    if (noteIndex === -1) {
      return res.status(404).json({ message: 'Not bulunamadı.' });
    }

    const deletedNote = notes.splice(noteIndex, 1)[0];

    // Silinen sütundaki kalan notların pozisyonlarını yeniden düzenle.
    notes
      .filter((note) => note.userId === req.user.id && note.columnId === deletedNote.columnId)
      .sort((a, b) => a.position - b.position)
      .forEach((note, index) => { note.position = index; });

    await writeJsonFile(NOTES_FILE, notes);

    return res.json({ message: 'Not başarıyla silindi.' });
  } catch (error) {
    console.error('DELETE NOTE ERROR:', error);
    return res.status(500).json({
      message: 'Not silinirken bir sunucu hatası oluştu.',
    });
  }
});

export default router;
