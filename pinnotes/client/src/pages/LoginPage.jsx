import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { LockKeyhole, UserRound, ArrowRight, Eye, EyeOff } from 'lucide-react';
import AuthShell from '../components/auth/AuthShell';
import { login, clearAuthError } from '../features/auth/authSlice';
import { USE_MOCK_API } from '../services/api';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, status, error } = useSelector((state) => state.auth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    const result = await dispatch(login({ username, password }));
    if (login.fulfilled.match(result)) navigate('/');
  }

  return (
    <AuthShell
      eyebrow="YENİDEN MERHABA"
      title="Notlarına geri dön."
      description="Fikirlerin, listelerin ve küçük hatırlatmaların seni bekliyor."
      footer={<>Henüz hesabın yok mu? <Link to="/register">Hesap oluştur</Link></>}
    >
      {USE_MOCK_API && (
        <div className="demo-notice">
          <strong>Önizleme modu açık.</strong> Demo için <code>selcuk</code> / <code>demo1234</code> kullanabilir veya başka bir kullanıcı adıyla giriş akışını deneyebilirsin. Gerçek şifre doğrulaması backend yazıldığında yapılacak.
        </div>
      )}
      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="form-label" htmlFor="username">Kullanıcı adı</label>
        <div className="input-with-icon">
          <UserRound size={18} />
          <input id="username" autoComplete="username" value={username} onChange={(event) => { setUsername(event.target.value); dispatch(clearAuthError()); }} placeholder="kullanıcı adın" required />
        </div>
        <label className="form-label" htmlFor="password">Şifre</label>
        <div className="input-with-icon">
          <LockKeyhole size={18} />
          <input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(event) => { setPassword(event.target.value); dispatch(clearAuthError()); }} placeholder="Şifren" minLength={8} required />
          <button className="icon-button password-toggle" type="button" aria-label="Şifreyi göster/gizle" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button auth-submit" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Giriş yapılıyor...' : 'Giriş Yap'} <ArrowRight size={17} />
        </button>
      </form>
      <p className="auth-hint">Bu uygulamada her kullanıcının notları kendi hesabı altında tutulur.</p>
    </AuthShell>
  );
}
