import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { useTheme } from './hooks/useTheme'
import BookDetailPage from './pages/BookDetailPage'
import HomePage from './pages/HomePage'

const EMPTY_SEARCH = { query: '', books: [], status: 'idle', error: null }

export default function App() {
  const { theme, toggleTheme } = useTheme()

  // Arama durumu rotaların üstünde tutulur: kullanıcı detay sayfasına gidip "Kataloğa Dön"düğünde
  // sorgu ve sonuçlar kaybolmaz. İstek yalnızca HomePage'deki form gönderilince atılır.
  const [search, setSearch] = useState(EMPTY_SEARCH)

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              search={search}
              setSearch={setSearch}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
          }
        />
        <Route
          path="/kitap/:id"
          element={<BookDetailPage theme={theme} onToggleTheme={toggleTheme} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
