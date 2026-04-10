import { useState, useEffect } from 'react'

export function useTheme() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('fm-theme')
    if (saved === 'light') { setIsDark(false); document.body.classList.add('light') }
  }, [])

  const toggle = () => {
    setIsDark(prev => {
      const next = !prev
      document.body.classList.toggle('light', !next)
      localStorage.setItem('fm-theme', next ? 'dark' : 'light')
      return next
    })
  }

  return { isDark, toggle }
}
