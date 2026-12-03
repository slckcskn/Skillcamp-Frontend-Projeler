export const BOARD_COLUMNS = [
  { id: 'todo', title: 'Yapılacaklar / Fikirler', shortTitle: 'Yapılacaklar', icon: '📋', dot: 'clay' },
  { id: 'inProgress', title: 'İşlemde / Odak', shortTitle: 'İşlemde', icon: '⏳', dot: 'orange' },
  { id: 'done', title: 'Tamamlandı', shortTitle: 'Tamamlandı', icon: '✅', dot: 'sage' },
  { id: 'pinned', title: 'Sabitlenenler / Arşiv', shortTitle: 'Sabitlenenler', icon: '📌', dot: 'amber' },
];

export const NOTE_COLORS = [
  { id: 'yellow', name: 'Sarı', hex: '#fde047', surface: 'note-yellow' },
  { id: 'pink', name: 'Pembe', hex: '#f9a8d4', surface: 'note-pink' },
  { id: 'green', name: 'Yeşil', hex: '#86efac', surface: 'note-green' },
  { id: 'blue', name: 'Mavi', hex: '#93c5fd', surface: 'note-blue' },
  { id: 'purple', name: 'Lila', hex: '#c4b5fd', surface: 'note-purple' },
  { id: 'peach', name: 'Şeftali', hex: '#fdba74', surface: 'note-peach' },
];

export const DEFAULT_NOTE = {
  title: '',
  contentMarkdown: '',
  color: 'yellow',
  tags: [],
  columnId: 'todo',
  position: 0,
};
