import { useState } from 'react'
import { isSafeImageUrl, parseOptions } from '../fieldTypes'
import SignaturePad from './SignaturePad'

const inputClass =
  'w-full rounded border border-outline-variant bg-surface-lowest px-3 py-2 text-sm text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary disabled:cursor-not-allowed disabled:bg-surface-low disabled:text-on-surface-variant'

const selectClass = `${inputClass} pr-8`

const uploadClass =
  'flex min-h-20 items-center justify-center gap-2 rounded border border-dashed border-outline-variant bg-surface-low px-3 py-4 text-on-surface-variant'

function RatingControl({ disabled }) {
  const [value, setValue] = useState(0)

  return (
    <div className="flex items-center gap-1" role="group" aria-label="Değerlendirme">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={disabled}
          onClick={() => setValue(star)}
          aria-label={`${star} yıldız`}
          aria-pressed={value >= star}
          className={`inline-flex h-8 w-8 items-center justify-center rounded border transition-colors disabled:cursor-not-allowed ${
            value >= star
              ? 'border-primary bg-surface-high text-primary'
              : 'border-outline-variant bg-surface-lowest text-on-surface-variant'
          }`}
        >
          <span
            className="material-symbols-outlined text-lg"
            style={{ fontVariationSettings: value >= star ? "'FILL' 1" : "'FILL' 0" }}
          >
            star
          </span>
        </button>
      ))}
    </div>
  )
}

function RangeControl({ disabled }) {
  const [value, setValue] = useState(50)

  return (
    <div className="flex items-center gap-3">
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        disabled={disabled}
        onChange={(event) => setValue(Number(event.target.value))}
        className="w-full accent-primary disabled:cursor-not-allowed"
        aria-label="Aralık"
      />
      <span className="w-8 shrink-0 text-right font-mono text-xs tabular-nums text-on-surface-variant">
        {value}
      </span>
    </div>
  )
}

