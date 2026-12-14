import { useEffect, useRef, useState } from 'react'
import { CLIENT_ID, socket } from '../socket'

function formatTime(time) {
  return new Date(time).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
}

export default function ChatScreen({ nickname, connected, onBack }) {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const listRef = useRef(null)

  useEffect(() => {
    function onMessage(message) {
      setMessages((current) => [...current, message])
    }

    socket.on('chat message', onMessage)
    return () => socket.off('chat message', onMessage)
  }, [])

  useEffect(() => {
    const list = listRef.current
    if (list) list.scrollTop = list.scrollHeight
  }, [messages])

  function handleSubmit(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || !connected) return

    socket.emit('chat message', {
      id: crypto.randomUUID(),
      senderId: CLIENT_ID,
      nickname,
      text: trimmed,
      time: Date.now(),
    })
    setText('')
  }

  return (
    <div className="flex h-dvh items-center justify-center bg-dark-surface p-0 sm:p-6 md:p-8">
      <section className="flex h-full w-full max-w-2xl flex-col overflow-hidden bg-dark-surface-container-low sm:h-[min(860px,calc(100dvh-4rem))] sm:rounded-md sm:border sm:border-dark-outline-variant">
        <header className="flex shrink-0 items-center justify-between gap-3 border-b border-dark-outline-variant bg-dark-surface-container-low px-4 py-3.5 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Karşılama ekranına dön"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-base border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface transition-colors duration-150 hover:bg-dark-surface-container-highest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="flex min-w-0 flex-col">
              <h1 className="font-headline text-title-md text-dark-on-surface">TazeSohbet</h1>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                <span className="sm:hidden">Yenileyince temizlenir</span>
                <span className="hidden sm:inline">Sayfa yenilenince mesajlar silinir</span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-secondary-container px-3 py-1 font-label text-label-sm text-dark-on-secondary-container"
            >
              <span
                className={`h-2 w-2 rounded-full sm:hidden ${connected ? 'bg-success' : 'bg-dark-error'}`}
                aria-hidden="true"
              />
              <span className="material-symbols-outlined hidden text-[16px] sm:inline" aria-hidden="true">
                nutrition
              </span>
              <span>{nickname}</span>
            </span>

            <span
              role="status"
              className="hidden items-center gap-1.5 rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-3 py-1 font-mono text-label-sm text-dark-on-surface sm:inline-flex"
            >
              <span
                className={`h-2 w-2 rounded-full ${connected ? 'bg-success' : 'bg-dark-error'}`}
                aria-hidden="true"
              />
              <span>{connected ? 'Çevrimiçi' : 'Bağlantı Yok'}</span>
            </span>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 flex-col p-3 sm:p-5">
          <main
            ref={listRef}
            aria-live="polite"
            className="flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto rounded-md border border-dark-outline bg-dark-surface-container-lowest p-4 sm:gap-4 sm:p-5"
          >
            <div className="self-center rounded-full border border-dark-outline-variant bg-dark-surface-container-high px-3 py-1">
              <span className="font-mono text-label-sm text-dark-on-surface-variant">
                Odaya {nickname} olarak katıldın
              </span>
            </div>

            {messages.map((message) => {
              const own = message.senderId === CLIENT_ID

              return (
                <article
                  key={message.id}
                  className={`message-in flex max-w-[85%] flex-col gap-1 sm:max-w-[75%] ${
                    own ? 'items-end self-end' : 'self-start'
                  }`}
                >
                  <div className="flex items-center gap-2 px-1">
                    {own ? (
                      <>
                        <span className="font-mono text-label-sm tabular-nums text-dark-on-surface-variant">
                          {formatTime(message.time)}
                        </span>
                        <span className="font-label text-label-sm text-dark-on-surface-variant">
                          Sen ({message.nickname})
                        </span>
                      </>
                    ) : (
                      <>
                        <span className="font-label text-label-sm text-dark-on-surface-variant">
                          {message.nickname}
                        </span>
                        <span className="font-mono text-label-sm tabular-nums text-dark-on-surface-variant">
                          {formatTime(message.time)}
                        </span>
                      </>
                    )}
                  </div>

                  <div
                    className={
                      own
                        ? 'max-w-full rounded-md bg-dark-primary px-4 py-3 text-dark-on-primary'
                        : 'max-w-full rounded-md border border-dark-outline-variant bg-dark-surface-container-high px-4 py-3'
                    }
                  >
                    <p
                      className={`break-words font-body text-body-md text-pretty ${
                        own ? 'text-dark-on-primary' : 'text-dark-on-surface'
                      }`}
                    >
                      {message.text}
                    </p>
                  </div>
                </article>
              )
            })}
          </main>
        </div>

        <footer className="shrink-0 border-t border-dark-outline-variant bg-dark-surface-container-low px-4 py-3.5 sm:px-6">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <label htmlFor="message-input" className="sr-only">
              Mesajın
            </label>
            <input
              id="message-input"
              type="text"
              autoComplete="off"
              maxLength={500}
              value={text}
              onChange={(event) => setText(event.target.value)}
              disabled={!connected}
              placeholder={connected ? 'Bir mesaj yaz...' : 'Sunucuya bağlanılıyor...'}
              className="flex-1 rounded-base border border-dark-outline-variant bg-dark-surface-container-lowest px-4 py-2.5 font-body text-body-md text-dark-on-surface transition-colors duration-150 placeholder:text-dark-on-surface-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!connected || !text.trim()}
              aria-label="Mesajı gönder"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-base bg-dark-primary px-4 py-2.5 font-label text-label-lg text-dark-on-primary transition-colors duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
            >
              <span className="hidden sm:inline">Gönder</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                send
              </span>
            </button>
          </form>
        </footer>
      </section>
    </div>
  )
}
