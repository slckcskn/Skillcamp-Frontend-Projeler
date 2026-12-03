import { Pin } from 'lucide-react';

export default function AuthShell({ eyebrow, title, description, children, footer }) {
  return (
    <main className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />
      <section className="auth-card">
        <div className="brand-lockup auth-brand">
          <span className="brand-mark"><Pin size={21} strokeWidth={2.8} /></span>
          <span className="brand-name">PinNotes</span>
          <span className="brand-pill">KANBAN</span>
        </div>
        <p className="auth-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="auth-description">{description}</p>
        {children}
        {footer && <div className="auth-footer">{footer}</div>}
      </section>
      <p className="auth-bottom-note">Fikirlerini tuttur. Aklında tutma. ✦</p>
    </main>
  );
}