function OptionList({ field, disabled, variant }) {
  const options = parseOptions(field.options)

  if (options.length === 0) {
    return <p className="text-xs text-on-surface-variant">Seçenek eklenmedi.</p>
  }

  if (variant === 'tags') {
    return (
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option}
            className="tag-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-outline-variant bg-surface-low px-2.5 py-1 text-xs text-on-surface"
          >
            <input
              type="checkbox"
              disabled={disabled}
              className="accent-primary disabled:cursor-not-allowed"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    )
  }

  if (variant === 'checkboxes') {
    return (
      <div className="flex flex-col gap-1.5">
        {options.map((option) => (
          <label
            key={option}
            className="inline-flex items-center gap-2 text-sm text-on-surface"
          >
            <input
              type="checkbox"
              disabled={disabled}
              className="accent-primary disabled:cursor-not-allowed"
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-1.5">
      {options.map((option) => (
        <label
          key={option}
          className="inline-flex items-center gap-2 text-sm text-on-surface"
        >
          <input
            type="radio"
            name={field.id}
            required={field.required}
            disabled={disabled}
            className="accent-primary disabled:cursor-not-allowed"
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
  )
}

export default function FieldControl({ field, mode }) {
  const disabled = mode === 'edit'

  switch (field.type) {
    case 'header':
      return (
        <div className="border-b border-outline-variant pb-2">
          <h3 className="font-display text-xl font-semibold text-on-surface">
            {field.label || 'Bölüm Başlığı'}
          </h3>
          {field.placeholder && (
            <p className="mt-0.5 text-sm text-on-surface-variant">
              {field.placeholder}
            </p>
          )}
        </div>
      )

    case 'label':
      return (
        <div>
          <span className="text-sm font-semibold text-on-surface">
            {field.label || 'Bilgi Etiketi'}
          </span>
          {field.placeholder && (
            <p className="text-xs text-on-surface-variant">{field.placeholder}</p>
          )}
        </div>
      )

    case 'paragraph':
      return (
        <p className="whitespace-pre-wrap text-sm text-on-surface-variant">
          {field.placeholder || field.label}
        </p>
      )

    case 'line-break':
      return <hr className="border-outline-variant" />

    case 'dropdown': {
      const options = parseOptions(field.options)
      return (
        <select
          defaultValue=""
          required={field.required}
          disabled={disabled}
          className={selectClass}
        >
          <option value="" disabled>
            {field.placeholder || 'Seçiniz...'}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )
    }

    case 'tags':
      return <OptionList field={field} disabled={disabled} variant="tags" />

    case 'checkboxes':
      return (
        <OptionList field={field} disabled={disabled} variant="checkboxes" />
      )

    case 'multiple-choice':
      return (
        <OptionList field={field} disabled={disabled} variant="multiple-choice" />
      )

    case 'email':
      return (
        <input
          type="email"
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )

    case 'number-input':
      return (
        <input
          type="number"
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )

    case 'phone-number':
      return (
        <input
          type="tel"
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )

    case 'website':
      return (
        <input
          type="url"
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )

    case 'date':
      return (
        <input
          type="date"
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )

    case 'multi-line-input':
      return (
        <textarea
          rows={3}
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={`${inputClass} resize-y`}
        />
      )

    case 'two-column-row':
    case 'three-columns-row':
    case 'four-columns-row': {
      const count =
        field.type === 'two-column-row'
          ? 2
          : field.type === 'three-columns-row'
            ? 3
            : 4
      const gridClass =
        count === 2
          ? 'grid-cols-2'
          : count === 3
            ? 'grid-cols-2 sm:grid-cols-3'
            : 'grid-cols-2 sm:grid-cols-4'

      return (
        <div className={`grid gap-2 ${gridClass}`}>
          {Array.from({ length: count }, (_, index) => (
            <input
              key={index}
              type="text"
              placeholder={`Sütun ${index + 1}`}
              aria-label={`Sütun ${index + 1}`}
              required={field.required}
              disabled={disabled}
              className={inputClass}
            />
          ))}
        </div>
      )
    }

    case 'image': {
      const imageUrl = isSafeImageUrl(field.imageUrl) ? field.imageUrl.trim() : ''
      if (imageUrl) {
        return (
          <img
            src={imageUrl}
            alt={field.placeholder || field.label || 'Görsel'}
            loading="lazy"
            className="max-h-48 w-full rounded border border-outline-variant object-cover"
          />
        )
      }
      return (
        <div className="flex h-24 items-center justify-center gap-2 rounded border border-dashed border-outline-variant bg-surface-low text-on-surface-variant">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            image
          </span>
          <span className="text-xs">
            {field.placeholder || 'Görsel Önizleme'}
          </span>
        </div>
      )
    }

    case 'rating':
      return <RatingControl disabled={disabled} />

    case 'range':
      return <RangeControl disabled={disabled} />

    case 'signature':
      return disabled ? (
        <div className="flex h-24 items-center justify-center gap-2 rounded border border-dashed border-outline-variant bg-surface-low text-on-surface-variant">
          <span className="material-symbols-outlined text-xl" aria-hidden="true">
            draw
          </span>
          <span className="text-xs">{field.placeholder || 'İmza Alanı'}</span>
        </div>
      ) : (
        <SignaturePad placeholder={field.placeholder} />
      )

    case 'camera':
      return (
        <label
          className={`${uploadClass} ${disabled ? '' : 'cursor-pointer'}`}
        >
          <span className="material-symbols-outlined text-xl text-primary" aria-hidden="true">
            photo_camera
          </span>
          <span className="text-xs">{field.placeholder || 'Fotoğraf çek veya yükle'}</span>
          {!disabled && (
            <input
              type="file"
              accept="image/*"
              capture="environment"
              required={field.required}
              className="sr-only"
            />
          )}
        </label>
      )

    case 'file-attachment':
    case 'file-upload': {
      const icon = field.type === 'file-attachment' ? 'attach_file' : 'upload_file'
      return (
        <label
          className={`${uploadClass} ${disabled ? '' : 'cursor-pointer'}`}
        >
          <span className="material-symbols-outlined text-xl text-primary" aria-hidden="true">
            {icon}
          </span>
          <span className="text-xs">
            {field.placeholder || 'Dosya Seçin'}
          </span>
          {!disabled && (
            <input type="file" required={field.required} className="sr-only" />
          )}
        </label>
      )
    }

    case 'text-input':
    default:
      return (
        <input
          type="text"
          placeholder={field.placeholder}
          required={field.required}
          disabled={disabled}
          className={inputClass}
        />
      )
  }
}
