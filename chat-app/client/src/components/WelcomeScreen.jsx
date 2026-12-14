export default function WelcomeScreen({ nickname, connected, onReroll, onStart }) {
  return (
    <div className="flex min-h-dvh flex-col justify-between px-4 py-8 sm:px-6 sm:py-12">
      <header className="mx-auto flex w-full max-w-md items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-dark-primary-container text-dark-on-primary-container">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              eco
            </span>
          </span>
          <span className="font-headline text-title-md text-dark-on-surface">TazeSohbet</span>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-3 py-1 font-mono text-label-sm text-dark-on-surface"
        >
          <span
            className={`h-2 w-2 rounded-full ${connected ? 'bg-success' : 'bg-dark-error'}`}
            aria-hidden="true"
          />
          <span>{connected ? 'Sunucu Hazır' : 'Bağlantı Yok'}</span>
        </span>
      </header>

      <main className="mx-auto my-auto w-full max-w-md py-8">
        <article className="flex flex-col gap-6 rounded-md border border-dark-outline-variant bg-dark-surface-container-low p-6 sm:p-8">
          <header className="flex flex-col gap-3">
            <h1 className="font-display text-display-lg-mobile text-balance text-dark-on-surface md:text-display-lg">
              Anında Sohbete Katıl
            </h1>
            <p className="font-body text-body-lg text-pretty text-dark-on-surface-variant">
              Giriş veya kayıt yok. Sana rastgele bir meyve veya sebze ismi verdik; hemen
              yazışmaya başlayabilirsin.
            </p>
          </header>

          <section
            className="flex items-center justify-between gap-4 rounded-base border border-dark-outline bg-dark-surface-container-lowest p-4"
            aria-label="Atanan rastgele takma ad"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-label-sm text-dark-on-surface-variant">
                Sohbetteki İsmin
              </span>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-dark-primary" aria-hidden="true">
                  nutrition
                </span>
                <span className="font-headline text-headline-md text-dark-on-surface">{nickname}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onReroll}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-base border border-dark-outline-variant bg-dark-surface-container-high px-3.5 py-2 font-label text-label-lg text-dark-on-surface transition-colors duration-150 hover:bg-dark-surface-container-highest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                refresh
              </span>
              <span>Değiştir</span>
            </button>
          </section>

          <footer className="flex flex-col gap-3">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex w-full items-center justify-center gap-2 rounded-base bg-dark-primary px-5 py-3 font-label text-label-lg text-dark-on-primary transition-colors duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                chat_bubble
              </span>
              <span>Sohbete Başla</span>
            </button>

            {/* <p className="text-center font-body text-body-md text-balance text-dark-on-surface-variant">
              Sayfa yenilendiğinde tüm eski mesajlar otomatik silinir.
            </p> */}
          </footer>
        </article>
      </main>
    </div>
  )
}
