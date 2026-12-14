import { createServer } from "node:http";
import { Server } from "socket.io";

// 1) HTTP sunucusu. Socket.io aynı sunucuyu kullanacak.
const httpServer = createServer();

// 2) Socket.io sunucusu + CORS.
//    origin: Vite client'ın adresi. CORS olmadan tarayıcı bağlanamaz.
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173"],
  },
});

// Gelen mesajı yayınlamadan önce tip ve uzunluk kontrolü.
const MAX_TEXT_LENGTH = 500;
const MAX_NICKNAME_LENGTH = 20;

function isValidMessage(payload) {
  if (payload === null || typeof payload !== "object") return false;

  const { id, senderId, nickname, text, time } = payload;

  return (
    typeof id === "string" &&
    typeof senderId === "string" &&
    typeof nickname === "string" &&
    nickname.trim().length > 0 &&
    nickname.length <= MAX_NICKNAME_LENGTH &&
    typeof text === "string" &&
    text.trim().length > 0 &&
    text.length <= MAX_TEXT_LENGTH &&
    Number.isFinite(time)
  );
}

// 3) Bağlantı: her tarayıcı sekmesi için bir socket oluşur.
io.on("connection", (socket) => {
  console.log(`Yeni bir kullanıcı bağlandı: ${socket.id}`);

  // Client "chat message" gönderir; aynı olay adıyla herkese yayınlarız.
  // io.emit -> gönderen dahil tüm bağlı socket'ler.
  socket.on("chat message", (payload) => {
    if (!isValidMessage(payload)) {
      console.log(`Geçersiz mesaj reddedildi: ${socket.id}`);
      return;
    }

    io.emit("chat message", payload);
  });

  // Sekme kapanınca veya bağlantı kopunca tetiklenir.
  socket.on("disconnect", () => {
    console.log(`Kullanıcı ayrıldı: ${socket.id}`);
  });
});

// 4) Client http://localhost:3001 adresine bağlanıyor.
const PORT = 3001;

httpServer.listen(PORT, () => {
  console.log(`Sunucu ${PORT} portunda başarıyla çalışıyor.`);
});
