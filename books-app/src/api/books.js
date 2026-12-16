import axios from 'axios'
import { normalizeBook } from './normalize.js'

// ============================================================================
// Google Books API istemcisi
// Doküman: https://developers.google.com/books/docs/v1/using
// ============================================================================

// --- 1) API anahtarı ---
// Vite, .env dosyasındaki YALNIZCA "VITE_" ile başlayan değişkenleri tarayıcı koduna aktarır.
// DİKKAT: Bu değer derlenen JavaScript'in içine gömülür, yani tarayıcıdan görülebilir.
// Google Books anahtarı için bu normaldir; yine de Google Cloud konsolunda anahtarı
// "HTTP referrer" kısıtıyla yalnızca sitenin adresine sınırlamak iyi bir alışkanlıktır.
const API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY ?? ''

// Tek seferde istenen kitap sayısı. Google Books en fazla 40 kabul eder.
// Bu uygulamada sayfalama yok; 3 sütunlu ızgarada dengeli dursun diye 15 seçildi.
const MAX_RESULTS = 15

// --- 2) Axios örneği ---
// axios.create ile ortak ayarları tek yerde tanımlarız:
//   baseURL: her istekte otomatik olarak adresin başına eklenir.
//   timeout: sunucu 10 saniye içinde cevap vermezse istek iptal edilir; arayüz sonsuza kadar beklemez.
const googleBooks = axios.create({
  baseURL: 'https://www.googleapis.com/books/v1',
  timeout: 10000,
})

// Anahtar yoksa istek atmadan anlaşılır bir hata fırlatırız.
// (Google Books anahtarsız da cevap verir ama paylaşılan kotada neredeyse her zaman 429 döner.)
function requireKey() {
  if (!API_KEY) {
    const error = new Error('Google Books API anahtarı tanımlı değil')
    error.code = 'MISSING_API_KEY'
    throw error
  }
}

// --- 3) Kitap arama ---
// İstek: GET https://www.googleapis.com/books/v1/volumes?q=<ifade>&maxResults=15&key=<anahtar>
//   q        : Aranacak ifade. Google Books bunu kitap adı, yazar, yayınevi gibi alanlarda arar.
//   maxResults: Dönecek maksimum kitap sayısı.
//   key      : API anahtarı.
//
// Cevabın şekli:
//   { totalItems: 123, items: [ { id, volumeInfo: {...}, saleInfo: {...}, ... } ] }
// "items" alanı hiç sonuç yoksa hiç gelmeyebilir; bu yüzden "?? []" ile güvenceye alıyoruz.
//
// Parametreleri elle "?q=" + query diye birleştirmiyoruz; axios'un "params" özelliği
// Türkçe karakterleri ve boşlukları URL için kendisi kodlar (encodeURIComponent).
export async function searchBooks(query) {
  requireKey()

  const { data } = await googleBooks.get('/volumes', {
    params: {
      q: query,
      maxResults: MAX_RESULTS,
      key: API_KEY,
    },
  })

  // data.totalItems toplam eşleşme sayısıdır; bu uygulamada sayfalama olmadığı için kullanılmıyor.
  return (data.items ?? []).map(normalizeBook)
}

// --- 4) Tek kitap ---
// İstek: GET https://www.googleapis.com/books/v1/volumes/{id}?key=<anahtar>
// Detay sayfası doğrudan açıldığında (sayfa yenileme veya paylaşılan bağlantı) kitap bilgisi
// router state'inde hazır olmaz; bu fonksiyonla ID üzerinden yeniden çekeriz.
// ID adresin bir parçası olduğu için encodeURIComponent ile güvenli hale getirilir.
export async function getBookById(id) {
  requireKey()

  const { data } = await googleBooks.get(`/volumes/${encodeURIComponent(id)}`, {
    params: { key: API_KEY },
  })

  return normalizeBook(data)
}

// --- 5) Hataları anlamlı Türkçe mesajlara çevirme ---
// Axios'ta hata üç farklı yerden gelebilir:
//   a) error.response varsa sunucu bir HTTP durum koduyla cevap vermiştir (400, 404, 429, 500...).
//   b) error.response yoksa istek hiç tamamlanmamıştır: internet yok, CORS, zaman aşımı...
//   c) Axios dışı bir hata (ör. bizim MISSING_API_KEY hatamız).
// axios.isAxiosError bu ayrımı güvenli biçimde yapmamızı sağlar.
export function getErrorMessage(error) {
  if (error?.code === 'MISSING_API_KEY') {
    return 'API anahtarı bulunamadı. Proje kökündeki .env dosyasına VITE_GOOGLE_BOOKS_API_KEY değerini yazıp uygulamayı yeniden başlatın.'
  }

  if (!axios.isAxiosError(error)) {
    return 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.'
  }

  if (error.code === 'ECONNABORTED') {
    return 'İstek zaman aşımına uğradı. İnternet bağlantınızı kontrol edip tekrar deneyin.'
  }

  if (!error.response) {
    return 'Sunucuya ulaşılamadı. İnternet bağlantınızı kontrol edin.'
  }

  const status = error.response.status

  if (status === 400) {
    return 'API anahtarı geçersiz görünüyor. .env dosyasındaki anahtarı kontrol edin.'
  }
  if (status === 404) {
    return 'Aradığınız kitap bulunamadı.'
  }
  if (status === 429) {
    return 'Google Books istek limiti aşıldı. Lütfen biraz bekleyip tekrar deneyin.'
  }
  if (status >= 500) {
    return 'Google Books servisi şu anda yanıt vermiyor. Lütfen daha sonra tekrar deneyin.'
  }

  return `İstek sırasında bir hata oluştu (HTTP ${status}).`
}
