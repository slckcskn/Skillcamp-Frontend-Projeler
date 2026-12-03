import express from 'express';
import cookieParser from 'cookie-parser';
import { access, writeFile } from 'node:fs/promises';
import 'dotenv/config';
import authRoutes from './routes/auth.js';
import notesRoutes from './routes/notes.js';
import { USERS_FILE, NOTES_FILE } from './utils/paths.js';

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET tanımlanmalı ve en az 32 karakter olmalıdır.');
}


// İlk kurulumda veri dosyaları yoksa boş JSON dizileri oluştur.
async function ensureJsonFile(filePath) {
  try {
    await access(filePath);
  } catch {
    await writeFile(filePath, '[]', 'utf-8');
  }
}

await Promise.all([ensureJsonFile(USERS_FILE), ensureJsonFile(NOTES_FILE)]);

const app = express();
app.disable('x-powered-by');

// JSON request body ve HttpOnly oturum cookie'sini okuyabilmek için.
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'PinNotes API çalışıyor.' });
});

app.get('/api/info', (req, res) => {
  res.json({
    appName: 'PinNotes',
    version: '1.0.0',
    description: 'Kişisel not alma uygulaması',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

// Tanımlanmamış API adresleri için anlaşılır cevap.
app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API endpoint bulunamadı.' });
});

const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => {
  console.log(`PinNotes API http://localhost:${PORT} adresinde çalışıyor.`);
});
