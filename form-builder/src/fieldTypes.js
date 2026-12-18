export const FIELD_TYPES = [
  {
    type: 'header',
    label: 'Header',
    icon: 'title',
    defaultLabel: 'Bölüm Başlığı',
    defaultPlaceholder: 'Alt başlık açıklaması',
  },
  {
    type: 'label',
    label: 'Label',
    icon: 'label',
    defaultLabel: 'Bilgi Etiketi',
    defaultPlaceholder: 'Kısa açıklama metni',
  },
  {
    type: 'paragraph',
    label: 'Paragraph',
    icon: 'subject',
    defaultLabel: 'Paragraf Metni',
    defaultPlaceholder:
      'Kullanıcıya gösterilecek açıklama paragrafını buraya yazın.',
  },
  {
    type: 'line-break',
    label: 'Line Break',
    icon: 'horizontal_rule',
    defaultLabel: 'Ayırıcı Çizgi',
    defaultPlaceholder: '',
  },
  {
    type: 'dropdown',
    label: 'Dropdown',
    icon: 'arrow_drop_down_circle',
    defaultLabel: 'Seçim Listesi',
    defaultPlaceholder: 'Seçiniz...',
    defaultOptions: 'Seçenek 1, Seçenek 2, Seçenek 3',
  },
  {
    type: 'tags',
    label: 'Tags',
    icon: 'sell',
    defaultLabel: 'Etiketler',
    defaultPlaceholder: 'Etiket seçin',
    defaultOptions: 'Tasarım, Yazılım, Ürün',
  },
  {
    type: 'checkboxes',
    label: 'Checkboxes',
    icon: 'check_box',
    defaultLabel: 'Onay Kutuları',
    defaultPlaceholder: '',
    defaultOptions: 'Seçenek A, Seçenek B, Seçenek C',
  },
  {
    type: 'multiple-choice',
    label: 'Multiple Choice',
    icon: 'radio_button_checked',
    defaultLabel: 'Çoktan Seçmeli',
    defaultPlaceholder: '',
    defaultOptions: 'Evet, Hayır, Belki',
  },
  {
    type: 'text-input',
    label: 'Text Input',
    icon: 'short_text',
    defaultLabel: 'Metin Alanı',
    defaultPlaceholder: 'Metin giriniz...',
  },
  {
    type: 'email',
    label: 'Email',
    icon: 'mail',
    defaultLabel: 'E-posta Adresi',
    defaultPlaceholder: 'ad@alanadi.com',
  },
  {
    type: 'number-input',
    label: 'Number Input',
    icon: 'pin',
    defaultLabel: 'Sayısal Değer',
    defaultPlaceholder: '0',
  },
  {
    type: 'phone-number',
    label: 'Phone Number',
    icon: 'call',
    defaultLabel: 'Telefon Numarası',
    defaultPlaceholder: '+90 5XX XXX XX XX',
  },
  {
    type: 'multi-line-input',
    label: 'Multi-line Input',
    icon: 'notes',
    defaultLabel: 'Çok Satırlı Metin',
    defaultPlaceholder: 'Detayları yazınız...',
  },
  {
    type: 'two-column-row',
    label: 'Two Column Row',
    icon: 'view_column_2',
    defaultLabel: '2 Sütunlu Satır',
    defaultPlaceholder: 'Sütun alanı',
  },
  {
    type: 'three-columns-row',
    label: 'Three Columns Row',
    icon: 'view_column',
    defaultLabel: '3 Sütunlu Satır',
    defaultPlaceholder: 'Sütun alanı',
  },
  {
    type: 'four-columns-row',
    label: 'Four Columns Row',
    icon: 'grid_view',
    defaultLabel: '4 Sütunlu Satır',
    defaultPlaceholder: 'Sütun alanı',
  },
  {
    type: 'image',
    label: 'Image',
    icon: 'image',
    defaultLabel: 'Görsel Alanı',
    defaultPlaceholder: 'Görsel başlığı veya açıklaması',
  },
  {
    type: 'rating',
    label: 'Rating',
    icon: 'star',
    defaultLabel: 'Değerlendirme',
    defaultPlaceholder: '1-5 arası puanlayın',
  },
  {
    type: 'date',
    label: 'Date',
    icon: 'calendar_today',
    defaultLabel: 'Tarih',
    defaultPlaceholder: '',
  },
  {
    type: 'signature',
    label: 'Signature',
    icon: 'draw',
    defaultLabel: 'İmza Alanı',
    defaultPlaceholder: 'İmzanızı çizin',
  },
  {
    type: 'website',
    label: 'Website',
    icon: 'language',
    defaultLabel: 'Web Sitesi',
    defaultPlaceholder: 'https://',
  },
  {
    type: 'file-attachment',
    label: 'File Attachment',
    icon: 'attach_file',
    defaultLabel: 'Dosya Eki',
    defaultPlaceholder: 'Ek dosya seçin',
  },
  {
    type: 'range',
    label: 'Range',
    icon: 'tune',
    defaultLabel: 'Aralık Seçici',
    defaultPlaceholder: '0 - 100',
  },
  {
    type: 'camera',
    label: 'Camera',
    icon: 'photo_camera',
    defaultLabel: 'Kamera Çekimi',
    defaultPlaceholder: 'Fotoğraf çek veya yükle',
  },
  {
    type: 'file-upload',
    label: 'File Upload',
    icon: 'upload_file',
    defaultLabel: 'Dosya Yükleme',
    defaultPlaceholder: 'Dosya sürükleyin veya seçin',
  },
]

