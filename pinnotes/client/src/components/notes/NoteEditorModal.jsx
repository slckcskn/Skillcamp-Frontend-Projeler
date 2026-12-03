import { useEffect, useRef, useState } from 'react';
import { Bold, CheckSquare, Code2, Heading1, Heading2, Italic, List, Plus, Quote, Save, Trash2, X, Eye, Pencil } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeSanitize from 'rehype-sanitize';
import { DEFAULT_NOTE, NOTE_COLORS } from '../../utils/constants';

const TOOLBAR = [
  { label: 'Kalın', icon: Bold, before: '**', after: '**' },
  { label: 'İtalik', icon: Italic, before: '*', after: '*' },
  { label: 'Başlık 1', icon: Heading1, before: '# ', after: '' },
  { label: 'Başlık 2', icon: Heading2, before: '## ', after: '' },
  { label: 'Kontrol listesi', icon: CheckSquare, before: '- [ ] ', after: '' },
  { label: 'Liste', icon: List, before: '- ', after: '' },
  { label: 'Alıntı', icon: Quote, before: '> ', after: '' },
  { label: 'Kod', icon: Code2, before: '`', after: '`' },
];

function countChecklist(markdown) {
  const boxes = markdown.match(/- \[[ xX]\]/g) || [];
  const completed = boxes.filter((item) => /\[[xX]\]/.test(item)).length;
  return { completed, total: boxes.length };
}

