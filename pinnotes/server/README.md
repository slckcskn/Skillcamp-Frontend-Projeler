# PinNotes Backend

Express tabanlı PinNotes API'si. Kullanıcılar `users.json`, notlar `notes.json` dosyasında saklanır.

## Kurulum

```bash
npm install
```

`.env.example` dosyasını `.env` olarak kopyala ve `JWT_SECRET` değerini en az 32 karakterlik rastgele bir değerle değiştir.

```bash
npm run dev
```

Sunucu `http://localhost:4000` adresinde başlar. Sağlık kontrolü: `http://localhost:4000/api/health`.

## Kimlik doğrulama endpointleri

- `POST /api/auth/register` — `{ "username": "...", "password": "..." }`
- `POST /api/auth/login` — giriş yapar ve JWT'yi HttpOnly cookie olarak ayarlar.
- `GET /api/auth/me` — oturumdaki kullanıcıyı döndürür.
- `POST /api/auth/logout` — oturum cookie'sini temizler.

## Not endpointleri

Tüm not endpointleri giriş gerektirir.

- `GET /api/notes` — kullanıcının notlarını listeler.
- `GET /api/notes/:id` — tek notu getirir.
- `POST /api/notes` — not oluşturur.
- `PATCH /api/notes/:id` — başlık, Markdown içeriği, renk ve etiketleri günceller.
- `PATCH /api/notes/:id/move` — notu pano sütununda taşır.
- `DELETE /api/notes/:id` — notu siler.

Kullanıcı kimliği istek gövdesinden alınmaz; doğrulanmış JWT'den belirlenir. Parolalar Argon2 ile hash'lenir ve API cevaplarında parola bilgisi gönderilmez.

## Önemli

JSON dosyası depolama öğrenme ve küçük yerel MVP için uygundur. Çok kullanıcılı canlı ortam, çoklu sunucu veya yüksek eşzamanlılık için veritabanı ve transaction kullanan bir yapıya geçilmelidir. Üretimde HTTPS, `NODE_ENV=production` ve güçlü bir `JWT_SECRET` kullan.
