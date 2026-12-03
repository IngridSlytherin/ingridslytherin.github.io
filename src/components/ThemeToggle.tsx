import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

const media = window.matchMedia('(prefers-color-scheme: dark)')

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === 'dark' || set === 'light') return set
  return media.matches ? 'dark' : 'light'
}

/** Switches between light and dark. Without a saved choice the page follows the system setting. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  useEffect(() => {
    const follow = () => setTheme(currentTheme())
    media.addEventListener('change', follow)
    return () => media.removeEventListener('change', follow)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the choice then lasts until the page is reloaded.
    }
    setTheme(next)
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle}>
      {next === 'dark' ? 'Dark theme' : 'Light theme'}
    </button>
  )
}
