import { useEffect } from 'react'
import { useThemeStore } from '@/store/themeStore'

/**
 * Aplica la clase `dark` al <html> según la preferencia guardada.
 * Si el modo es `system`, escucha cambios del sistema operativo.
 */
export function useTheme() {
  const mode = useThemeStore((s) => s.mode)
  const setMode = useThemeStore((s) => s.setMode)

  useEffect(() => {
    const root = document.documentElement
    const mq = window.matchMedia('(prefers-color-scheme: dark)')

    const apply = () => {
      const isDark = mode === 'dark' || (mode === 'system' && mq.matches)
      root.classList.toggle('dark', isDark)
    }

    apply()

    if (mode === 'system') {
      mq.addEventListener('change', apply)
      return () => mq.removeEventListener('change', apply)
    }
  }, [mode])

  return { mode, setMode }
}
