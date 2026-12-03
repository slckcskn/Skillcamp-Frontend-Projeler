import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { notesService } from '../../services/notesService';
import { getApiError } from '../../services/api';

export const fetchNotes = createAsyncThunk('notes/fetchAll', async (userId, { rejectWithValue }) => {
  try { return await notesService.getAll(userId); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const createNote = createAsyncThunk('notes/create', async ({ userId, input }, { rejectWithValue }) => {
  try { return await notesService.create(userId, input); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const updateNote = createAsyncThunk('notes/update', async ({ userId, id, changes }, { rejectWithValue }) => {
  try { return await notesService.update(userId, id, changes); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const moveNote = createAsyncThunk('notes/move', async ({ userId, id, destination }, { rejectWithValue }) => {
  try { return await notesService.move(userId, id, destination); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const deleteNote = createAsyncThunk('notes/delete', async ({ userId, id }, { rejectWithValue }) => {
  try { await notesService.remove(userId, id); return id; } catch (error) { return rejectWithValue(getApiError(error)); }
});

const notesSlice = createSlice({
  name: 'notes',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    clearNotes(state) { state.items = []; state.status = 'idle'; state.error = null; },
    optimisticallyMove(state, action) {
      const { id, columnId, position } = action.payload;
      const moving = state.items.find((note) => note.id === id);
      if (!moving) return;
      const oldColumnId = moving.columnId;
      const oldColumn = state.items.filter((note) => note.columnId === oldColumnId && note.id !== id).sort((a, b) => a.position - b.position);
      oldColumn.forEach((note, index) => { note.position = index; });
      const target = state.items.filter((note) => note.columnId === columnId && note.id !== id).sort((a, b) => a.position - b.position);
      const insertAt = Math.max(0, Math.min(position, target.length));
      moving.columnId = columnId;
      target.splice(insertAt, 0, moving);
      target.forEach((note, index) => { note.position = index; });
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchNotes.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchNotes.fulfilled, (state, action) => { state.items = action.payload; state.status = 'idle'; })
      .addCase(fetchNotes.rejected, (state, action) => { state.status = 'failed'; state.error = action.payload; })
      .addCase(createNote.fulfilled, (state, action) => { state.items.push(action.payload); })
      .addCase(updateNote.fulfilled, (state, action) => { state.items = state.items.map((note) => note.id === action.payload.id ? action.payload : note); })
      .addCase(moveNote.fulfilled, (state, action) => {
        // Sunucu sıralama bilgisini döndürürse bu kayıt senkronize edilir.
        if (action.payload) state.items = state.items.map((note) => note.id === action.payload.id ? action.payload : note);
      })
      .addCase(moveNote.rejected, (state, action) => { state.error = action.payload; })
      .addCase(deleteNote.fulfilled, (state, action) => { state.items = state.items.filter((note) => note.id !== action.payload); });
  },
});

export const { clearNotes, optimisticallyMove } = notesSlice.actions;
export default notesSlice.reducer;
