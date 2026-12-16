# Kütüphane Kataloğu - React + Vite + React Router + Axios + Tailwind CSS - skillcamp.dev

![kk1](kk-1.jpg)
![kk2](kk-2.jpg)


Google Books API veya herhangi başka bir API ile kullanıcıların kitap veya yazar ismi yazarak kitap arayabileceği bir servis geliştirmeniz gerekiyor.

Gereksinimler:

 - Input'a girilecek olan ifadeye uygun sonuçlar getirilmeli ve ekranda listelenmeli.
 - Arama sonuçları sadece ilgili form submit edildiğinde gösterilmeli.
 - Sonuçlarda kitapların kapak fotoğrafları bulunmalı.
 - Kitap listesinde "detay" adında bir buton olmalı ve bu butona tıklandığında kitap ile alakalı detay bilgiler verilmeli (sayfa sayısı, yayın tarihi vs.) Detay bilgilerini farklı bir sayfada da gösterebilirsiniz, bir modal açtırarak da gösterebilirsiniz.

## Kurulum

 - npm install
 - npm run dev

Proje kökündeki `.env` dosyasına Google Books API anahtarınızı yazın (Google Cloud Console > APIs & Services > Credentials):

VITE_GOOGLE_BOOKS_API_KEY=anahtariniz
