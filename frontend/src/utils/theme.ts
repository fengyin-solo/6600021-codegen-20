import type { Theme, ThemeId } from '../types/theme'

export const THEMES: Record<ThemeId, Theme> = {
  'dark-tech': {
    id: 'dark-tech',
    name: '深色科技',
    description: '神秘紫色调，科技感十足',
    icon: '🌙',
    colors: {
      bg: '#030712',
      bgCard: '#111827',
      bgCardHover: '#1f2937',
      bgInput: '#1f2937',
      bgButton: '#8b5cf6',
      bgButtonHover: '#a78bfa',
      bgButtonActive: '#7c3aed',
      bgSuccess: '#10b981',
      bgError: '#ef4444',
      bgSuccessLight: '#064e3b',
      bgErrorLight: '#7f1d1d',

      textPrimary: '#ffffff',
      textSecondary: '#d1d5db',
      textMuted: '#6b7280',
      textAccent: '#a78bfa',
      textWhite: '#ffffff',

      border: '#374151',
      borderHover: '#a78bfa',
      borderSuccess: '#10b981',
      borderError: '#ef4444',

      dotActive: '#a855f7',
      dotInactive: '#374151',

      shadow: '0 4px 6px -1px rgba(139, 92, 246, 0.3)',
    },
  },
  'eye-care-green': {
    id: 'eye-care-green',
    name: '护眼绿',
    description: '柔和绿色调，减轻视觉疲劳',
    icon: '🌿',
    colors: {
      bg: '#f0fdf4',
      bgCard: '#ffffff',
      bgCardHover: '#f0fdf4',
      bgInput: '#ecfdf5',
      bgButton: '#059669',
      bgButtonHover: '#10b981',
      bgButtonActive: '#047857',
      bgSuccess: '#059669',
      bgError: '#dc2626',
      bgSuccessLight: '#d1fae5',
      bgErrorLight: '#fee2e2',

      textPrimary: '#064e3b',
      textSecondary: '#065f46',
      textMuted: '#6b7280',
      textAccent: '#059669',
      textWhite: '#ffffff',

      border: '#a7f3d0',
      borderHover: '#059669',
      borderSuccess: '#059669',
      borderError: '#dc2626',

      dotActive: '#059669',
      dotInactive: '#d1fae5',

      shadow: '0 4px 6px -1px rgba(5, 150, 105, 0.2)',
    },
  },
  'paper-classic': {
    id: 'paper-classic',
    name: '纸白经典',
    description: '米色纸张质感，阅读舒适',
    icon: '📄',
    colors: {
      bg: '#faf8f5',
      bgCard: '#ffffff',
      bgCardHover: '#f5f0e8',
      bgInput: '#f5f0e8',
      bgButton: '#8b7355',
      bgButtonHover: '#a08060',
      bgButtonActive: '#736049',
      bgSuccess: '#6b8e6b',
      bgError: '#b85450',
      bgSuccessLight: '#e8f5e8',
      bgErrorLight: '#fde8e8',

      textPrimary: '#2d2a26',
      textSecondary: '#5c554a',
      textMuted: '#8a8175',
      textAccent: '#8b7355',
      textWhite: '#ffffff',

      border: '#e8e0d5',
      borderHover: '#8b7355',
      borderSuccess: '#6b8e6b',
      borderError: '#b85450',

      dotActive: '#8b7355',
      dotInactive: '#e8e0d5',

      shadow: '0 4px 6px -1px rgba(139, 115, 85, 0.15)',
    },
  },
  'high-contrast': {
    id: 'high-contrast',
    name: '高对比度',
    description: '黑白对比强烈，清晰易读',
    icon: '◐',
    colors: {
      bg: '#000000',
      bgCard: '#1a1a1a',
      bgCardHover: '#2a2a2a',
      bgInput: '#2a2a2a',
      bgButton: '#ffffff',
      bgButtonHover: '#e5e5e5',
      bgButtonActive: '#d4d4d4',
      bgSuccess: '#00ff00',
      bgError: '#ff0000',
      bgSuccessLight: '#003300',
      bgErrorLight: '#330000',

      textPrimary: '#ffffff',
      textSecondary: '#e5e5e5',
      textMuted: '#a3a3a3',
      textAccent: '#ffff00',
      textWhite: '#000000',

      border: '#ffffff',
      borderHover: '#ffff00',
      borderSuccess: '#00ff00',
      borderError: '#ff0000',

      dotActive: '#ffffff',
      dotInactive: '#404040',

      shadow: '0 4px 6px -1px rgba(255, 255, 255, 0.3)',
    },
  },
  'warm-light': {
    id: 'warm-light',
    name: '暖光护眼',
    description: '暖黄色调，减少蓝光刺激',
    icon: '☀️',
    colors: {
      bg: '#fffbeb',
      bgCard: '#ffffff',
      bgCardHover: '#fef3c7',
      bgInput: '#fef3c7',
      bgButton: '#d97706',
      bgButtonHover: '#f59e0b',
      bgButtonActive: '#b45309',
      bgSuccess: '#65a30d',
      bgError: '#dc2626',
      bgSuccessLight: '#ecfccb',
      bgErrorLight: '#fee2e2',

      textPrimary: '#78350f',
      textSecondary: '#92400e',
      textMuted: '#78716c',
      textAccent: '#d97706',
      textWhite: '#ffffff',

      border: '#fde68a',
      borderHover: '#d97706',
      borderSuccess: '#65a30d',
      borderError: '#dc2626',

      dotActive: '#d97706',
      dotInactive: '#fde68a',

      shadow: '0 4px 6px -1px rgba(217, 119, 6, 0.2)',
    },
  },
}

export const THEME_LIST = Object.values(THEMES)
