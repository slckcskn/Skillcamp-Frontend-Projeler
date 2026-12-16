// Google Books API'nin ham cevabını uygulamanın kullanacağı sade ve güvenli şekle çeviren yardımcılar.
//
// Neden ayrı bir katman? API cevabındaki birçok alan opsiyoneldir:
// bir kitabın kapağı, sayfa sayısı, ISBN'i veya açıklaması olmayabilir.
// Bu dönüşümü tek yerde yaparsak arayüzdeki her bileşen "undefined" kontrolü yazmak zorunda kalmaz.

export const UNKNOWN = 'Belirtilmemiş'

// API'deki tek bir "volume" nesnesini sade bir kitap nesnesine dönüştürür.
// Örnek ham veri:
// {
//   id: "zyTCAlFPjgYC",
//   volumeInfo: {
//     title: "Kürk Mantolu Madonna",
//     authors: ["Sabahattin Ali"],
//     publishedDate: "1943",
//     pageCount: 160,
//     imageLinks: { thumbnail: "http://books.google.com/..." },
//     industryIdentifiers: [{ type: "ISBN_13", identifier: "978..." }],
//     ...
//   }
// }
export function normalizeBook(item = {}) {
  const info = item.volumeInfo ?? {}

  // Kapak: API bazen "thumbnail", bazen "smallThumbnail" verir; hiçbiri yoksa boş string kalır
  // (arayüzde BookCover bileşeni yer tutucu görsel gösterir).
  // Bazı eski kayıtlarda adres "http://" gelir; sayfa https ise tarayıcı karışık içerik olarak engeller,
  // bu yüzden başını "https://" yapıyoruz.
  const cover = (info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail ?? '').replace(
    /^http:\/\//,
    'https://',
  )

  // ISBN: önce 13 haneli ISBN'i ara, yoksa 10 haneliye düş. Hiçbiri yoksa boş kalır.
  const identifiers = info.industryIdentifiers ?? []
  const isbn =
    identifiers.find((i) => i.type === 'ISBN_13')?.identifier ??
    identifiers.find((i) => i.type === 'ISBN_10')?.identifier ??
    ''

  return {
    id: item.id ?? '',
    title: info.title ?? 'İsimsiz Eser',
    subtitle: info.subtitle ?? '',
    authors: info.authors?.length ? info.authors : [], // boşsa arayüz "Yazar belirtilmemiş" yazar
    description: info.description ?? '',
    publisher: info.publisher ?? '',
    publishedDate: info.publishedDate ?? '', // "1943" veya "1943-05-18" gibi gelebilir
    pageCount: info.pageCount ?? null,
    language: info.language ?? '', // "tr", "en" gibi dil kodları
    categories: info.categories ?? [],
    isbn,
    cover,
  }
}

// Kitap kartındaki kısa künye: "1943 · 160 s."
// Tarihten yalnızca yılın ilk 4 karakterini alırız; alan yoksa tire gösterilir.
export function formatMeta(book) {
  const year = book.publishedDate.slice(0, 4) || '—'
  const pages = book.pageCount ? `${book.pageCount} s.` : '—'
  return `${year} · ${pages}`
}
