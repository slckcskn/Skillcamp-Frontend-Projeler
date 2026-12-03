import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, Pin, Plus, Search } from 'lucide-react';
import githubLogo from '../../../github.svg';
import { logout } from '../../features/auth/authSlice';
import { setColorFilter, setSearch, setTagFilter } from '../../features/notes/filtersSlice';
import { NOTE_COLORS } from '../../utils/constants';

export default function BoardHeader({ onCreate }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const notes = useSelector((state) => state.notes.items);
  const filters = useSelector((state) => state.filters);
  const tags = useMemo(() => [...new Set(notes.flatMap((note) => note.tags || []))].sort(), [notes]);
  const initials = (user?.username || 'PN').slice(0, 2).toLocaleUpperCase('tr-TR');

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-lockup">
          <span className="brand-mark"><Pin size={21} strokeWidth={2.8} /></span>
          <span className="brand-name">PinNotes</span>
          <span className="brand-pill">KANBAN</span>
          {/* href'i kendi GitHub linkinle değiştir. */}
          <a className="github-link" href="https://github.com/slckcskn/Skillcamp-Frontend-Projeler/tree/main/pinnotes" target="_blank" rel="noreferrer" title="GitHub" aria-label="GitHub">
            <img src={githubLogo} alt="" />
          </a>
        </div>

        <label className="search-box">
          <Search size={18} />
          <input value={filters.search} onChange={(event) => dispatch(setSearch(event.target.value))} placeholder="Notlarda veya etiketlerde ara... (örn: #proje)" />
          <kbd>⌘ K</kbd>
        </label>

        <div className="topbar-actions">
          <div className="color-filter" aria-label="Renge göre filtrele">
            <button className={`color-dot all-dot ${filters.color === 'all' ? 'is-selected' : ''}`} title="Tüm renkler" onClick={() => dispatch(setColorFilter('all'))} />
            {NOTE_COLORS.map((color) => <button key={color.id} className={`color-dot ${filters.color === color.id ? 'is-selected' : ''}`} style={{ backgroundColor: color.hex }} title={`${color.name} notlar`} onClick={() => dispatch(setColorFilter(filters.color === color.id ? 'all' : color.id))} />)}
          </div>
          <div className="tag-filter">
            <button className={`tag-filter-chip ${filters.tag === 'all' ? 'active' : ''}`} onClick={() => dispatch(setTagFilter('all'))}>#tümü</button>
            {tags.slice(0, 3).map((tag) => <button key={tag} className={`tag-filter-chip ${filters.tag === tag ? 'active' : ''}`} onClick={() => dispatch(setTagFilter(filters.tag === tag ? 'all' : tag))}>#{tag}</button>)}
          </div>
          <button className="primary-button new-note-button" onClick={() => onCreate()}><Plus size={18} /> <span>Yeni Not Ekle</span></button>
          <div className="profile-menu" title={user?.username}>
            <span className="avatar">{initials}</span>
            <span className="profile-name">{user?.username}</span>
            <button className="icon-button logout-button" title="Çıkış yap" onClick={() => dispatch(logout())}><LogOut size={16} /></button>
          </div>
        </div>
      </div>
      <div className="mobile-filter-row">
        <div className="color-filter">
          <button className={`color-dot all-dot ${filters.color === 'all' ? 'is-selected' : ''}`} title="Tüm renkler" onClick={() => dispatch(setColorFilter('all'))} />
          {NOTE_COLORS.map((color) => <button key={color.id} className={`color-dot ${filters.color === color.id ? 'is-selected' : ''}`} style={{ backgroundColor: color.hex }} title={color.name} onClick={() => dispatch(setColorFilter(filters.color === color.id ? 'all' : color.id))} />)}
        </div>
        <div className="tag-filter">
          <button className={`tag-filter-chip ${filters.tag === 'all' ? 'active' : ''}`} onClick={() => dispatch(setTagFilter('all'))}>#tümü</button>
          {tags.slice(0, 4).map((tag) => <button key={tag} className={`tag-filter-chip ${filters.tag === tag ? 'active' : ''}`} onClick={() => dispatch(setTagFilter(filters.tag === tag ? 'all' : tag))}>#{tag}</button>)}
        </div>
      </div>
    </header>
  );
}
