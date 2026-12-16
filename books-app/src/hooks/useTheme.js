import { useEffect, useState } from 'react'

// Karanlık/açıklık tema tercihini yönetir.
// Başlangıç değeri index.html'deki küçük script'ten gelir: o script kayıtlı tercihe göre
// <html> etiketine "dark" sınıfını React yüklenmeden önce ekler.
export function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  return {
    theme,
    toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  }
}
