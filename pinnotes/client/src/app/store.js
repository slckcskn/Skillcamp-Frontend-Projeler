import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import notesReducer from '../features/notes/notesSlice';
import filtersReducer from '../features/notes/filtersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    notes: notesReducer,
    filters: filtersReducer,
  },
});
