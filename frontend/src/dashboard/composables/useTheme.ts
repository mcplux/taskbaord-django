import { computed, watchEffect } from 'vue'
import { usePreferredDark, useStorage } from '@vueuse/core'

export type Theme = 'light' | 'dark' | 'system'

const THEMES: Theme[] = ['light', 'dark', 'system']

export const useTheme = () => {
  const theme = useStorage<Theme>('theme', 'system')
  const prefersDark = usePreferredDark()

  const isDark = computed(() =>
    theme.value === 'system' ? prefersDark.value : theme.value === 'dark',
  )

  if (typeof document !== 'undefined') {
    watchEffect(() => {
      document.documentElement.classList.toggle('dark', isDark.value)
      document.documentElement.style.colorScheme = isDark.value ? 'dark' : 'light'
    })
  }

  const setTheme = (newTheme: Theme) => {
    theme.value = newTheme
  }

  const cycleTheme = () => {
    const current = THEMES.indexOf(theme.value)
    theme.value = THEMES[(current + 1) % THEMES.length]
  }

  return {
    theme,
    isDark,
    setTheme,
    cycleTheme,
  }
}
