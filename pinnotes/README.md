# PinNotes - React + Vite + Redux + React Router + Tailwind

[PINNOTES](https://pinnotes-scdev.netlify.app/)

 frontend'i ve Express backend'i olan kişisel not / Kanban uygulaması.

## Gereksinimler

- Kullanıcı yeni not oluşturabilmelidir.
- Oluşturulan not düzenlenebilmelidir.
- Oluşturulan not silinebilmelidir.
- İlgili browser penceresi kapatıldığında yazılmış olan notlar kaybedilmemelidir.

![pn1](pinnotes-1.jpg)
![pn2](pinnotes-2.jpg)
![pn3](pinnotes-3.jpg)
![pn4](pinnotes-4.jpg)
![pn5](pinnotes-5.jpg)

## 1. Projeyi hazırlama

İki ayrı terminal aç. `client` ve `server` klasörleri birbirinden bağımsız çalışır.

## 2. Backend'i başlatma

İlk terminalde:

cd server

`.env` dosyasındaki `JWT_SECRET` değerini en az 32 karakterlik rastgele bir anahtarla değiştir. Arşivdeki mevcut `.env` dosyanı kullanıyorsan bu dosyayı tekrar kopyalaman gerekmez.

Ardından:

npm install
npm run dev

Beklenen adres: `http://localhost:4000`

Sağlık kontrolü: `http://localhost:4000/api/health`

## 3. Frontend'i başlatma

İkinci terminalde:

cd client

npm install
npm run dev

Frontend genellikle `http://localhost:5173` adresinde açılır. `client/.env.example`, gerçek backend kullanımını (`VITE_USE_MOCK_API=false`) seçili getirir. Vite `/api` isteklerini 4000 portundaki backend'e yönlendirir.

## 4. Uygulamayı kullanma

İlk kez kullanıyorsan **Hesap oluştur** ekranından yeni bir kullanıcı oluştur. Kayıttan sonra oturum otomatik açılır. Giriş yaptıktan sonra pano açılır.

Önceki `users.json` ve `notes.json` verileri korunmuştur. Eski notların `content` alanı yeni `contentMarkdown` alanına uyarlanır; not kimlikleri ve sahiplik bilgileri değiştirilmez.

## 5. Uygulama özellikleri

- Kullanıcı kaydı, giriş, oturum kontrolü ve çıkış
- Argon2 parola hash'i
- HttpOnly cookie içinde JWT oturumu
- Kullanıcıya özel not listeleme
- Not oluşturma, düzenleme ve silme
- Markdown içerik, renkler ve etiketler
- Kanban sütunları arasında sürükle-bırak taşıma ve sıralama

## 6. API özeti

Kimlik doğrulama:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`

Notlar (oturum gerektirir):

- `GET /api/notes`
- `GET /api/notes/:id`
- `POST /api/notes`
- `PATCH /api/notes/:id`
- `PATCH /api/notes/:id/move`
- `DELETE /api/notes/:id`

Notların sahibi frontend'den gelen `userId` ile değil, doğrulanmış JWT'deki kullanıcı kimliğiyle belirlenir.

## 7. Veri ve güvenlik notu

Bu sürüm öğrenme ve yerel MVP içindir. JSON dosyası depolama, çok sayıda eşzamanlı kullanıcının olduğu üretim ortamı için veritabanı transaction'larının yerini tutmaz. Canlıya almadan önce veritabanı, HTTPS, üretim cookie ayarları, CSRF/Origin koruması ve istek sınırlama eklenmelidir.

client 

env:
- VITE_USE_MOCK_API=false
- VITE_API_URL=/api

env.example:
- VITE_USE_MOCK_API=false
- VITE_API_URL=/api

server

env:
- PORT=4000
- NODE_ENV=development
- JWT_SECRET=RlJaYWIqZhh748zT516j6UuPxQ5Jjyqe_fdDGxwRAIf3fNfnZZA5Mjb2VLkY5cnF

env.example:
- PORT=4000
- NODE_ENV=development
- JWT_SECRET=buraya_uzun_rastgele_ve_gizli_bir_anahtar_yaziniz













