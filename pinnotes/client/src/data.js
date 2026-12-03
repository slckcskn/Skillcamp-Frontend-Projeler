// Yalnızca mock modunda kullanılan örnek notlar. Gerçek backend'e geçince bu dosya kullanılmaz.
export const DEMO_NOTES = [
  {
    id: 'demo-note-1',
    title: '🛒 Haftalık Alışveriş Listesi',
    contentMarkdown: '- [x] Organik süt & yulaf\n- [x] Köy yumurtası\n- [ ] Etiyopya filtre kahvesi ☕\n- [ ] Avokado & misket limonu',
    color: 'yellow', tags: ['kişisel'], columnId: 'todo', position: 0,
    createdAt: '2026-11-20T10:00:00.000Z', updatedAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 'demo-note-2',
    title: '📚 Okuma & Araştırma Listesi',
    contentMarkdown: '> Her gün %1 daha iyi olmak, yılda 37 kat gelişim getirir.\n\n- Atomik Alışkanlıklar (James Clear)\n- Tasarım Odaklı Düşünme',
    color: 'purple', tags: ['kitap'], columnId: 'todo', position: 1,
    createdAt: '2026-11-19T10:00:00.000Z', updatedAt: '2026-11-19T10:00:00.000Z',
  },
  {
    id: 'demo-note-3',
    title: '🎨 Analog Moodboard Tasarımı',
    contentMarkdown: 'İskandinav defter estetiği, doğal keten ve mantar dokusu birleşimi.',
    color: 'pink', tags: ['fikir'], columnId: 'todo', position: 2,
    createdAt: '2026-11-18T10:00:00.000Z', updatedAt: '2026-11-18T10:00:00.000Z',
  },
  {
    id: 'demo-note-4',
    title: '🚀 PinNotes v1.0 Sprint',
    contentMarkdown: '## Sprint hedefleri\n- [x] Sol menüyü kaldırma & Kanban\n- [ ] Hafif Markdown düzenleyici modalı\n- [ ] JSON API bağlantısı\n\n**İlerleme:** %75',
    color: 'blue', tags: ['proje', 'sprint-42'], columnId: 'inProgress', position: 0,
    createdAt: '2026-11-20T09:00:00.000Z', updatedAt: '2026-11-20T11:00:00.000Z',
  },
  {
    id: 'demo-note-5',
    title: '⚡ Optimistic UI & State',
    contentMarkdown: 'Sürükle-bırak için anında DOM güncellemesi.\n\n```js\ndispatch(moveNote({ id, columnId }))\n```',
    color: 'pink', tags: ['yazılım'], columnId: 'inProgress', position: 1,
    createdAt: '2026-11-19T16:45:00.000Z', updatedAt: '2026-11-19T16:45:00.000Z',
  },
  {
    id: 'demo-note-6',
    title: '🌿 Hafta Sonu Doğa Yürüyüşü',
    contentMarkdown: '- [x] Sapanca göl kenarı 6 km yürüyüş\n- [x] Kamp ocağında taze filtre kahve\n- [x] Dijital detoks',
    color: 'green', tags: ['kişisel'], columnId: 'done', position: 0,
    createdAt: '2026-11-17T08:00:00.000Z', updatedAt: '2026-11-20T08:00:00.000Z',
  },
  {
    id: 'demo-note-7',
    title: '📌 Mantar Doku & Gölge Efektleri',
    contentMarkdown: 'Post-it kağıtlarında doğal derinlik veren iki katmanlı box-shadow ve rotasyon parametreleri tamamlandı.',
    color: 'yellow', tags: ['proje'], columnId: 'done', position: 1,
    createdAt: '2026-11-16T08:00:00.000Z', updatedAt: '2026-11-18T08:00:00.000Z',
  },
  {
    id: 'demo-note-8',
    title: '🎯 PinNotes Marka Prensipleri',
    contentMarkdown: '1. **Sıcaklık:** Soğuk dijital kutular yerine pastel kağıt hissi.\n2. **Hafiflik:** Karmaşık menüler yerine sade pano.\n3. **Odak:** Sade Markdown ve etiket filtreleme.',
    color: 'peach', tags: ['sabit'], columnId: 'pinned', position: 0,
    createdAt: '2026-11-15T08:00:00.000Z', updatedAt: '2026-11-18T08:00:00.000Z',
  },
];
