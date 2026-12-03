import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LockKeyhole, UserRound, ArrowRight } from 'lucide-react';
import AuthShell from '../components/auth/AuthShell';
import { register, clearAuthError } from '../features/auth/authSlice';
import { USE_MOCK_API } from '../services/api';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector((state) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    if (password !== confirmation) {
      dispatch(clearAuthError());
      return;
    }
    const result = await dispatch(register({ username, password }));
    if (register.fulfilled.match(result)) navigate('/');
  }

  return (
    <AuthShell
      eyebrow="YENİ BİR BAŞLANGIÇ"
      title="Kendi panonu oluştur."
      description="Bir kullanıcı adı seç, notlarını tek bir yerde toplamaya başla."
      footer={<>Zaten hesabın var mı? <Link to="/login">Giriş yap</Link></>}
    >
      {USE_MOCK_API && <div className="demo-notice"><strong>Önizleme modu.</strong> Kayıt bilgileri gerçek bir hesaba gönderilmiyor. Backend bağlantısını etkinleştirdiğinde kullanıcı kaydı Express tarafında yapılacak.</div>}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="register-username">Kullanıcı adı</label>
        <div className="input-with-icon"><UserRound size={18} /><input id="register-username" autoComplete="username" value={username} onChange={(event) => { setUsername(event.target.value); dispatch(clearAuthError()); }} placeholder="Kullanıcı adı" minLength={3} required /></div>
        <label className="form-label" htmlFor="register-password">Şifre</label>
        <div className="input-with-icon"><LockKeyhole size={18} /><input id="register-password" type="password" autoComplete="new-password" value={password} onChange={(event) => { setPassword(event.target.value); dispatch(clearAuthError()); }} placeholder="En az 8 karakter" minLength={8} required /></div>
        <label className="form-label" htmlFor="register-confirm">Şifre tekrar</label>
        <div className="input-with-icon"><LockKeyhole size={18} /><input id="register-confirm" type="password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder="Şifreni tekrar yaz" minLength={8} required /></div>
        {password && confirmation && password !== confirmation && <p className="form-error">Şifreler eşleşmiyor.</p>}
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button auth-submit" type="submit" disabled={status === 'loading' || password !== confirmation}>
          {status === 'loading' ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'} <ArrowRight size={17} />
        </button>
      </form>
    </AuthShell>
  );
}
