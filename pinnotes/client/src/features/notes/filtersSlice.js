import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: { search: '', color: 'all', tag: 'all' },
  reducers: {
    setSearch(state, action) { state.search = action.payload; },
    setColorFilter(state, action) { state.color = action.payload; },
    setTagFilter(state, action) { state.tag = action.payload; },
    clearFilters(state) { state.search = ''; state.color = 'all'; state.tag = 'all'; },
  },
});

export const { setSearch, setColorFilter, setTagFilter, clearFilters } = filtersSlice.actions;
export default filtersSlice.reducer;
