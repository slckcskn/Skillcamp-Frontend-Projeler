import { api, USE_MOCK_API } from './api';

const MOCK_SESSION_KEY = 'pinnotes_demo_session';

function userIdFromUsername(username) {
  // Yalnızca demo verisini kullanıcı adına göre ayırmak için. Güvenlik/kimlik doğrulama amacı taşımaz.
  const normalized = username.trim().toLocaleLowerCase('tr-TR').replace(/[^a-z0-9_-]/g, '-');
  return `mock-user-${normalized || 'guest'}`;
}

function saveMockSession(username) {
  const user = { id: userIdFromUsername(username), username: username.trim() };
  localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(user));
  return user;
}

export const authService = {
  async login(credentials) {
    if (USE_MOCK_API) {
      // DEMO MODU: Şifre backend tarafından doğrulanmaz. Herhangi bir kullanıcı adı ve 6+ karakterli şifre kabul edilir.
      // Gerçek doğrulamayı server/src/modules/auth içinde kendin uygulayacaksın.
      if (!credentials.username?.trim() || (credentials.password || '').length < 8) {
        throw new Error('Kullanıcı adı gerekli; demo şifresi en az 6 karakter olmalı.');
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
      return saveMockSession(credentials.username);
    }
    const { data } = await api.post('/auth/login', credentials);
    return data.user;
  },

  async register(credentials) {
    if (USE_MOCK_API) {
      // Mock kayıt yalnızca arayüz akışını test eder; gerçek kullanıcı/şifre kaydı yapmaz.
      if (!credentials.username?.trim() || (credentials.password || '').length < 8) {
        throw new Error('Kullanıcı adı ve en az 8 karakterli bir şifre gir.');
      }
      await new Promise((resolve) => setTimeout(resolve, 250));
      return saveMockSession(credentials.username);
    }
    const { data } = await api.post('/auth/register', credentials);
    return data.user;
  },

  async getCurrentUser() {
    if (USE_MOCK_API) {
      const raw = localStorage.getItem(MOCK_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    }
    const { data } = await api.get('/auth/me');
    return data.user;
  },

  async logout() {
    if (USE_MOCK_API) {
      localStorage.removeItem(MOCK_SESSION_KEY);
      return;
    }
    await api.post('/auth/logout');
  },
};
