# TazeSohbet - React + Vite + Tailwind CSS + Socket.io

[TAZE SOHBET](https://github.com/slckcskn/Skillcamp-Frontend-Projeler/tree/main)

Gereksinimler:
Bu projede tam bir Gerçek Zamanlı Chat Uygulaması oluşturacağız.

 - Front-end tarafta React, Back-end tarafında Node.js ve Socket.io kullanılacak.
 - Karşı tarafa mesaj gönderilecek ve karşı taraftan mesaj alınabilecek.
 - Uygulama ekranı yenilenince eski mesajlar silinecek.
 - useEffect ve useState yapıları kullanılmalıdır.(React Hooks)
 - Proje bittikten sonra Netlify üzerinden projeyi deploy etmeniz gerekmektedir.

 ![ts1](ts-1.jpg)
 ![ts2](ts-2.jpg)

React + Socket.io ile gerçek zamanlı sohbet. Giriş yok; herkese rastgele bir meyve/sebze
takma adı verilir. Mesajlar yalnızca bellekte tutulur, sayfa yenilenince temizlenir.

## Yapı

```
client/    React 19 + Vite + Tailwind CSS v4
server/    Node.js + Socket.io
```

## Çalıştırma

Client:

```bash
cd client
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açılır. Sunucu çalışmıyorsa arayüz "Bağlantı Yok"
gösterir ve mesaj gönderimi kapalı olur.

Server :

```bash
cd server
npm install socket.io
npm run dev
```

Sunucu `http://localhost:3001` üzerinde dinlemeli. Adımlar `server/server.js` içinde
yorum olarak duruyor.

## Socket kontratı

İki yönde de aynı olay adı kullanılır: `chat message`.

Client → server ve server → herkes:

```js
{
  id: "uuid",        // mesaj kimliği; React listesinde key olarak kullanılır
  senderId: "uuid",  // sekme oturumu; kendi mesajını sağda göstermek için
  nickname: "Çilek",
  text: "Selam!",
  time: 1765456789012 // Date.now()
}
```

Sunucu gelen payload'ı `io.emit("chat message", payload)` ile gönderen dahil herkese
geri yayınlar. Client kendi mesajını yerel olarak eklemez; mesaj sunucudan dönünce
listeye girer. Bu yüzden çift mesaj görünmez.

Bağlantı durumu Socket.io'nun yerleşik `connect` / `disconnect` olaylarından okunur.
Sunucu mesaj geçmişi tutmaz; yenilemede mesajlar sıfırlanır.
