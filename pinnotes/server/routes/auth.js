import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import authMiddleware from '../middleware/auth.js';
import { readJsonFile, writeJsonFile } from '../utils/jsonFile.js';
import { USERS_FILE } from '../utils/paths.js';

const router = Router();
const COOKIE_NAME = 'pinnotes_token';

// Cookie seçenekleri giriş, kayıt ve çıkış işlemlerinde aynı olmalıdır.
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
};

function createSession(res, user) {
  const token = jwt.sign(
    { id: user.id },
    process.env.JWT_SECRET,
    { expiresIn: '1h' },
  );

  res.cookie(COOKIE_NAME, token, {
    ...cookieOptions,
    maxAge: 60 * 60 * 1000,
  });
}

function publicUser(user) {
  return { id: user.id, username: user.username };
}

// POST /api/auth/register — yeni kullanıcı oluşturur ve oturum açar.
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body || {};

    if (typeof username !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        message: 'Kullanıcı adı ve parola metin olmalıdır.',
      });
    }

    const cleanUsername = username.trim().toLowerCase();

    if (cleanUsername.length < 3) {
      return res.status(400).json({
        message: 'Kullanıcı adı en az 3 karakter olmalıdır.',
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'Parola en az 8 karakter olmalıdır.',
      });
    }

    const users = await readJsonFile(USERS_FILE);
    const existingUser = users.find((user) => user.username === cleanUsername);

    if (existingUser) {
      return res.status(409).json({
        message: 'Bu kullanıcı adı zaten kullanılıyor.',
      });
    }

    const newUser = {
      id: randomUUID(),
      username: cleanUsername,
      password: await argon2.hash(password),
    };

    users.push(newUser);
    await writeJsonFile(USERS_FILE, users);

    // Parola hash'i hiçbir zaman API cevabına gönderilmez.
    createSession(res, newUser);

    return res.status(201).json({
      message: 'Hesap başarıyla oluşturuldu.',
      user: publicUser(newUser),
    });
  } catch (error) {
    console.error('REGISTER ERROR:', error);
    return res.status(500).json({
      message: 'Kayıt sırasında bir sunucu hatası oluştu.',
    });
  }
});

// POST /api/auth/login — kullanıcıyı doğrular ve HttpOnly cookie oluşturur.
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body || {};

    if (typeof username !== 'string' || typeof password !== 'string') {
      return res.status(400).json({
        message: 'Kullanıcı adı ve parola metin olmalıdır.',
      });
    }

    const cleanUsername = username.trim().toLowerCase();

    if (!cleanUsername || !password) {
      return res.status(400).json({
        message: 'Kullanıcı adı ve parola zorunludur.',
      });
    }

    const users = await readJsonFile(USERS_FILE);
    const user = users.find((item) => item.username === cleanUsername);

    // Kullanıcı bulunamaması ve hatalı parola aynı genel cevapla bildirilir.
    if (!user || !(await argon2.verify(user.password, password))) {
      return res.status(401).json({
        message: 'Kullanıcı adı veya parola hatalı.',
      });
    }

    createSession(res, user);

    return res.json({
      message: 'Giriş başarılı.',
      user: publicUser(user),
    });
  } catch (error) {
    console.error('LOGIN ERROR:', error);
    return res.status(500).json({
      message: 'Giriş sırasında bir sunucu hatası oluştu.',
    });
  }
});

// GET /api/auth/me — cookie'deki JWT'ye ait kullanıcıyı döndürür.
router.get('/me', authMiddleware, async (req, res) => {
  try {
    const users = await readJsonFile(USERS_FILE);
    const user = users.find((item) => item.id === req.user.id);

    if (!user) {
      res.clearCookie(COOKIE_NAME, cookieOptions);
      return res.status(401).json({ message: 'Kullanıcı hesabı bulunamadı.' });
    }

    return res.json({ user: publicUser(user) });
  } catch (error) {
    console.error('GET CURRENT USER ERROR:', error);
    return res.status(500).json({
      message: 'Oturum bilgisi alınırken bir sunucu hatası oluştu.',
    });
  }
});

// POST /api/auth/logout — tarayıcıdaki oturum cookie'sini temizler.
router.post('/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, cookieOptions);
  return res.json({ message: 'Oturum kapatıldı.' });
});

export default router;
