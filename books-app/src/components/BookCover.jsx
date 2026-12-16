import { useState } from 'react'

// Kitap kapağı. Kapak adresi yoksa ya da görsel yüklenemezse (kırık bağlantı, engellenen istek)
// kitap ikonlu bir yer tutucu gösterir; böylece kartların düzeni bozulmaz.
// Hata durumu "failedSrc" olarak tutulur: src değişince yer tutucu kendiliğinden kalkar.
export default function BookCover({ src, alt, className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const failed = failedSrc === src

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (kapak görseli yok)`}
        className={`flex items-center justify-center bg-surface-container text-on-surface-variant ${className}`}
      >
        <span className="material-symbols-outlined text-[40px]" aria-hidden="true">
          menu_book
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  )
}