export const TYPE_MAP = Object.fromEntries(
  FIELD_TYPES.map((item) => [item.type, item]),
)

const OPTION_TYPES = new Set([
  'dropdown',
  'tags',
  'checkboxes',
  'multiple-choice',
])

const REQUIRED_TYPES = new Set([
  'text-input',
  'email',
  'number-input',
  'phone-number',
  'multi-line-input',
  'website',
  'date',
  'dropdown',
  'multiple-choice',
  'two-column-row',
  'three-columns-row',
  'four-columns-row',
  'file-attachment',
  'file-upload',
  'camera',
])

export function hasOptions(type) {
  return OPTION_TYPES.has(type)
}

export function supportsRequired(type) {
  return REQUIRED_TYPES.has(type)
}

export function parseOptions(value) {
  return String(value || '')
    .split(',')
    .map((option) => option.trim())
    .filter(Boolean)
    .slice(0, 50)
}

export function isSafeImageUrl(value) {
  if (typeof value !== 'string') return false
  const url = value.trim()
  if (url.length > 2_000_000) return false
  return /^https?:\/\//i.test(url) || /^data:image\//i.test(url)
}

function newId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `fld_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

export function createField(type) {
  const definition = TYPE_MAP[type]
  if (!definition) return null

  return {
    id: newId(),
    type,
    label: definition.defaultLabel,
    placeholder: definition.defaultPlaceholder || '',
    required: false,
    options: definition.defaultOptions || '',
    imageUrl: '',
  }
}

function text(value, fallback = '', limit = 500) {
  return typeof value === 'string' ? value.slice(0, limit) : fallback
}

export function normalizeSchema(data) {
  if (!data || typeof data !== 'object' || !Array.isArray(data.fields)) {
    throw new Error('Geçersiz form dosyası: "fields" dizisi bulunamadı.')
  }

  const seenIds = new Set()
  const fields = []

  for (const raw of data.fields.slice(0, 200)) {
    if (!raw || typeof raw !== 'object' || !TYPE_MAP[raw.type]) continue

    let id = text(raw.id, '', 100)
    if (!id || seenIds.has(id)) id = newId()
    seenIds.add(id)

    fields.push({
      id,
      type: raw.type,
      label: text(raw.label, TYPE_MAP[raw.type].defaultLabel),
      placeholder: text(raw.placeholder, ''),
      required: Boolean(raw.required),
      options: Array.isArray(raw.options)
        ? text(raw.options.join(', '), '', 2000)
        : text(raw.options, '', 2000),
      imageUrl: isSafeImageUrl(raw.imageUrl) ? raw.imageUrl.trim() : '',
    })
  }

  return { version: 1, fields }
}
