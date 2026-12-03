import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authService } from '../../services/authService';
import { getApiError } from '../../services/api';

export const checkSession = createAsyncThunk('auth/checkSession', async () => authService.getCurrentUser());
export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
  try { return await authService.login(credentials); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const register = createAsyncThunk('auth/register', async (credentials, { rejectWithValue }) => {
  try { return await authService.register(credentials); } catch (error) { return rejectWithValue(getApiError(error)); }
});
export const logout = createAsyncThunk('auth/logout', async () => authService.logout());

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, status: 'checking', error: null },
  reducers: { clearAuthError(state) { state.error = null; } },
  extraReducers(builder) {
    builder
      .addCase(checkSession.pending, (state) => { state.status = 'checking'; })
      .addCase(checkSession.fulfilled, (state, action) => { state.user = action.payload; state.status = 'idle'; })
      .addCase(checkSession.rejected, (state) => { state.user = null; state.status = 'idle'; })
      .addCase(login.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(login.fulfilled, (state, action) => { state.user = action.payload; state.status = 'idle'; })
      .addCase(login.rejected, (state, action) => { state.status = 'idle'; state.error = action.payload || 'Giriş yapılamadı.'; })
      .addCase(register.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(register.fulfilled, (state, action) => { state.user = action.payload; state.status = 'idle'; })
      .addCase(register.rejected, (state, action) => { state.status = 'idle'; state.error = action.payload || 'Kayıt oluşturulamadı.'; })
      .addCase(logout.fulfilled, (state) => { state.user = null; state.status = 'idle'; });
  },
});

export const { clearAuthError } = authSlice.actions;
export default authSlice.reducer;
