export interface ThemeColors {
  bg: string
  bgCard: string
  bgCardHover: string
  bgInput: string
  bgButton: string
  bgButtonHover: string
  bgButtonActive: string
  bgSuccess: string
  bgError: string
  bgSuccessLight: string
  bgErrorLight: string

  textPrimary: string
  textSecondary: string
  textMuted: string
  textAccent: string
  textWhite: string

  border: string
  borderHover: string
  borderSuccess: string
  borderError: string

  dotActive: string
  dotInactive: string

  shadow: string
}

export interface Theme {
  id: string
  name: string
  description: string
  icon: string
  colors: ThemeColors
}

export type ThemeId = 'dark-tech' | 'eye-care-green' | 'paper-classic' | 'high-contrast' | 'warm-light'