export default function NoteEditorModal({ note, initialColumn = 'todo', onClose, onSave, onDelete }) {
  const [form, setForm] = useState({ ...DEFAULT_NOTE, columnId: initialColumn, ...(note || {}) });
  const [tagInput, setTagInput] = useState('');
  const [mode, setMode] = useState('edit');
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const textareaRef = useRef(null);
  const lineNumbersRef = useRef(null);
  const isEditing = Boolean(note?.id);
  const checklist = countChecklist(form.contentMarkdown);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose();
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') handleSave();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // handleSave form state üzerinden her render'da güncellenir.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form]);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function addTag(event) {
    event.preventDefault();
    const tag = tagInput.trim().replace(/^#+/, '').toLocaleLowerCase('tr-TR').replace(/\s+/g, '-');
    if (tag && !form.tags.includes(tag)) update('tags', [...form.tags, tag]);
    setTagInput('');
  }

  function insertMarkdown(before, after) {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = form.contentMarkdown.slice(start, end) || 'metin';
    const next = `${form.contentMarkdown.slice(0, start)}${before}${selected}${after}${form.contentMarkdown.slice(end)}`;
    update('contentMarkdown', next);
    requestAnimationFrame(() => {
      textarea.focus();
      const caret = start + before.length + selected.length + after.length;
      textarea.setSelectionRange(caret, caret);
    });
  }

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      setSaveError('');
      await onSave({
        title: form.title.trim(),
        contentMarkdown: form.contentMarkdown,
        color: form.color,
        tags: form.tags,
        columnId: form.columnId,
      });
    } catch (error) {
      // Thunk hataları metin olarak gelir; Error nesnesindeki gibi message alanı yoktur.
      setSaveError(typeof error === 'string' ? error : error?.message || 'Not kaydedilemedi.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className={`note-editor-modal editor-${form.color}`} role="dialog" aria-modal="true" aria-labelledby="editor-heading">
        <div className="editor-topline">
          <div>
            <span className="editor-eyebrow">{isEditing ? 'NOTUNU DÜZENLE' : 'YENİ BİR NOT'}</span>
            <h2 id="editor-heading">{isEditing ? 'Notunu güncelle' : 'Aklındaki fikri yakala.'}</h2>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Kapat"><X size={21} /></button>
        </div>

        <div className="editor-field-block">
          <label className="editor-label" htmlFor="note-title">BAŞLIK <span>*</span></label>
          <input id="note-title" className="note-title-input" autoFocus value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="Notuna kısa bir başlık ver..." maxLength={120} />
        </div>

        <div className="markdown-editor-shell">
          <div className="markdown-toolbar">
            <div className="toolbar-buttons">
              {TOOLBAR.map(({ label, icon: Icon, before, after }) => <button key={label} title={label} onClick={() => insertMarkdown(before, after)} type="button"><Icon size={16} /></button>)}
            </div>
            <div className="editor-mode-switch">
              <button className={mode === 'edit' ? 'selected' : ''} onClick={() => setMode('edit')}><Pencil size={13} /> Düzenle</button>
              <button className={mode === 'preview' ? 'selected' : ''} onClick={() => setMode('preview')}><Eye size={14} /> Önizleme</button>
            </div>
          </div>
          {mode === 'edit' ? (
            <div className="markdown-input-wrap">
              <div className="line-numbers" ref={lineNumbersRef} aria-hidden="true">{form.contentMarkdown.split('\n').map((_, index) => <span key={index}>{index + 1}</span>)}</div>
              <textarea
                ref={textareaRef}
                className="markdown-textarea"
                value={form.contentMarkdown}
                onChange={(event) => update('contentMarkdown', event.target.value)}
                onScroll={(event) => { if (lineNumbersRef.current) lineNumbersRef.current.scrollTop = event.currentTarget.scrollTop; }}
                placeholder={'## Fikrini buraya yaz...\n\n- Liste oluştur\n- **Önemli** kısımları vurgula\n\n> Bir alıntı ekle'}
                spellCheck="false"
                wrap="off"
              />
            </div>
          ) : (
            <div className="markdown-preview-pane"><ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>{form.contentMarkdown || '_Önizlenecek içerik yok._'}</ReactMarkdown></div>
          )}
          <div className="markdown-statusbar">
            <span>Markdown sözdizimi aktif</span>
            <span>Satır: {form.contentMarkdown.split('\n').length} · Karakter: {form.contentMarkdown.length}</span>
            <span className="autosave-hint">● Taslak yerel formda</span>
          </div>
        </div>

        <div className="editor-options-grid">
          <div className="editor-option-section">
            <label className="editor-label">KAĞIT RENGİ</label>
            <div className="editor-color-options">
              {NOTE_COLORS.map((color) => <button key={color.id} className={`editor-color-swatch ${form.color === color.id ? 'selected' : ''}`} style={{ backgroundColor: color.hex }} title={color.name} onClick={() => update('color', color.id)} />)}
            </div>
            <p className="editor-board-hint">Notu kaydettikten sonra panoda sürükleyerek başka sütuna taşıyabilirsin.</p>
          </div>
        </div>

        <div className="editor-bottom-meta">
          <div className="tag-editor-section">
            <span className="editor-label">ETİKETLER</span>
            <div className="tag-editor-list">
              {form.tags.map((tag) => <span className="editable-tag" key={tag}>#{tag}<button title={`${tag} etiketini kaldır`} onClick={() => update('tags', form.tags.filter((item) => item !== tag))}><X size={12} /></button></span>)}
              <form className="add-tag-form" onSubmit={addTag}>
                <input value={tagInput} onChange={(event) => setTagInput(event.target.value)} placeholder="# etiket ekle" aria-label="Yeni etiket" />
                <button type="submit" title="Etiket ekle"><Plus size={14} /></button>
              </form>
            </div>
          </div>
          {checklist.total > 0 && (
            <div className="checklist-progress">
              <strong>{checklist.completed}/{checklist.total} Tamamlandı</strong>
              <div className="progress-track"><span style={{ width: `${(checklist.completed / checklist.total) * 100}%` }} /></div>
              <small>%{Math.round((checklist.completed / checklist.total) * 100)} ilerleme</small>
            </div>
          )}
        </div>

        {saveError && <p className="editor-save-error">{saveError}</p>}
        <div className="editor-footer">
          {isEditing ? <button className="delete-note-button" onClick={() => onDelete(note.id)}><Trash2 size={16} /> Notu Sil</button> : <span />}
          <div className="editor-footer-actions">
            <button className="text-button" onClick={onClose}>Vazgeç</button>
            <button className="primary-button save-note-button" onClick={handleSave} disabled={!form.title.trim() || saving}><Save size={16} /> {saving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'} <kbd>⌘↵</kbd></button>
          </div>
        </div>
      </section>
    </div>
  );
}
