import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { THEMES, THEME_LIST } from '../utils/theme'
import type { ThemeId, Theme, ThemeColors } from '../types/theme'

const STORAGE_KEY = 'braille-theme'

export const useThemeStore = defineStore('theme', () => {
  const currentThemeId = ref<ThemeId>('dark-tech')

  const currentTheme = computed<Theme>(() => THEMES[currentThemeId.value])
  const colors = computed<ThemeColors>(() => currentTheme.value.colors)
  const allThemes = computed(() => THEME_LIST)

  function setTheme(themeId: ThemeId) {
    if (THEMES[themeId]) {
      currentThemeId.value = themeId
      applyThemeToDom()
      localStorage.setItem(STORAGE_KEY, themeId)
    }
  }

  function applyThemeToDom() {
    const root = document.documentElement
    const c = colors.value
    root.style.setProperty('--bg', c.bg)
    root.style.setProperty('--bg-card', c.bgCard)
    root.style.setProperty('--bg-card-hover', c.bgCardHover)
    root.style.setProperty('--bg-input', c.bgInput)
    root.style.setProperty('--bg-button', c.bgButton)
    root.style.setProperty('--bg-button-hover', c.bgButtonHover)
    root.style.setProperty('--bg-button-active', c.bgButtonActive)
    root.style.setProperty('--bg-success', c.bgSuccess)
    root.style.setProperty('--bg-error', c.bgError)
    root.style.setProperty('--bg-success-light', c.bgSuccessLight)
    root.style.setProperty('--bg-error-light', c.bgErrorLight)

    root.style.setProperty('--text-primary', c.textPrimary)
    root.style.setProperty('--text-secondary', c.textSecondary)
    root.style.setProperty('--text-muted', c.textMuted)
    root.style.setProperty('--text-accent', c.textAccent)
    root.style.setProperty('--text-white', c.textWhite)

    root.style.setProperty('--border', c.border)
    root.style.setProperty('--border-hover', c.borderHover)
    root.style.setProperty('--border-success', c.borderSuccess)
    root.style.setProperty('--border-error', c.borderError)

    root.style.setProperty('--dot-active', c.dotActive)
    root.style.setProperty('--dot-inactive', c.dotInactive)

    root.style.setProperty('--shadow', c.shadow)
  }

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeId | null
    if (saved && THEMES[saved]) {
      currentThemeId.value = saved
    }
    applyThemeToDom()
  }

  function getExportStyle(): string {
    const c = colors.value
    return `
      body {
        background: ${c.bg};
        color: ${c.textPrimary};
        font-family: system-ui, sans-serif;
        padding: 20px;
        line-height: 1.6;
      }
      h1, h2 { color: ${c.textAccent}; }
      .char-block {
        display: inline-block;
        margin: 8px;
        padding: 12px;
        background: ${c.bgCard};
        border: 1px solid ${c.border};
        border-radius: 8px;
        text-align: center;
      }
      .char-label {
        font-size: 24px;
        font-weight: bold;
        color: ${c.textAccent};
      }
      .char-braille {
        font-size: 32px;
        color: ${c.textPrimary};
      }
      .char-dots {
        font-size: 12px;
        color: ${c.textMuted};
      }
      .header {
        border-bottom: 2px solid ${c.border};
        padding-bottom: 12px;
        margin-bottom: 20px;
      }
    `
  }

  return {
    currentThemeId,
    currentTheme,
    colors,
    allThemes,
    setTheme,
    initTheme,
    getExportStyle,
  }
})
